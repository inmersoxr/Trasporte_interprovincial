import test from 'node:test';
import assert from 'node:assert/strict';
import {runtime} from './runtime.mjs';
import {verifiedActor} from './verified-actor.mjs';
import {APP_ORIGIN} from '../identity.mjs';
import {deliverIntelligence} from '../premium-intelligence.mjs';

test('A Super Premium owner can attach and revoke an external AI agent with company-scoped tools',async()=>{
 const r=await runtime({developmentAuth:false,pilot:true});
 try{
  const [owner,foreign]=await Promise.all([verifiedActor(r,'agent-owner'),verifiedActor(r,'agent-foreign')]);
  const ok=async promise=>{const response=await promise;assert.equal(response.status,200,JSON.stringify(response));return response.data;};
  const company=(await ok(owner.call('/operators',{name:'Empresa de agente ficticio'}))).id;
  const other=(await ok(foreign.call('/operators',{name:'Empresa ajena ficticia'}))).id;
  const user=(await ok(owner.call('/me'))).id,path='/premium/intelligence/';
  const registry=path+'agents?operatorId='+company;
  const settings={operatorId:company,enabled:true,alerts:false,morning:360,evening:1200,revision:0};
  await ok(owner.call(path+'preferences',settings));
  assert.equal((await owner.call(registry)).status,403);
  await r.db.prepare("INSERT INTO platform_admins(user_id,role) VALUES(?,'owner')").bind(user).run();
  await ok(owner.call('/platform/premium-intelligence',{operatorId:company,active:true}));
  assert.equal((await foreign.call(registry)).status,403);
  const secret='a8'.repeat(32),secondSecret='c1'.repeat(32);
  const {id}=await ok(owner.call(path+'agents',{operatorId:company,label:'Agente ficticio de operaciones',finance:false,secret}));
  const financial=(await ok(owner.call(path+'agents',{operatorId:company,label:'Agente ficticio de finanzas',finance:true,secret:secondSecret}))).id;
  assert.doesNotMatch(JSON.stringify(await ok(owner.call(registry))),/a8a8a8|c1c1c1|secret_hash/);
  const once=crypto.randomUUID();
  const tool=async(operation,inputs,key=crypto.randomUUID(),credential=id+'.'+secret)=>{
   const response=await r.mf.dispatchFetch(APP_ORIGIN+'/api/premium/agent-tools',{
    method:operation?'POST':'GET',
    headers:{Authorization:'Bearer '+credential,'Idempotency-Key':key,'Content-Type':'application/json'},
    body:operation?JSON.stringify({operation,inputs}):undefined
   });
   return {status:response.status,data:await response.json()};
  };
  assert.deepEqual((await ok(tool())).tools.map(x=>x.operation),['conecta.business.read','conecta.reports.list','conecta.report.propose_review']);
  assert.equal((await tool('conecta.business.read',{operatorId:other})).status,400);
  assert.equal((await tool('conecta.finance.read',{})).status,403);
  assert.equal((await ok(tool('conecta.finance.read',{},undefined,financial+'.'+secondSecret))).value.finance.confirmedRevenueCents,0);
  assert.equal((await tool('conecta.report.review',{})).status,403);
  const {next_at}=await r.db.prepare('SELECT next_at FROM premium_intelligence_preferences WHERE operator_id=?').bind(company).first();
  await deliverIntelligence({DB:r.db},next_at);
  const [report]=(await ok(tool('conecta.reports.list',{}))).value.reports;
  assert.equal(report.acknowledged_at,null);
  const proposed=(await ok(tool('conecta.report.propose_review',{reportId:report.id},once))).value;
  assert.equal(proposed.state,'pending');
  assert.equal((await ok(tool('conecta.report.propose_review',{reportId:report.id},once))).value.id,proposed.id);
  assert.equal((await tool('conecta.report.propose_review',{reportId:'otro-informe'},once)).status,409);
  assert.equal((await owner.call(path+'agent-decision',{operatorId:company,id:proposed.id,decision:'approved'})).status,400);
  const decision={operatorId:company,id:proposed.id,decision:'approved',confirm:true,requestId:crypto.randomUUID()};
  await ok(owner.call(path+'agent-decision',decision));
  await ok(owner.call(path+'agent-decision',decision));
  assert.ok((await ok(tool('conecta.reports.list',{}))).value.reports[0].acknowledged_at);
  await ok(owner.call(path+'agent-revoke',{operatorId:company,id}));
  assert.equal((await tool('conecta.business.read',{})).status,403);
  assert.equal((await tool('conecta.business.read',{},undefined,id+'.'+secondSecret)).status,403);
  await ok(owner.call('/platform/premium-intelligence',{operatorId:company,active:false}));
  assert.equal((await tool('conecta.business.read',{},undefined,financial+'.'+secondSecret)).status,403);
  assert.equal((await owner.call(path+'reports?operatorId='+company)).status,200);
 }finally{await r.mf.dispose();}
});
