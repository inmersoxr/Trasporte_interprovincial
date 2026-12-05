import test from 'node:test';
import assert from 'node:assert/strict';
import {runtime} from './runtime.mjs';
import {verifiedActor} from './verified-actor.mjs';
import {renewSchedules} from '../standard-recurring.mjs';
const NOW=Date.now(),day=n=>new Date(NOW-18000000+n*86400000).toISOString().slice(0,10);
test('08.07 recurring schedules recover drivers on each leg date, retain explicit and unassigned policies, and expose only each driver agenda through renewal',async()=>{
 const r=await runtime({developmentAuth:false,pilot:true});try{
 const owner=await verifiedActor(r,'recovery-owner'),actors=await Promise.all(['a','b'].map(s=>verifiedActor(r,'recovery-driver-'+s))),op=(await owner.call('/operators',{name:'Conductores recuperados por fecha'})).data.id;
 await owner.call('/pilot/prepare',{operatorId:op,city:'Cuenca',acknowledge:true});
 const drivers=[];for(const [i,s]of ['a','b'].entries()){
  const userId=(await r.db.prepare('SELECT user_id FROM auth_identities WHERE subject=?').bind('recovery-driver-'+s).first()).user_id;
  await r.db.prepare("INSERT INTO memberships(user_id,operator_id,role) VALUES(?,?,'driver')").bind(userId,op).run();
  const profile=await owner.call('/operator-drivers',{operatorId:op,fullName:'Conductor '+s.toUpperCase(),identityNumber:'REC-'+s,phone:'+59399123456'+i,licenseNumber:'REC-LIC-'+s,licenseCategory:'D',licenseExpiresOn:'2099-12-31',userId});assert.equal(profile.status,200,JSON.stringify(profile));drivers.push(profile.data.id);
 }
 const vehicle=(await owner.call('/pilot/vehicle',{operatorId:op,type:'van',model:'Unidad con relevo nocturno',capacity:12,defaultDriverId:drivers[0]})).data.id;
 async function period(n){const body={operatorId:op,vehicleId:vehicle,driverId:drivers[1],startDate:day(n),endDate:day(n),reason:'Relevo del conductor habitual'},preview=await owner.call('/driver-periods',{...body,preview:true});assert.equal(preview.status,200,JSON.stringify(preview));const saved=await owner.call('/driver-periods',{...body,previewHash:preview.data.preview.previewHash});assert.equal(saved.status,200,JSON.stringify(saved));}
 await period(2);
 const base={operatorId:op,serviceType:'shared',origin:'Cuenca',destination:'Guayaquil',pickupPoint:'Terminal Cuenca',dropoffPoint:'Terminal Guayaquil',priceCents:1500,durationMinutes:60,startDate:day(1),endDate:day(1),frequency:'daily',weekdays:[0,1,2,3,4,5,6],autoRenew:true,returnTrip:{priceCents:1800,durationMinutes:60,pickupPoint:'Terminal Guayaquil',dropoffPoint:'Terminal Cuenca'},resources:[{vehicleId:vehicle,times:['22:00'],returnTrip:{time:'00:00',offsetDays:1}}]};
 const preview=await owner.call('/program-groups/preview',base);assert.equal(preview.status,200,JSON.stringify(preview));assert.deepEqual(preview.data.preview.units.map(u=>u.drivers[0].driverName),['Conductor A','Conductor B']);assert.equal((await r.db.prepare('SELECT COUNT(*) n FROM departures').first()).n,0);
 const saved=await owner.call('/program-groups',base);assert.equal(saved.status,200,JSON.stringify(saved));assert.deepEqual(await renewSchedules({DB:r.db},NOW),{renewed:1,failed:0});assert.deepEqual(await renewSchedules({DB:r.db},NOW),{renewed:0,failed:0});
 const snapshots=(await r.db.prepare('SELECT d.id,d.depart_at,td.driver_id FROM departures d JOIN standard_departure_drivers td ON td.departure_id=d.id WHERE d.vehicle_id=? ORDER BY d.depart_at').bind(vehicle).all()).results;assert.equal(snapshots.length,14);for(const d of snapshots)assert.equal(d.driver_id,new Date(Date.parse(d.depart_at)-18000000).toISOString().slice(0,10)===day(2)?drivers[1]:drivers[0]);
 for(const [i,actor]of actors.entries()){const agenda=await actor.call('/pilot/dashboard?'+new URLSearchParams({operatorId:op,from:day(1),to:day(8)}));assert.equal(agenda.status,200,JSON.stringify(agenda));assert.deepEqual(agenda.data.trips.map(t=>t.id).sort(),snapshots.filter(d=>d.driver_id===drivers[i]).map(d=>d.id).sort());assert.equal((await actor.call('/program-groups/'+saved.data.group.id)).status,403);}
 assert.equal((await r.db.prepare('SELECT default_driver_id FROM vehicles WHERE id=?').bind(vehicle).first()).default_driver_id,drivers[0]);
 await period(10);const explicit={...base,startDate:day(10),endDate:day(10),autoRenew:false,resources:[{vehicleId:vehicle,times:['08:00'],driverId:drivers[0],returnTrip:{time:'10:00',offsetDays:0,driverId:null}}]},p2=await owner.call('/program-groups/preview',explicit);assert.equal(p2.status,200,JSON.stringify(p2));assert.deepEqual(p2.data.preview.units.map(u=>u.drivers[0].driverId),[drivers[0],null]);const s2=await owner.call('/program-groups',explicit);assert.equal(s2.status,200,JSON.stringify(s2));const back=s2.data.group.schedules.find(s=>s.leg==='return');assert.equal(back.suppress_default_driver,1);assert.equal((await r.db.prepare('SELECT COUNT(*) n FROM standard_departure_drivers td JOIN departures d ON d.id=td.departure_id WHERE d.schedule_id=?').bind(back.id).first()).n,0);assert.equal((await r.db.prepare('SELECT default_driver_id FROM vehicles WHERE id=?').bind(vehicle).first()).default_driver_id,drivers[0]);
 }finally{await r.mf.dispose();}
});
