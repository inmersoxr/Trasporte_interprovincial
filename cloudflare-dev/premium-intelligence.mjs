import {businessContext,businessDay,startOfDay} from './premium-intelligence-context.mjs';
import {commercialPremium} from './standard-permissions.mjs';
import {transactionCapability} from './standard-organization-access.mjs';

const dayMs=86400000, quarter=900000;
const uuid=value=>typeof value==='string'&&/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(value);
const capabilities=new Map([['operations','reports.read'],['finance','finance.read'],['review','company.edit']]);
export function intelligenceEntitled(operator){return `EXISTS(SELECT 1 FROM premium_intelligence_entitlements g
 WHERE g.operator_id=${operator} AND g.active=1) AND ${premiumEntitled(operator)}`;}
export const premiumEntitled=operator=>`EXISTS(SELECT 1 FROM premium_tenants t JOIN operators o ON o.id=t.operator_id
 WHERE t.operator_id=${operator} AND t.active=1 AND (o.data_scope='qa' OR ${commercialPremium}))`;
const active=intelligenceEntitled('p.operator_id');
const get=(db,sql,...args)=>db.prepare(sql).bind(...args).first();
const validDay=day=>/^\d{4}-\d{2}-\d{2}$/.test(day)&&Number.isFinite(startOfDay(day))&&businessDay(startOfDay(day))===day;

function schedule(now,morning,evening){
 const start=startOfDay(businessDay(now));
 const slots=[start+morning*60000,start+evening*60000,start+dayMs+morning*60000];
 return slots.find(time=>time>now);
}

function visibleSnapshot(snapshot,finance){
 if(finance)return snapshot;
 delete snapshot.facts.finance;
 delete snapshot.estimates.referenceResultCents;
 if(!snapshot.unavailable.includes('finance'))snapshot.unavailable.push('finance');
 return snapshot;
}

const assertion=(db,sql,...args)=>db.prepare('INSERT INTO premium_intelligence_assertions(id,valid) SELECT ?, EXISTS('+sql+')').bind(crypto.randomUUID(),...args);
const licensed=(db,operator)=>assertion(db,'SELECT 1 FROM operators p WHERE p.id=? AND '+intelligenceEntitled('p.id'),operator);

export function reportReview(db,user,operator,reportId,delegation){
 return [
  transactionCapability(db,user.id,operator,'company.edit'),
  assertion(db,'SELECT 1 WHERE '+premiumEntitled('?'),operator),
  ...(delegation?[licensed(db,operator)]:[]),
  ...(delegation?[assertion(db,`SELECT 1 FROM premium_intelligence_delegations WHERE id=? AND actor_id=? AND operator_id=?
      AND revoked_at IS NULL AND expires_at>unixepoch('now')*1000`,delegation,user.id,operator)]:[]),
  db.prepare(`UPDATE premium_intelligence_reports SET acknowledged_at=coalesce(acknowledged_at,?),
    acknowledged_by=coalesce(acknowledged_by,?) WHERE id=? AND operator_id=? AND acknowledged_at IS NULL`)
    .bind(Date.now(),user.id,reportId,operator)
 ];
}

