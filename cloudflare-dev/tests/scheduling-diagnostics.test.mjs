import test from 'node:test';
import assert from 'node:assert/strict';
import {runtime} from './runtime.mjs';
import {verifiedActor} from './verified-actor.mjs';
const NOW=Date.now(),day=n=>new Date(NOW-18000000+n*86400000).toISOString().slice(0,10);
test('Scheduling diagnostics identify own conflicting vehicle, driver and Ecuador time; pending drivers stay publishable and foreign resources stay private',async()=>{
 const r=await runtime({developmentAuth:false,pilot:true});try{
 const owner=await verifiedActor(r,'diagnostics-owner'),other=await verifiedActor(r,'diagnostics-other'),op=(await owner.call('/operators',{name:'Diagnóstico de programación'})).data.id,foreign=(await other.call('/operators',{name:'Empresa ajena'})).data.id;
 for(const [actor,operatorId]of [[owner,op],[other,foreign]])assert.equal((await actor.call('/pilot/prepare',{operatorId,city:'Cuenca',acknowledge:true})).status,200);
 const driver=(await owner.call('/operator-drivers',{operatorId:op,fullName:'Carlos Ríos',identityNumber:'DIAG-CARLOS',phone:'+593991234567',licenseNumber:'DIAG-LIC',licenseCategory:'D',licenseExpiresOn:'2099-12-31'})).data.id;
 const ids=[];for(const model of ['Unidad Norte','Unidad Sur'])ids.push((await owner.call('/pilot/vehicle',{operatorId:op,type:'van',model,capacity:12})).data.id);
 const secretVehicle=(await other.call('/pilot/vehicle',{operatorId:foreign,type:'van',model:'Unidad confidencial ajena',capacity:12})).data.id;
 const existing=await owner.call('/pilot/publish',{operatorId:op,vehicleId:ids[0],driverId:driver,origin:'Cuenca',destination:'Guayaquil',departLocal:day(1)+'T08:00',durationMinutes:60,frequency:'once',priceCents:1500,pickup:'Terminal Cuenca',dropoff:'Terminal Guayaquil'});assert.equal(existing.status,200,JSON.stringify(existing));
 const body={operatorId:op,serviceType:'shared',origin:'Cuenca',destination:'Guayaquil',pickupPoint:'Terminal Cuenca',dropoffPoint:'Terminal Guayaquil',priceCents:1500,durationMinutes:60,startDate:day(1),endDate:day(1),frequency:'daily',weekdays:[0,1,2,3,4,5,6],resources:[{vehicleId:ids[0],times:['08:00'],driverId:null}]};
 const counts=()=>r.db.prepare('SELECT (SELECT COUNT(*) FROM route_offers) routes,(SELECT COUNT(*) FROM departures) trips,(SELECT COUNT(*) FROM standard_recurring_schedules) schedules,(SELECT COUNT(*) FROM standard_commands) commands').first(),before=await counts();
 const vehicleConflict=await owner.call('/program-groups/preview',body);assert.equal(vehicleConflict.status,409);assert.match(vehicleConflict.data.error,/Unidad Norte/);assert.match(vehicleConflict.data.error,/08:00/);assert.ok(vehicleConflict.data.error.includes(day(1).slice(0,4)));assert.ok(!vehicleConflict.data.error.includes(ids[0]));assert.deepEqual(await counts(),before);
 const driverConflict=await owner.call('/program-groups/preview',{...body,resources:[{vehicleId:ids[1],times:['08:00'],driverId:driver}]});assert.equal(driverConflict.status,409);assert.match(driverConflict.data.error,/Carlos Ríos/);assert.match(driverConflict.data.error,/Unidad Sur/);assert.match(driverConflict.data.error,/08:00/);assert.deepEqual(await counts(),before);
 const internal=await owner.call('/program-groups',{...body,resources:ids.map(vehicleId=>({vehicleId,times:['11:00'],driverId:driver}))});assert.equal(internal.status,409);for(const text of ['Carlos Ríos','Unidad Norte','Unidad Sur','11:00'])assert.ok(internal.data.error.includes(text));assert.deepEqual(await counts(),before);
 const foreignAttempt=await owner.call('/program-groups/preview',{...body,resources:[{vehicleId:secretVehicle,times:['11:00']}]});assert.equal(foreignAttempt.status,403);assert.ok(!foreignAttempt.data.error.includes('confidencial'));const noAccess=await other.call('/program-groups/preview',body);assert.equal(noAccess.status,403);assert.ok(!noAccess.data.error.includes('Unidad Norte'));assert.deepEqual(await counts(),before);
 const pending={...body,resources:ids.map(vehicleId=>({vehicleId,times:['14:00'],driverId:null}))},preview=await owner.call('/program-groups/preview',pending);assert.equal(preview.status,200,JSON.stringify(preview));assert.ok(preview.data.preview.units.every(u=>u.drivers.length===1&&u.drivers[0].driverId===null));assert.deepEqual(await counts(),before);
 const published=await owner.call('/program-groups',pending);assert.equal(published.status,200,JSON.stringify(published));assert.equal(published.data.group.count,2);assert.equal((await r.db.prepare('SELECT COUNT(*) n FROM standard_departure_drivers').first()).n,1);
 }finally{await r.mf.dispose();}
});
