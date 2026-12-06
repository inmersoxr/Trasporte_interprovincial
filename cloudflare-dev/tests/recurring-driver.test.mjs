import test from 'node:test';
import assert from 'node:assert/strict';
import {runtime} from './runtime.mjs';
import {verifiedActor} from './verified-actor.mjs';
import {renewSchedules} from '../standard-recurring.mjs';
const day=n=>new Date(Date.now()-18000000+n*86400000).toISOString().slice(0,10);
test('Recurring driver choice survives publication and renewal, preserves habitual driver, rejects conflicts and foreign or expired licenses',async()=>{
 const r=await runtime({developmentAuth:false,pilot:true});try{
  const owner=await verifiedActor(r,'recurring-driver-owner'),other=await verifiedActor(r,'recurring-driver-other');
  const op=(await owner.call('/operators',{name:'Programación vinculada'})).data.id,foreignOp=(await other.call('/operators',{name:'Empresa independiente'})).data.id;
  const post=(path,b)=>owner.call('/pilot'+path,{operatorId:op,...b});assert.equal((await post('/prepare',{city:'Cuenca',acknowledge:true})).status,200);
  const profile={phone:'+593991234567',licenseCategory:'D',licenseExpiresOn:'2099-12-31'};
  async function driver(actor,operatorId,name,number,expiry){const result=await actor.call('/operator-drivers',{operatorId,...profile,fullName:name,identityNumber:'ID-'+number,licenseNumber:'LIC-'+number,...(expiry?{licenseExpiresOn:expiry}:{})});assert.equal(result.status,200,JSON.stringify(result));return result.data.id;}
  const usual=await driver(owner,op,'Conductor habitual','01'),chosen=await driver(owner,op,'Conductor elegido','02'),expired=await driver(owner,op,'Licencia por vencer','03',day(1)),foreign=await driver(other,foreignOp,'Conductor de otra empresa','04');
  const v=(await post('/vehicle',{type:'van',model:'Unidad uno',capacity:8,defaultDriverId:usual})).data.id,v2=(await post('/vehicle',{type:'van',model:'Unidad dos',capacity:8,defaultDriverId:usual})).data.id;
  const payload={vehicleId:v,driverId:chosen,origin:'Cuenca',destination:'Guayaquil',departLocal:day(1)+'T08:00',durationMinutes:120,frequency:'daily',until:day(3),priceCents:1500,pickup:'Terminal Cuenca',dropoff:'Terminal Guayaquil',requestId:crypto.randomUUID()};
  const preview=await post('/preview',payload);assert.equal(preview.status,200,JSON.stringify(preview));assert.equal(preview.data.count,3);assert.equal((await r.db.prepare('SELECT COUNT(*) n FROM departures').first()).n,0);
  const result=await post('/publish',payload);assert.equal(result.status,200,JSON.stringify(result));assert.equal(result.data.count,3);assert.equal((await post('/publish',payload)).data.scheduleId,result.data.scheduleId);
  const schedule=await r.db.prepare('SELECT * FROM standard_recurring_schedules WHERE id=?').bind(result.data.scheduleId).first();assert.equal(schedule.driver_override_id,chosen);
  assert.equal((await r.db.prepare('SELECT default_driver_id FROM vehicles WHERE id=?').bind(v).first()).default_driver_id,usual);
  assert.equal((await r.db.prepare('SELECT COUNT(*) n FROM standard_departure_drivers WHERE driver_id=?').bind(chosen).first()).n,3);
  const before=(await r.db.prepare('SELECT COUNT(*) n FROM departures').first()).n;
  for(const [driverId,status]of [[foreign,403],[expired,403],[chosen,409]]){const rejected=await post('/publish',{...payload,vehicleId:v2,driverId,requestId:crypto.randomUUID()});assert.equal(rejected.status,status,JSON.stringify(rejected));}
  assert.equal((await r.db.prepare('SELECT COUNT(*) n FROM departures').first()).n,before);
  const rolling=await owner.call('/recurring-schedules',{operatorId:op,offerId:schedule.offer_id,startDate:day(1),endDate:day(2),frequency:'daily',times:['18:00'],weekdays:[0,1,2,3,4,5,6],durationMinutes:120,driverId:chosen,autoRenew:true});assert.equal(rolling.status,200,JSON.stringify(rolling));
  const renewed=await renewSchedules({DB:r.db});assert.deepEqual(renewed,{renewed:1,failed:0});const generated=(await r.db.prepare('SELECT d.id,dr.driver_id FROM departures d JOIN standard_departure_drivers dr ON dr.departure_id=d.id WHERE d.schedule_id=?').bind(rolling.data.schedule.id).all()).results;assert.equal(generated.length,7);assert.ok(generated.every(d=>d.driver_id===chosen));assert.deepEqual(await renewSchedules({DB:r.db}),{renewed:0,failed:0});
  const unassigned=await post('/publish',{...payload,vehicleId:v2,driverId:null,requestId:crypto.randomUUID()});assert.equal(unassigned.status,200,JSON.stringify(unassigned));assert.equal((await r.db.prepare('SELECT COUNT(*) n FROM standard_departure_drivers dr JOIN departures d ON d.id=dr.departure_id WHERE d.schedule_id=?').bind(unassigned.data.scheduleId).first()).n,0);
  await assert.rejects(r.db.prepare('UPDATE standard_recurring_schedules SET driver_override_id=? WHERE id=?').bind(foreign,schedule.id).run(),/driver_scope/);
 }finally{await r.mf.dispose();}
});
