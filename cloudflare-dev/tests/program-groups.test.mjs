import worker from '../worker.mjs';
import {APP_ORIGIN} from '../identity.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {runtime} from './runtime.mjs';
import {verifiedActor} from './verified-actor.mjs';
const day=n=>new Date(Date.now()-18000000+n*86400000).toISOString().slice(0,10);
test('Multi-unit programming previews without writes, publishes atomically, persists independent times and rejects cross-company access and duplicate retries',async()=>{
 const r=await runtime({developmentAuth:false,pilot:true});try{
 const owner=await verifiedActor(r,'group-owner'),other=await verifiedActor(r,'group-other');
 const op=(await owner.call('/operators',{name:'Programación de flota'})).data.id;
 const post=(path,b)=>owner.call('/pilot'+path,{operatorId:op,...b});assert.equal((await post('/prepare',{city:'Cuenca',acknowledge:true})).status,200);
 const ids=[];for(let n=0;n<4;n++){const v=await post('/vehicle',{type:'van',model:'Unidad '+n,capacity:12});assert.equal(v.status,200,JSON.stringify(v));ids.push(v.data.id);}
 const body={operatorId:op,serviceType:'shared',origin:'Cuenca',destination:'Guayaquil',pickupPoint:'Terminal Cuenca',dropoffPoint:'Terminal Guayaquil',priceCents:1500,durationMinutes:240,startDate:day(1),endDate:day(7),frequency:'daily',weekdays:[0,1,2,3,4,5,6],resources:ids.map((vehicleId,i)=>({vehicleId,times:[String(8+i).padStart(2,'0')+':00']})),requestId:crypto.randomUUID()};
 const preview=await owner.call('/program-groups/preview',body);assert.equal(preview.status,200,JSON.stringify(preview));assert.equal(preview.data.preview.count,28);assert.equal((await r.db.prepare('SELECT COUNT(*) n FROM departures').first()).n,0);
 const concurrent=await Promise.all([owner.call('/program-groups',body),owner.call('/program-groups',body)]);assert.ok(concurrent.every(x=>x.status===200));assert.equal(concurrent[0].data.group.id,concurrent[1].data.group.id);const saved=concurrent[0];assert.equal(saved.status,200,JSON.stringify(saved));assert.equal(saved.data.group.count,28);assert.equal(saved.data.group.schedules.length,4);for(let i=0;i<4;i++){assert.deepEqual(saved.data.group.schedules[i].times,body.resources[i].times);assert.equal(saved.data.group.schedules[i].vehicle_id,ids[i]);}
 const replay=await owner.call('/program-groups',body);assert.equal(replay.data.group.id,saved.data.group.id);assert.equal((await r.db.prepare('SELECT COUNT(*) n FROM departures').first()).n,28);
 assert.equal((await other.call('/program-groups/'+saved.data.group.id)).status,403);
 assert.equal((await owner.call('/program-groups',{...body,priceCents:2000})).status,409);
 assert.equal((await owner.call('/program-groups',{...body,requestId:crypto.randomUUID()})).status,409);
 const duplicate={...body,resources:[body.resources[0],body.resources[0]],requestId:crypto.randomUUID()};assert.equal((await owner.call('/program-groups',duplicate)).status,400);
 const counts=await r.db.prepare('SELECT (SELECT COUNT(*) FROM route_offers) offers,(SELECT COUNT(*) FROM standard_program_groups) groups,(SELECT COUNT(*) FROM standard_recurring_schedules) schedules').first();assert.deepEqual(counts,{offers:4,groups:1,schedules:4});
 }finally{await r.mf.dispose();}
});
test('A hundred units publish seven hundred departures with a bounded batch; concurrent groups and late database failures leave no partial inventory',async()=>{
 const r=await runtime({developmentAuth:false,pilot:true});try{
 const owner=await verifiedActor(r,'group-scale'),op=(await owner.call('/operators',{name:'Flota de cien unidades'})).data.id;
 await owner.call('/pilot/prepare',{operatorId:op,city:'Cuenca',acknowledge:true});
 const ids=[];for(let i=0;i<100;i++){const v=await owner.call('/pilot/vehicle',{operatorId:op,type:'van',model:'Unidad '+i,capacity:12});assert.equal(v.status,200,JSON.stringify(v));ids.push(v.data.id);}
 const base={operatorId:op,serviceType:'shared',origin:'Cuenca',destination:'Guayaquil',pickupPoint:'Terminal Cuenca',dropoffPoint:'Terminal Guayaquil',priceCents:1500,durationMinutes:240,startDate:day(1),endDate:day(7),frequency:'daily',weekdays:[0,1,2,3,4,5,6],resources:ids.map(vehicleId=>({vehicleId,times:['08:00']})),requestId:crypto.randomUUID()};
 const results=await Promise.all([owner.call('/program-groups',base),owner.call('/program-groups',{...base,requestId:crypto.randomUUID()})]);assert.deepEqual(results.map(r=>r.status).sort(),[200,409]);assert.equal(results.find(r=>r.status===200).data.group.count,700);
 assert.equal((await r.db.prepare('SELECT COUNT(*) n FROM standard_program_groups').first()).n,1);assert.equal((await r.db.prepare('SELECT COUNT(*) n FROM departures').first()).n,700);
 // Fail at command insertion, after every domain operation (including all departures and slots).
 await r.db.prepare("CREATE TRIGGER reject_program_commit BEFORE INSERT ON standard_commands WHEN NEW.kind='program_group' BEGIN SELECT RAISE(ABORT,'forced_late_failure'); END;").run();
 const before=await r.db.prepare('SELECT (SELECT COUNT(*) FROM route_offers) offers,(SELECT COUNT(*) FROM departures) departures,(SELECT COUNT(*) FROM standard_vehicle_slots) slots,(SELECT COUNT(*) FROM standard_recurring_schedules) schedules,(SELECT COUNT(*) FROM standard_program_groups) groups,(SELECT COUNT(*) FROM standard_program_members) members,(SELECT COUNT(*) FROM standard_commands) commands,(SELECT COUNT(*) FROM audit_events) audit').first();
 let failedAtCommit=null;const observedDB={prepare:(...args)=>r.db.prepare(...args),batch:async operations=>{try{return await r.db.batch(operations);}catch(error){failedAtCommit=error;throw error;}}};
 const response=await worker.fetch(new Request(APP_ORIGIN+'/api/program-groups',{method:'POST',headers:{Cookie:owner.cookie,Origin:APP_ORIGIN,'Content-Type':'application/json'},body:JSON.stringify({...base,startDate:day(10),endDate:day(16),requestId:crypto.randomUUID()})}),{DB:observedDB,ALLOW_DEVELOPMENT_AUTH:'false',PILOT_REGISTRATION_ENABLED:'true',PILOT_PREMIUM_ENABLED:'true',PILOT_OPERATIONS_ENABLED:'true'}),rejected={status:response.status,data:await response.json()};assert.match(failedAtCommit?.message||'',/forced_late_failure/);assert.equal(rejected.status,503);assert.equal(rejected.data.error,'No se pudo completar la operación');
 assert.deepEqual(await r.db.prepare('SELECT (SELECT COUNT(*) FROM route_offers) offers,(SELECT COUNT(*) FROM departures) departures,(SELECT COUNT(*) FROM standard_vehicle_slots) slots,(SELECT COUNT(*) FROM standard_recurring_schedules) schedules,(SELECT COUNT(*) FROM standard_program_groups) groups,(SELECT COUNT(*) FROM standard_program_members) members,(SELECT COUNT(*) FROM standard_commands) commands,(SELECT COUNT(*) FROM audit_events) audit').first(),before);
 }finally{await r.mf.dispose();}
});
test('Group resources require own active licensed drivers and cannot overlap a driver across units',async()=>{
 const r=await runtime({developmentAuth:false,pilot:true});try{
 const a=await verifiedActor(r,'group-drivers'),b=await verifiedActor(r,'group-driver-foreign'),op=(await a.call('/operators',{name:'Conductores de programación'})).data.id,other=(await b.call('/operators',{name:'Otra empresa'})).data.id;
 await a.call('/pilot/prepare',{operatorId:op,city:'Cuenca',acknowledge:true});await b.call('/pilot/prepare',{operatorId:other,city:'Cuenca',acknowledge:true});
 async function driver(actor,operatorId,number){const result=await actor.call('/operator-drivers',{operatorId,fullName:'Conductor '+number,phone:'+593991234567',identityNumber:'ID-'+number,licenseNumber:'LIC-'+number,licenseCategory:'D',licenseExpiresOn:'2099-12-31'});assert.equal(result.status,200,JSON.stringify(result));return result.data.id;}
 const ownDriver=await driver(a,op,'01'),foreignDriver=await driver(b,other,'02');const ids=[];for(let i=0;i<2;i++)ids.push((await a.call('/pilot/vehicle',{operatorId:op,type:'van',model:'Unidad '+i,capacity:12})).data.id);
 const base={operatorId:op,serviceType:'shared',origin:'Cuenca',destination:'Guayaquil',pickupPoint:'Cuenca',dropoffPoint:'Guayaquil',priceCents:1500,durationMinutes:240,startDate:day(1),endDate:day(2),frequency:'daily',weekdays:[0,1,2,3,4,5,6]};
 for(const [driverId,status]of [[foreignDriver,403],[ownDriver,409]]){const result=await a.call('/program-groups',{...base,resources:ids.map(vehicleId=>({vehicleId,times:['08:00'],driverId}))});assert.equal(result.status,status,JSON.stringify(result));}
 assert.equal((await r.db.prepare('SELECT COUNT(*) n FROM standard_program_groups').first()).n,0);
 const result=await a.call('/program-groups',{...base,resources:ids.map((vehicleId,i)=>({vehicleId,times:[i?'13:00':'08:00'],driverId:ownDriver}))});assert.equal(result.status,200,JSON.stringify(result));assert.equal(result.data.group.count,4);assert.equal((await r.db.prepare('SELECT COUNT(*) n FROM standard_departure_drivers WHERE driver_id=?').bind(ownDriver).first()).n,4);
 // Database scope guard remains effective even outside the HTTP handler.
 const foreignVehicle=(await b.call('/pilot/vehicle',{operatorId:other,type:'van',model:'Ajeno',capacity:12})).data.id;
 assert.equal((await a.call('/program-groups',{...base,resources:[{vehicleId:foreignVehicle,times:['18:00']}]})).status,403);
 }finally{await r.mf.dispose();}
});
