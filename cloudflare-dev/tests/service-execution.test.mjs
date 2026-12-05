import test from 'node:test';
import assert from 'node:assert/strict';
import {runtime} from './runtime.mjs';
import {verifiedActor} from './verified-actor.mjs';
import {seedReviewedOperator} from './onboarding-fixture.mjs';
import {handleOperations} from '../standard-operations.mjs';
import {stmt,rows,failure,integer} from '../standard-api.mjs';
async function fixture(){
 const r=await runtime({developmentAuth:false}),a=await verifiedActor(r,'execution-owner'),other=await verifiedActor(r,'execution-other');
 const op=(await a.call('/operators',{name:'Ejecución verificable'})).data.id;
 const v=(await a.call('/vehicles',{operatorId:op,type:'van',model:'Unidad de ejecución',capacity:4})).data.id;await seedReviewedOperator(r.db,op,v);
 const offer=(await a.call('/route-offers',{operatorId:op,vehicleId:v,origin:'Cuenca',destination:'Guayaquil',serviceType:'shared',priceCents:1500,pickupPoint:'Terminal Cuenca',dropoffPoint:'Terminal Guayaquil'})).data.id;
 const d=await a.call('/departures',{operatorId:op,offerId:offer,departAt:new Date(Date.now()+600000).toISOString()});assert.equal(d.status,200,JSON.stringify(d.data));
 const body={operatorId:op,kind:'departure',id:d.data.id},execute=(action,execution)=>a.call('/operations',{...body,action,...(execution===undefined?{}:{execution})});
 return{...r,a,other,op,v,id:d.data.id,body,execute,user:(await a.call('/me')).data,profile:()=>r.db.prepare('SELECT * FROM premium_vehicle_profiles WHERE vehicle_id=?').bind(v).first(),track:()=>r.db.prepare('SELECT * FROM standard_tracking WHERE departure_id=?').bind(d.data.id).first()};
}
test('Service execution persists manual readings/preparation, rejects decreases, retries once and closes public GPS',async()=>{
 const f=await fixture();try{
 assert.equal((await f.other.call('/operations/execution?'+new URLSearchParams(f.body))).status,403);
 assert.equal((await f.execute('start',{odometerKm:1000,prepared:false})).status,400);
 assert.equal((await f.execute('start',{odometerKm:1.5,prepared:true})).status,400);
 assert.equal(await f.track(),null);
 const starts=await Promise.all([f.execute('start',{odometerKm:1000,prepared:true}),f.execute('start',{odometerKm:1000,prepared:true})]);assert.deepEqual(starts.map(x=>x.status),[200,200]);assert.equal(starts[0].data.liveId,starts[1].data.liveId);
 const initial=await f.track();assert.equal(initial.initial_odometer_km,1000);assert.equal(initial.started_by,f.user.id);assert.equal(initial.execution_vehicle_id,f.v);assert.ok(initial.prepared_at>0);assert.equal(initial.started_at,initial.prepared_at);assert.equal((await f.profile()).odometer_km,1000);
 const context=(await f.a.call('/operations/execution?'+new URLSearchParams(f.body))).data;assert.equal(context.execution.initialKm,1000);
 const share=(await f.a.call('/gps/'+initial.id+'/share',{})).data;assert.ok(share.token);
 assert.equal((await f.execute('finish',{odometerKm:999})).status,409);assert.equal((await f.track()).service_status,'running');assert.equal((await f.profile()).odometer_km,1000);
 const finishes=await Promise.all([f.execute('finish',{odometerKm:1120}),f.execute('finish',{odometerKm:1120})]);assert.ok(finishes.some(x=>x.status===200));assert.ok(finishes.every(x=>[200,409].includes(x.status)));
 assert.equal((await f.execute('finish',{odometerKm:1120})).status,200);
 const final=await f.track();assert.equal(final.final_odometer_km,1120);assert.equal(final.finished_by,f.user.id);assert.ok(final.finished_at>=final.started_at);assert.equal((await f.profile()).odometer_km,1120);
 assert.equal((await f.db.prepare('SELECT COUNT(*) n FROM premium_odometer_history WHERE vehicle_id=?').bind(f.v).first()).n,2);
 assert.equal((await f.db.prepare("SELECT COUNT(*) n FROM standard_operational_events WHERE entity_id=? AND event='service_completed'").bind(f.id).first()).n,1);
 assert.equal((await f.db.prepare('SELECT COUNT(*) n FROM standard_vehicle_slots WHERE departure_id=? AND active=1').bind(f.id).first()).n,0);
 assert.equal((await f.a.call('/gps/public/'+share.token)).status,404);
 }finally{await f.mf.dispose();}
});
test('Unavailable readings are explicit; older clients never fabricate mileage or preparation',async()=>{
 const f=await fixture();try{
 assert.equal((await f.execute('start',{prepared:true,odometerKm:null,unavailableReason:'x'})).status,400);
 assert.equal((await f.execute('start',{prepared:true,odometerKm:null,unavailableReason:'Pantalla del odómetro averiada'})).status,200);
 assert.equal((await f.track()).initial_odometer_note,'Pantalla del odómetro averiada');assert.equal(await f.profile(),null);
 assert.equal((await f.execute('finish',{odometerKm:null,unavailableReason:'Sigue sin lectura visible'})).status,200);assert.equal((await f.track()).final_odometer_km,null);assert.equal(await f.profile(),null);
 }finally{await f.mf.dispose();}
 const legacy=await fixture();try{assert.equal((await legacy.execute('start')).status,200);const t=await legacy.track();assert.equal(t.prepared_at,null);assert.equal(t.initial_odometer_km,null);assert.equal((await legacy.execute('finish')).status,200);assert.equal(await legacy.profile(),null);}finally{await legacy.mf.dispose();}
});
async function intercepted(f,action,change){
 const db={prepare:sql=>f.db.prepare(sql),batch:async commands=>{await change();return f.db.batch(commands);}};
 return handleOperations(new Request('https://dev.example/api/operations',{method:'POST',body:JSON.stringify({...f.body,action,execution:{odometerKm:action==='start'?100:110,prepared:true}})}),{DB:db,ALLOW_DEVELOPMENT_AUTH:'false'},{identity:async()=>f.user,stmt,rows,failure,integer});
}
test('Permission revocation between read and commit rolls back both start and finish with odometer and slots intact',async()=>{
 const f=await fixture();try{
 const revoke=()=>f.db.prepare('DELETE FROM memberships WHERE operator_id=? AND user_id=?').bind(f.op,f.user.id).run();
 await assert.rejects(intercepted(f,'start',revoke),e=>e.status===403);assert.equal(await f.track(),null);assert.equal(await f.profile(),null);
 await f.db.prepare("INSERT INTO memberships(user_id,operator_id,role) VALUES(?,?,'owner')").bind(f.user.id,f.op).run();assert.equal((await f.execute('start',{prepared:true,odometerKm:100})).status,200);
 await assert.rejects(intercepted(f,'finish',revoke),e=>e.status===403);assert.equal((await f.track()).service_status,'running');assert.equal((await f.profile()).odometer_km,100);
 assert.equal((await f.db.prepare('SELECT COUNT(*) n FROM standard_vehicle_slots WHERE departure_id=? AND active=1').bind(f.id).first()).n,1);
 }finally{await f.mf.dispose();}
});
test('Vehicle reassignment racing start is rejected; a newer fleet reading rolls back finalization without GPS mileage addition',async()=>{
 const f=await fixture();try{
 const replacement=(await f.a.call('/vehicles',{operatorId:f.op,type:'van',model:'Otra unidad',capacity:4})).data.id;await seedReviewedOperator(f.db,f.op,replacement);
 assert.equal((await f.execute('start',{prepared:true,odometerKm:100,vehicleId:replacement})).status,409);assert.equal(await f.track(),null);
 await assert.rejects(intercepted(f,'start',()=>f.db.prepare('UPDATE departures SET vehicle_id=? WHERE id=?').bind(replacement,f.id).run()),e=>e.status===409);assert.equal(await f.track(),null);assert.equal(await f.profile(),null);
 await f.db.prepare('UPDATE departures SET vehicle_id=? WHERE id=?').bind(f.v,f.id).run();assert.equal((await f.execute('start',{prepared:true,odometerKm:100})).status,200);
 await f.db.prepare('UPDATE premium_vehicle_profiles SET odometer_km=200 WHERE vehicle_id=?').bind(f.v).run();
 assert.equal((await f.execute('finish',{odometerKm:150})).status,409);assert.equal((await f.track()).service_status,'running');assert.equal((await f.track()).final_odometer_km,null);assert.equal((await f.profile()).odometer_km,200);
 assert.equal((await f.execute('finish',{odometerKm:220})).status,200);assert.equal((await f.profile()).odometer_km,220);
 }finally{await f.mf.dispose();}
});