export async function intelligence(request,env,c,user,operator,can,body){
 const {DB:db}=env,{failure,integer,command}=c,url=new URL(request.url);
 const path=url.pathname.split('/').at(-1),now=Date.now();
 const grant=await get(db,'SELECT active FROM premium_intelligence_entitlements WHERE operator_id=?',operator);
 if(path==='context'&&request.method==='GET'){
  if(!can('reports.read'))throw failure('Sin acceso a informes de la empresa',403);
  const day=url.searchParams.get('day')||businessDay(now);
  if(!validDay(day)||Math.abs(now-startOfDay(day))>366*dayMs)throw failure('Fecha no válida');
  return {level:grant?.active?'super_premium':'premium',...(await businessContext(db,operator,day,now,can('finance.read')))};
 }
 if(path==='reports'&&request.method==='GET'){
  if(!can('reports.read'))throw failure('Sin acceso a informes de la empresa',403);
  const records=await c.rows(db,`SELECT id,day,kind,snapshot,created_at,acknowledged_at FROM premium_intelligence_reports
    WHERE operator_id=? ORDER BY created_at DESC,id DESC LIMIT 50`,[operator]);
  const preferences=await get(db,`SELECT enabled,morning,evening,alerts,revision,next_at,next_alert_at,failures
    FROM premium_intelligence_preferences WHERE operator_id=?`,operator);
  return {preferences,reports:records.map(({snapshot,...row})=>({...row,snapshot:visibleSnapshot(JSON.parse(snapshot),can('finance.read'))}))};
 }
 if(request.method!=='POST'||!can('company.edit'))throw failure('Sin permiso para esta operación',403);
 const run=(sql,...args)=>db.prepare(sql).bind(...args);
 const guard=transactionCapability(db,user.id,operator,'company.edit');
 const scopeGuard=assertion(db,'SELECT 1 WHERE '+premiumEntitled('?'),operator);
 if(path==='preferences'){
  const morning=integer(body.morning,0,1438,'Hora del resumen'),evening=integer(body.evening,1,1439,'Hora del cierre');
  if(evening<=morning||typeof body.enabled!=='boolean'||typeof body.alerts!=='boolean')throw failure('Revisa la programación');
  const previous=integer(body.revision,0,100000000,'Revisión');
  const id=await command(db,user,body,'premium_intelligence_preferences',[guard,scopeGuard,
   assertion(db,'SELECT 1 WHERE coalesce((SELECT revision FROM premium_intelligence_preferences WHERE operator_id=?),0)=?',operator,previous),
   run(`INSERT INTO premium_intelligence_preferences(operator_id,enabled,morning,evening,alerts,revision,next_at,next_alert_at)
     SELECT ?,?,?,?,?,1,?,? WHERE ?=0 OR EXISTS(SELECT 1 FROM premium_intelligence_preferences WHERE operator_id=?)
     ON CONFLICT(operator_id) DO UPDATE SET enabled=excluded.enabled,morning=excluded.morning,evening=excluded.evening,
     alerts=excluded.alerts,revision=premium_intelligence_preferences.revision+1,next_at=excluded.next_at,next_alert_at=excluded.next_alert_at,
     retry_at=0,failures=0 WHERE premium_intelligence_preferences.revision=?`,operator,Number(body.enabled),morning,evening,
     Number(body.alerts),schedule(now,morning,evening),now,previous,operator,previous)
  ],operator);
  return {id,revision:previous+1};
 }
 if(path==='delegate'){
  if(!grant?.active)throw failure('Super Premium no habilitado para la empresa',403);
  const cap=capabilities.get(body.scope);
  if(!cap||!can(cap))throw failure('Alcance no autorizado',403);
  const minutes=integer(body.minutes,1,60,'Vigencia en minutos'),id=crypto.randomUUID();
  return {id:await command(db,user,body,'premium_intelligence_delegate',[guard,licensed(db,operator),transactionCapability(db,user.id,operator,cap),
   run('INSERT INTO premium_intelligence_delegations(id,operator_id,actor_id,scope,expires_at) VALUES(?,?,?,?,?)',
    id,operator,user.id,body.scope,now+minutes*60000)],id)};
 }
 if(path==='revoke'){
  if(!uuid(body.id)||!await get(db,'SELECT 1 FROM premium_intelligence_delegations WHERE operator_id=? AND id=?',operator,body.id))
   throw failure('Delegación no encontrada',404);
  return {id:await command(db,user,body,'premium_intelligence_revoke',[guard,
   run('UPDATE premium_intelligence_delegations SET revoked_at=coalesce(revoked_at,?) WHERE id=? AND operator_id=?',now,body.id,operator)
  ],body.id)};
 }
 if(path==='review'){
  if(body.confirm!==true||!await get(db,'SELECT 1 FROM premium_intelligence_reports WHERE operator_id=? AND id=?',operator,body.id||''))
   throw failure('Confirma un informe de tu empresa',400);
  return {id:await command(db,user,body,'premium_intelligence_review',reportReview(db,user,operator,body.id),body.id)};
 }
 throw failure('Ruta no encontrada',404);
}

