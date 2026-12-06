import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {runtime} from './runtime.mjs';
import {deliverIntelligence,businessCapability} from '../premium-intelligence.mjs';
import {businessDay,startOfDay} from '../premium-intelligence-context.mjs';
import {command} from '../standard-api.mjs';
import {publishEntityOperations} from '../standard-entity.mjs';

test('Premium context, Super Premium delivery and scoped Núcleo capabilities share the operational ledger',async()=>{
 const r=await runtime();
 try{
  const {db,call}=r,write=(sql,...args)=>db.prepare(sql).bind(...args);
  const [owner,other]=await Promise.all([call('/sessions',{}),call('/sessions',{})]).then(items=>items.map(item=>item.data.token));
  const post=(path,data,actor=owner)=>call(path,{...data,requestId:data.requestId||crypto.randomUUID()},actor);
  const ok=async result=>{const res=await result;assert.equal(res.status,200,JSON.stringify(res));return res.data;};
  const op=(await ok(post('/operators',{name:'Operadora de prueba'}))).id;
  const foreign=(await ok(post('/operators',{name:'Empresa ajena'},other))).id;
  const ownerId=(await ok(call('/me',undefined,owner))).id;
  const context='/premium/intelligence/context?operatorId='+op,route='/premium/intelligence/';
  const reports=route+'reports?operatorId='+op;
  assert.equal((await call(context,undefined,owner)).status,403);
  await ok(post('/premium/activate',{operatorId:op}));
  await ok(post('/premium/activate',{operatorId:foreign},other));
  assert.equal((await call(context,undefined,other)).status,403);
  assert.equal((await ok(call(context,undefined,owner))).level,'premium');
  assert.equal((await call(reports,undefined,owner)).status,200);
  assert.equal((await post('/platform/premium-intelligence',{operatorId:op,active:true})).status,403);
  await write("INSERT INTO platform_admins(user_id,role) VALUES(?,'owner')",ownerId).run();
  await ok(post('/platform/premium-intelligence',{operatorId:op,active:true}));
  const day=businessDay(Date.now()),start=startOfDay(day),now=start+6*3600000+60000;
  const vehicle=(await ok(post('/vehicles',{operatorId:op,model:'Bus de prueba',type:'van',capacity:12}))).id;
  const offer=(await ok(post('/route-offers',{operatorId:op,vehicleId:vehicle,origin:'Cuenca',destination:'Quito',serviceType:'shared',priceCents:1000}))).id;
  const departure=crypto.randomUUID();
  await write('INSERT INTO departures(id,offer_id,vehicle_id,depart_at) VALUES(?,?,?,?)',
   departure,offer,vehicle,new Date(start+12*3600000).toISOString()).run();
  await write("INSERT INTO premium_component_plans(id,operator_id,vehicle_id,component,label,due_on) VALUES(?,?,?,'oil','Prueba',?)",
   crypto.randomUUID(),op,vehicle,day).run();
  const before=await ok(call(context,undefined,owner));
  assert.equal(before.level,'super_premium');
  assert.equal(before.facts.departures.scheduled,1);
  assert.equal(before.facts.departures.seats,12);
  assert.equal(before.facts.work.maintenanceDue,1);
  assert.deepEqual(before.recommendations.map(x=>x.code),['driver_missing','maintenance_due']);
  const preference={operatorId:op,enabled:true,alerts:true,morning:360,evening:1200,revision:0,requestId:crypto.randomUUID()};
  assert.equal((await ok(post(route+'preferences',preference))).revision,1);
  assert.equal((await ok(post(route+'preferences',preference))).revision,1);
  assert.equal((await post(route+'preferences',{...preference,requestId:crypto.randomUUID()})).status,409);
  await write("UPDATE premium_intelligence_preferences SET next_at=?,next_alert_at=? WHERE operator_id=?",now-60000,now-60000,op).run();
  await Promise.all([deliverIntelligence({DB:db},now),deliverIntelligence({DB:db},now)]);
  await deliverIntelligence({DB:db},now+60000);
  const stored=(await ok(call(reports,undefined,owner))).reports;
  assert.equal(stored.filter(x=>x.kind==='morning').length,1);
  assert.equal(stored.filter(x=>x.kind==='alert').length,2);
  const morning=stored.find(x=>x.kind==='morning');
  const evening=start+1200*60000;
  assert.equal((await deliverIntelligence({DB:db},evening)).failed,false);
  assert.equal((await ok(call(reports,undefined,owner))).reports.filter(x=>x.kind==='closing').length,1);
  assert.equal((await ok(call('/notifications',undefined,owner))).items.filter(x=>x.kind==='premium_intelligence').length,4);
  assert.equal((await ok(call('/notifications',undefined,other))).items.filter(x=>x.kind==='premium_intelligence').length,0);
  assert.equal((await post(route+'review',{operatorId:op,id:morning.id})).status,400);

  const scope={DB:db,ENTITY_BUSINESS_TOKEN:crypto.randomUUID(),ENTITY_BASE_URL:'http://127.0.0.1:18011',ENTITY_OPERATIONS_API_TOKEN:'fixture'};
  const mapping=new Map();
  const core=async (url,req)=>{
   if(url.pathname.endsWith('/status'))return Response.json({space:'conectaops'});
   const {entities=[],relations=[]}=JSON.parse(req.body);
   return Response.json({entities:entities.map(e=>{
    if(!mapping.has(e.key))mapping.set(e.key,crypto.randomUUID());
    return mapping.get(e.key);
   }),relations:relations.map(()=>crypto.randomUUID())},{status:201});
  };
  for(let i=0;i<8;i++)await publishEntityOperations(scope,core);
  assert.equal((await write('SELECT entity_id FROM entity_operations_organization_ids WHERE operator_id=?',op).first()).entity_id,mapping.get(op));
  const service=async (operation,inputs,resource=mapping.get(op),secret=scope.ENTITY_BUSINESS_TOKEN,key=crypto.randomUUID())=>{
   const response=await businessCapability(new Request('https://worker.example/internal/entity/business',{method:'POST',
    headers:{Authorization:'Bearer '+secret,'Idempotency-Key':key},body:JSON.stringify({operation,space:'conectaops',resource_id:resource,inputs})}),scope,{command});
   return {status:response.status,data:await response.json()};
  };
  const delegationId=(await ok(post(route+'delegate',{operatorId:op,scope:'operations',minutes:15}))).id;
  const params={delegationId,day};
  assert.equal((await service('conecta.business.read',params,mapping.get(foreign))).status,403);
  assert.equal((await service('conecta.business.read',params,mapping.get(op),'wrong')).status,401);
  assert.equal((await service('conecta.finance.read',params)).status,403);
  assert.equal((await ok(service('conecta.business.read',params))).value.facts.finance,undefined);
  const financial=(await ok(post(route+'delegate',{operatorId:op,scope:'finance',minutes:15}))).id;
  assert.equal((await ok(service('conecta.finance.read',{delegationId:financial,day}))).value.finance.confirmedRevenueCents,0);
  const review=(await ok(post(route+'delegate',{operatorId:op,scope:'review',minutes:15}))).id;
  const key=crypto.randomUUID(),action={delegationId:review,reportId:morning.id,confirm:true};
  await ok(service('conecta.report.review',action,mapping.get(op),undefined,key));
  await ok(service('conecta.report.review',action,mapping.get(op),undefined,key));
  assert.equal((await write("SELECT count(*) n FROM standard_commands WHERE kind='premium_intelligence_review'").first()).n,1);
  assert.ok((await ok(call(reports,undefined,owner))).reports.find(x=>x.id===morning.id).acknowledged_at);
  if(process.env.PREMIUM_CORE_TEST==='true')await verifyNucleo(r,scope,op,params,morning.id,review,day);
  await ok(post(route+'revoke',{operatorId:op,id:delegationId}));
  assert.equal((await service('conecta.business.read',params)).status,403);
  await ok(post('/platform/premium-intelligence',{operatorId:op,active:false}));
  assert.equal((await call(reports,undefined,owner)).status,200);
  assert.equal((await ok(call('/notifications',undefined,owner))).items.filter(x=>x.kind==='premium_intelligence').length,4);
 }finally{await r.mf.dispose();}
});

