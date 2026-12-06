import {businessContext,businessDay,startOfDay} from './premium-intelligence-context.mjs';
import {intelligenceEntitled,reportReview} from './premium-intelligence.mjs';
import {transactionCapability} from './standard-organization-access.mjs';

const idPattern='[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}';
const uuid=new RegExp('^'+idPattern+'$','i');
const credential=new RegExp('^Bearer ('+idPattern+')\\.([0-9a-f]{64})$','i');
const get=(db,sql,...values)=>db.prepare(sql).bind(...values).first();
const owner=(db,id,operator)=>get(db,"SELECT 1 FROM memberships WHERE user_id=? AND operator_id=? AND role='owner'",id,operator);
const manage=scope=>`EXISTS(SELECT 1 FROM memberships m
 WHERE m.user_id=? AND m.operator_id=${scope} AND m.role='owner') AND ${intelligenceEntitled(scope)}`;
const reply=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
const tools=[
 ['conecta.business.read','Consultar el contexto de operación de la empresa.'],
 ['conecta.reports.list','Consultar los informes recientes que puede revisar un responsable.'],
 ['conecta.report.propose_review','Solicitar que un responsable revise un informe.']
];
const financeTool=['conecta.finance.read','Consultar agregados financieros simulados cuando el propietario autorice ese alcance.'];
const reportId={type:'string',maxLength:180};
const date={type:'string',format:'date'};
function describeTool([operation,description]){
 const proposals=operation==='conecta.report.propose_review',reports=operation==='conecta.reports.list';
 return {operation,description,inputs:{type:'object',additionalProperties:false,
  properties:proposals?{reportId}:reports?{}:{day:date},required:proposals?['reportId']:[]}};
}

export async function manageAgents(request,env,c,user,operator,body){
 const db=env.DB,{failure,command,text,hash,rows}=c;
 if(!await owner(db,user.id,operator))throw failure('Se requiere el titular de la empresa',403);
 if(!await get(db,'SELECT 1 FROM operators WHERE id=? AND '+intelligenceEntitled('operators.id'),operator))
  throw failure('Super Premium requiere habilitación para vincular agentes',403);
 const run=(sql,...values)=>db.prepare(sql).bind(...values);
 const path=new URL(request.url).pathname.split('/').at(-1);
 if(request.method==='GET'&&path==='agents'){
  const agents=await rows(db,'SELECT id,label,finance,active,created_at,last_seen_at,revoked_at FROM premium_agents WHERE operator_id=? ORDER BY created_at DESC,id DESC LIMIT 50',[operator]);
  const proposals=await rows(db,`SELECT p.id,p.report_id,p.state,p.created_at,a.label AS agent,r.day,r.kind
   FROM premium_agent_proposals p JOIN premium_agents a ON a.id=p.agent_id JOIN premium_intelligence_reports r ON r.id=p.report_id
   WHERE p.operator_id=? AND p.state='pending' AND a.active=1 ORDER BY p.created_at DESC,p.id DESC LIMIT 50`,[operator]);
  return {agents,proposals};
 }
 if(request.method!=='POST')throw failure('Método no permitido',405);
 const guard=run(`INSERT INTO premium_intelligence_assertions(id,valid)
  SELECT ?, EXISTS(SELECT 1 FROM operators WHERE id=? AND ${manage('operators.id')})`,crypto.randomUUID(),operator,user.id);
 if(path==='agents'){
  const label=text(body.label,'Nombre del agente',80);
  if(typeof body.secret!=='string'||!/^[0-9a-f]{64}$/.test(body.secret)||typeof body.finance!=='boolean')
   throw failure('Revisa la credencial y los permisos del agente');
  const id=crypto.randomUUID();
  try{return {id:await command(db,user,body,'premium_agent_create',[guard,
   run('INSERT INTO premium_agents(id,operator_id,owner_id,label,secret_hash,finance) VALUES(?,?,?,?,?,?)',
    id,operator,user.id,label,await hash(body.secret),Number(body.finance))],id)};}
  catch(error){if(error.message.includes('UNIQUE constraint failed: premium_agents.secret_hash'))throw failure('Usa una credencial nueva',409);throw error;}
 }
 if(!uuid.test(body.id||''))throw failure('Referencia no válida');
 if(path==='agent-revoke'){
  if(!await get(db,'SELECT 1 FROM premium_agents WHERE id=? AND operator_id=?',body.id,operator))
   throw failure('Agente no encontrado',404);
  return {id:await command(db,user,body,'premium_agent_revoke',[guard,
   run(`UPDATE premium_agents SET active=0,revoked_at=coalesce(revoked_at,CURRENT_TIMESTAMP)
    WHERE id=? AND operator_id=?`,body.id,operator)],body.id)};
 }
 if(path==='agent-decision'){
  if(body.confirm!==true||!['approved','dismissed'].includes(body.decision))throw failure('Confirma la decisión sobre la propuesta');
  const proposal=await get(db,`SELECT p.id,p.report_id FROM premium_agent_proposals p
   WHERE p.id=? AND p.operator_id=?`,body.id,operator);
  if(!proposal)throw failure('Propuesta no encontrada',404);
  const unchanged=run(`INSERT INTO premium_intelligence_assertions(id,valid) SELECT ?, EXISTS(
   SELECT 1 FROM premium_agent_proposals p JOIN premium_agents a ON a.id=p.agent_id WHERE p.id=? AND p.operator_id=?
    AND p.state='pending' AND a.active=1)`,crypto.randomUUID(),proposal.id,operator);
  const outcome=run(`UPDATE premium_agent_proposals SET state=?,decided_by=?,decided_at=CURRENT_TIMESTAMP
   WHERE id=? AND operator_id=?`,body.decision,user.id,proposal.id,operator);
  const operations=[guard,unchanged,outcome];
  if(body.decision==='approved')operations.push(...reportReview(db,user,operator,proposal.report_id));
  return {id:await command(db,user,body,'premium_agent_decision',operations,proposal.id)};
 }
 throw failure('Ruta no disponible',404);
}