export async function deliverIntelligence(env,now=Date.now()){
 const db=env.DB,day=businessDay(now);
 const run=(sql,...args)=>db.prepare(sql).bind(...args);
 const due=`SELECT p.*, CASE WHEN next_at<=? THEN next_at ELSE next_alert_at END AS due
  FROM premium_intelligence_preferences p WHERE enabled=1 AND retry_at<=?
  AND (next_at<=? OR alerts=1 AND next_alert_at<=?) AND ${premiumEntitled('p.operator_id')} ORDER BY due,operator_id LIMIT 5`;
 const {results}=await run(due,now,now,now,now).all();
 let failures=0;
 for(const p of results){
  try{
   const scheduled=p.next_at<=now,operator=p.operator_id;
   const date=scheduled?businessDay(p.next_at):day;
   const kind=scheduled?(p.next_at-startOfDay(date)===p.morning*60000?'morning':'closing'):'alert';
   const report=await businessContext(db,operator,date,now,scheduled);
   const ids=scheduled?[kind]:report.recommendations.map(signal=>signal.code);
   const stillEnabled=`EXISTS(SELECT 1 FROM premium_intelligence_preferences p WHERE operator_id=? AND enabled=1
    AND revision=? AND next_at=? AND next_alert_at=? AND ${premiumEntitled('p.operator_id')})`;
   const expected=[operator,p.revision,p.next_at,p.next_alert_at];
   const writes=ids.flatMap(key=>{
    const id='intelligence:'+operator+':'+date+':'+key;
    const signal=report.recommendations.find(s=>s.code===key);
    const title=kind==='morning'?'Resumen operativo':kind==='closing'?'Cierre operativo':'Alerta de operación';
    const snapshot=signal?{...report,recommendations:[signal]}:report;
    return [
     run(`INSERT OR IGNORE INTO premium_intelligence_reports(id,operator_id,day,kind,snapshot,created_at)
      SELECT ?,?,?,?,?,? WHERE ${stillEnabled}`,id,operator,date,kind,JSON.stringify(snapshot),now,...expected),
     run(`INSERT OR IGNORE INTO standard_notifications(id,user_id,operator_id,kind,title,body,target)
      SELECT ?||':'||m.user_id,m.user_id,?,'premium_intelligence',?,?,?
      FROM memberships m JOIN users u ON u.id=m.user_id AND u.status='active'
      WHERE m.operator_id=? AND ${stillEnabled} AND EXISTS(SELECT 1 FROM organization_capabilities c
        WHERE c.operator_id=m.operator_id AND c.user_id=m.user_id AND c.capability IN('*','reports.read'))`,
      id,operator,title,signal?.action||'Consulta el informe de tu empresa.','/premium/?operator='+encodeURIComponent(operator)+'&intelligence=1',
      operator,...expected)
    ];
   });
   await db.batch([...writes,run(`UPDATE premium_intelligence_preferences SET next_at=?,next_alert_at=?,retry_at=0,failures=0
    WHERE operator_id=? AND ${stillEnabled}`,
    scheduled?schedule(now,p.morning,p.evening):p.next_at,
    !scheduled?now+quarter:p.next_alert_at,operator,...expected)]);
  }catch(error){
   failures++;
   await run(`UPDATE premium_intelligence_preferences SET retry_at=?,failures=failures+1 WHERE operator_id=? AND revision=?`,
    now+Math.min(3600000,60000*2**Math.min(p.failures,6)),p.operator_id,p.revision).run();
   console.error('CONECTA could not deliver an intelligence report');
  }
 }
 return {failed:failures>0};
}

export async function businessCapability(request,env,c){
 const response=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
 const secret=env.ENTITY_BUSINESS_TOKEN;
 if(!secret)return response({},404);
 if(request.method!=='POST')return response({},405);
 const required='Bearer '+secret,auth=request.headers.get('Authorization')||'';
 let different=required.length^auth.length;
 for(let i=0;i<required.length;i++)different|=(auth.charCodeAt(i)||0)^required.charCodeAt(i);
 if(different)return response({},401);
 const raw=await request.text();
 if(raw.length>2048)return response({},413);
 let input;
 try{input=JSON.parse(raw);}catch{return response({},400);}
 const db=env.DB,params=input?.inputs,now=Date.now(),key=request.headers.get('Idempotency-Key');
 const scope=new Map([['conecta.business.read','operations'],['conecta.finance.read','finance'],['conecta.report.review','review']]).get(input?.operation);
 if(!scope||input.space!=='conectaops'||!uuid(input.resource_id)||!uuid(params?.delegationId)||!uuid(key))return response({},400);
 const d=await get(db,`SELECT p.operator_id,p.actor_id FROM premium_intelligence_delegations p
  JOIN entity_operations_organization_ids x ON x.operator_id=p.operator_id JOIN users u ON u.id=p.actor_id AND u.status='active'
  WHERE p.id=? AND p.scope=? AND p.revoked_at IS NULL AND p.expires_at>? AND x.entity_id=? AND ${active}
  AND EXISTS(SELECT 1 FROM organization_capabilities c WHERE c.operator_id=p.operator_id AND c.user_id=p.actor_id AND c.capability IN('*',?))`,
  params.delegationId,scope,now,input.resource_id,capabilities.get(scope));
 if(!d)return response({},403);
 if(scope==='review'){
  if(params.confirm!==true||typeof params.reportId!=='string'||!await get(db,`SELECT 1 FROM premium_intelligence_reports WHERE id=? AND operator_id=?`,
   params.reportId,d.operator_id))return response({},404);
  const actor={id:d.actor_id};
  await c.command(db,actor,{requestId:key,delegationId:params.delegationId,reportId:params.reportId},'premium_intelligence_review',
   reportReview(db,actor,d.operator_id,params.reportId,params.delegationId),params.reportId);
  return response({confirmed:true,value:{id:params.reportId,reviewed:true}});
 }
 const day=params.day||businessDay(now);
 if(typeof day!=='string'||!validDay(day)||Math.abs(now-startOfDay(day))>366*dayMs)return response({},400);
 const snapshot=await businessContext(db,d.operator_id,day,now,scope==='finance');
 return response({confirmed:true,value:scope==='finance'?{
  day,generatedAt:snapshot.generatedAt,source:snapshot.source,finance:snapshot.facts.finance,referenceResultCents:snapshot.estimates.referenceResultCents
 }:snapshot});
}