async function verifyNucleo(r,fixture,operator,params,reportId,review,day){
 const base=process.env.ENTITY_BASE_URL,token=process.env.ENTITY_OPERATIONS_API_TOKEN;
 const port=Number(process.env.ENTITY_TEST_CAPABILITY_PORT);
 const relay=createServer(async(req,res)=>{
  try{
   const body=[];for await(const chunk of req)body.push(chunk);
   const result=await businessCapability(new Request('https://worker.example/internal/entity/business',{
    method:'POST',body:Buffer.concat(body),headers:{Authorization:'Bearer '+fixture.ENTITY_BUSINESS_TOKEN,
     'Idempotency-Key':req.headers['idempotency-key']||''}
   }),fixture,{command});
   res.writeHead(result.status,{'Content-Type':'application/json'});res.end(await result.text());
  }catch{res.writeHead(500);res.end();}
 });
 relay.listen(port,'127.0.0.1');
 await once(relay,'listening');
 try{
  const rest=async(path,body,method='POST')=>{
   const response=await fetch(new URL('/v1/'+path,base),{method,headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body)});
   assert.ok(response.ok,await response.clone().text());
   return response.json();
  };
  const record=await rest('entityization',{request_id:crypto.randomUUID(),source:'conecta-operations',
   entities:[{namespace:'conecta:organization',key:operator,type:'Organization'}]});
  const resource=record.entities[0];
  await r.db.prepare('UPDATE entity_operations_organization_ids SET entity_id=? WHERE operator_id=?').bind(resource,operator).run();
  const types=(properties)=>({type:'object',properties,required:Object.keys(properties),additionalProperties:false});
  const str={type:'string'},bool={type:'boolean'};
  for(const [operation,input,output,mode] of [
   ['conecta.business.read',params,{type:'object',required:['facts','source','day']},'read'],
   ['conecta.report.review',{delegationId:review,reportId,confirm:true},types({id:str,reviewed:bool}),'action']
  ]){
   const permission='conecta:business',cap=await rest('entities/'+resource+'/capabilities',
    {operation,required_permission:permission,description:'CONECTA business capability'});
   const inputSchema=types(Object.fromEntries(Object.keys(input).map(key=>[key,key==='confirm'?bool:str])));
   await rest('integrations/capabilities/'+cap.id+'/binding',{adapter:'conecta-business',descriptor:{
    capability_id:cap.id,resource_id:resource,canonical_id:operation,modality:mode,category:'business',
    permission,provenance:{source:'conecta'},semantics:'Use the authorized operator capability',input_schema:inputSchema,output_schema:output
   }},'PUT');
   const result=await rest('integrations/invocations',{request_id:crypto.randomUUID(),capability_id:cap.id,inputs:input});
   assert.equal(result.status,'verified');
   assert.equal(result.simulated,false);
   if(mode==='read')assert.equal(result.value.day,day);
   else assert.equal(result.value.id,reportId);
  }
 }finally{await new Promise(resolve=>relay.close(resolve));}
}