export async function agentTools(request,env,c){
 const db=env.DB,match=credential.exec(request.headers.get('Authorization')||'');
 if(!match)return reply({error:'Se requiere una credencial de agente'},401);
 const active=`a.active=1 AND a.secret_hash=? AND ${intelligenceEntitled('a.operator_id')}
  AND EXISTS(SELECT 1 FROM memberships m JOIN users u ON u.id=m.user_id AND u.status='active' WHERE m.user_id=a.owner_id
   AND m.operator_id=a.operator_id AND m.role='owner')`;
 const token=await c.hash(match[2]);
 const agent=await get(db,`SELECT a.* FROM premium_agents a WHERE a.id=? AND ${active}`,match[1],token);
 if(!agent)return reply({error:'Agente inactivo o acceso revocado'},403);
 if(request.method==='GET'){
  await db.prepare("UPDATE premium_agents SET last_seen_at=CURRENT_TIMESTAMP WHERE id=? AND active=1 AND (last_seen_at IS NULL OR last_seen_at<datetime('now','-1 minute'))").bind(agent.id).run();
  return reply({tools:[...tools,...(agent.finance?[financeTool]:[])].map(describeTool)});
 }
 if(request.method!=='POST')return reply({error:'Método no permitido'},405);
 const raw=await request.text();
 if(raw.length>2048)return reply({error:'Solicitud demasiado grande'},413);
 let body;try{body=JSON.parse(raw);}catch{return reply({error:'Solicitud no válida'},400);}
 if(!body||typeof body!=='object'||Array.isArray(body)||Object.hasOwn(body,'operatorId')||!uuid.test(request.headers.get('Idempotency-Key')||''))
  return reply({error:'Usa el contrato de herramientas y una clave UUID'},400);
 const {operation,inputs={}}=body,now=Date.now(),requestKey=request.headers.get('Idempotency-Key');
 if(!inputs||typeof inputs!=='object'||Array.isArray(inputs)||Object.hasOwn(inputs,'operatorId'))
  return reply({error:'El ámbito está ligado a la credencial'},400);
 if(operation==='conecta.business.read'||operation==='conecta.finance.read'){
  if(operation===financeTool[0]&&!agent.finance)return reply({error:'El propietario no habilitó finanzas'},403);
  const day=inputs.day??businessDay(now),start=typeof day==='string'?startOfDay(day):NaN;
  if(!/^\d{4}-\d{2}-\d{2}$/.test(String(day))||!Number.isFinite(start)||businessDay(start)!==day||
   Math.abs(start-now)>366*86400000)return reply({error:'Fecha no válida'},400);
  const data=await businessContext(db,agent.operator_id,day,now,operation===financeTool[0]);
  return reply({confirmed:true,value:operation===financeTool[0]?{day,generatedAt:data.generatedAt,finance:data.facts.finance}:data});
 }
 if(operation==='conecta.reports.list'){
  const records=await c.rows(db,`SELECT id,day,kind,created_at,acknowledged_at FROM premium_intelligence_reports
   WHERE operator_id=? ORDER BY created_at DESC,id DESC LIMIT 20`,[agent.operator_id]);
  return reply({confirmed:true,value:{reports:records}});
 }
 if(operation==='conecta.report.propose_review'){
  if(typeof inputs.reportId!=='string'||inputs.reportId.length>180)return reply({error:'Informe no válido'},400);
  await db.prepare(`INSERT OR IGNORE INTO premium_agent_proposals(id,agent_id,operator_id,report_id,request_key)
   SELECT ?,a.id,a.operator_id,r.id,? FROM premium_agents a JOIN premium_intelligence_reports r ON r.operator_id=a.operator_id
   WHERE a.id=? AND ${active} AND r.id=? AND r.acknowledged_at IS NULL`).bind(crypto.randomUUID(),requestKey,agent.id,token,inputs.reportId).run();
  const retry=await get(db,'SELECT report_id FROM premium_agent_proposals WHERE agent_id=? AND request_key=?',agent.id,requestKey);
  if(retry&&retry.report_id!==inputs.reportId)return reply({error:'La clave ya se usó para otro informe'},409);
  const proposal=await get(db,'SELECT id,state FROM premium_agent_proposals WHERE agent_id=? AND report_id=?',agent.id,inputs.reportId);
  return proposal?reply({confirmed:true,value:proposal}):reply({error:'Informe no disponible para revisión'},404);
 }
 return reply({error:'Capacidad no autorizada'},403);
}
