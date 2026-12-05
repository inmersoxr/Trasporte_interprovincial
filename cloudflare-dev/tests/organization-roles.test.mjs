import test from 'node:test';import assert from 'node:assert/strict';import {runtime} from './runtime.mjs';import {verifiedActor} from './verified-actor.mjs';import {seedReviewedOperator} from './onboarding-fixture.mjs';
test('Enterprise roles enforce real APIs, multi-role permissions retain resource scope and departure driver overrides vehicle assignment',async()=>{
 const r=await runtime({developmentAuth:false});try{
 const owner=await verifiedActor(r,'roles-owner'),op=(await owner.call('/operators',{name:'Empresa de roles integrados'})).data.id;
 const v1=(await owner.call('/vehicles',{operatorId:op,type:'van',model:'Unidad primera',capacity:4})).data.id,v2=(await owner.call('/vehicles',{operatorId:op,type:'van',model:'Unidad segunda',capacity:4})).data.id;
 const p1=await seedReviewedOperator(r.db,op,v1),p2=await seedReviewedOperator(r.db,op,v2);
 await r.db.prepare("INSERT INTO platform_subscriptions(operator_id,plan,status,fee_cents,cycle_months,revision,last_request,fingerprint) VALUES(?,'premium','trial',0,1,1,'fixture','fixture')").bind(op).run();
 async function actor(name,roles,legacyRole='driver'){const a=await verifiedActor(r,name),id=(await a.call('/me')).data.id;await r.db.batch([r.db.prepare("INSERT INTO memberships(user_id,operator_id,role) VALUES(?,?,?)").bind(id,op,legacyRole),r.db.prepare('INSERT INTO organization_membership_settings(user_id,operator_id,updated_by,updated_at) VALUES(?,?,?,?)').bind(id,op,(await owner.call('/me')).data.id,Date.now()),...roles.map(role=>r.db.prepare('INSERT INTO organization_member_roles(user_id,operator_id,role) VALUES(?,?,?)').bind(id,op,role))]);return{...a,id};}
 const d1=await actor('roles-driver-one',['driver','fleet_manager'],'admin'),d2=await actor('roles-driver-two',['driver']),finance=await actor('roles-finance',['accountant']),sales=await actor('roles-sales',['sales_agent']),fleet=await actor('roles-fleet',['fleet_manager']),ops=await actor('roles-operations',['operations_admin']);
 const scopedOwner=await actor('roles-scoped-owner',['vehicle_owner','accountant']);await r.db.prepare('INSERT INTO organization_vehicle_access_grants(user_id,operator_id,vehicle_id) VALUES(?,?,?)').bind(scopedOwner.id,op,v2).run();
 const legacyAdmin=await actor('roles-preserved-admin',['admin','driver']);assert.equal((await legacyAdmin.call('/company-identity?operatorId='+op)).data.canEdit,true);
 const branch=crypto.randomUUID();await r.db.prepare("INSERT INTO premium_branches(id,operator_id,name,city) VALUES(?,?,'Central','Cuenca')").bind(branch,op).run();
 await r.db.batch([r.db.prepare('UPDATE standard_drivers SET user_id=? WHERE id=?').bind(d1.id,p1.driverId),r.db.prepare('UPDATE standard_drivers SET user_id=? WHERE id=?').bind(d2.id,p2.driverId),r.db.prepare('UPDATE vehicles SET default_driver_id=? WHERE id=?').bind(p1.driverId,v1),r.db.prepare('UPDATE vehicles SET default_driver_id=? WHERE id=?').bind(p2.driverId,v2),r.db.prepare('INSERT INTO premium_assignments(vehicle_id,operator_id,branch_id,driver_user_id) VALUES(?,?,?,?)').bind(v1,op,branch,d1.id),r.db.prepare('INSERT INTO premium_assignments(vehicle_id,operator_id,branch_id,driver_user_id) VALUES(?,?,?,?)').bind(v2,op,branch,d2.id)]);
 const route=(await owner.call('/route-offers',{operatorId:op,vehicleId:v1,origin:'Cuenca',destination:'Guayaquil',serviceType:'shared',priceCents:1500,pickupPoint:'Terminal Cuenca',dropoffPoint:'Terminal Guayaquil'})).data.id;
 const departure=(await ops.call('/departures',{operatorId:op,offerId:route,departAt:new Date(Date.now()+600000).toISOString(),durationMinutes:60,driverId:p2.driverId}));assert.equal(departure.status,200,JSON.stringify(departure));const dep=departure.data.id;
 const get=(a,path)=>a.call(path+'?operatorId='+op),post=(a,path,body)=>a.call('/premium/enterprise'+path,{operatorId:op,...body});
 assert.equal((await get(finance,'/operations')).status,403);assert.equal((await finance.call('/operations',{operatorId:op,kind:'departure',id:dep,action:'start'})).status,403);
 assert.equal((await get(finance,'/premium/finance')).status,200);assert.equal((await get(fleet,'/premium/finance')).status,403);assert.equal((await get(ops,'/premium/enterprise/payroll-lines')).status,403);
 assert.equal((await post(finance,'/employees',{fullName:'Persona confidencial',jobTitle:'Contabilidad',basePayCents:50000})).status,200);
 const fleetData=await get(fleet,'/premium/enterprise');assert.equal(fleetData.status,200);assert.ok(fleetData.data.employees.length);assert.equal(fleetData.data.employees[0].base_pay_cents,undefined);assert.deepEqual(fleetData.data.documents,[]);assert.deepEqual(fleetData.data.payroll,[]);
 const salesData=await get(sales,'/premium/enterprise');assert.equal(salesData.status,200);assert.deepEqual(salesData.data.employees,[]);assert.deepEqual(salesData.data.payroll,[]);
 assert.equal((await post(sales,'/partners',{kind:'supplier',name:'Proveedor prohibido'})).status,403);assert.equal((await post(sales,'/partners',{kind:'customer',name:'Cliente autorizado'})).status,200);
 assert.equal((await post(sales,'/payroll',{startsOn:'2026-11-01',endsOn:'2026-11-30'})).status,403);
 const sale=await post(sales,'/direct-sale',{departureId:dep,seatNumbers:[1],passengers:['Viajero de prueba'],contactPhone:'+593991112244',quotedPriceCents:1500});assert.equal(sale.status,200,JSON.stringify(sale));assert.equal((await r.db.prepare('SELECT departure_id FROM bookings WHERE id=?').bind(sale.data.booking.id).first()).departure_id,dep);
 assert.equal((await d1.call('/operations',{operatorId:op,kind:'departure',id:dep,action:'start'})).status,403,'fleet read rights must not widen driving scope');
 assert.equal((await d1.call('/operations?operatorId='+op)).data.bookings.length,0,'fleet role must not widen driver manifest scope');
 assert.equal((await get(d2,'/operations')).data.bookings.length,1,'per-departure driver can see manifest despite habitual vehicle assignment');
 const started=await d2.call('/operations',{operatorId:op,kind:'departure',id:dep,action:'start'});assert.equal(started.status,200,JSON.stringify(started));const trip=started.data.liveId;
 const manifestEvent=sale.data.booking.id+':board:0';
 const boarding=await d2.call('/operations',{operatorId:op,kind:'departure',action:'board',code:sale.data.booking.qrCodes[0],serviceId:dep,serviceKind:'departure'});
 assert.equal(boarding.status,200,JSON.stringify(boarding.data));
 assert.equal((await get(d1,'/operations/history')).data.events.some(event=>event.id===manifestEvent),false);
 assert.equal((await d1.call('/operations/history?operatorId='+op+'&cursor='+manifestEvent)).status,404);
 assert.ok((await get(d2,'/operations/history')).data.events.some(event=>event.id===manifestEvent));
 assert.ok((await get(d2,'/operations/history')).data.events.some(event=>event.entity_id===dep));
 assert.equal((await get(sales,'/operations')).data.bookings.length,1);

 assert.equal((await finance.call('/gps/'+trip)).status,404);assert.equal((await scopedOwner.call('/gps/'+trip)).status,404,'financial vehicle metadata must not widen owner GPS scope');assert.equal((await get(scopedOwner,'/premium/enterprise/fleet')).data.fleet.length,1);assert.equal((await scopedOwner.call('/premium/enterprise/vehicle-history?operatorId='+op+'&vehicleId='+v1)).status,403);const track=await fleet.call('/gps/'+trip);assert.equal(track.status,200);assert.equal(track.data.canSend,false);
 assert.equal((await fleet.call('/gps/'+trip+'/positions',{positions:[]})).status,403);
 assert.equal((await sales.call('/operations',{operatorId:op,kind:'departure',id:dep,action:'start'})).status,403);
 await r.db.prepare('DELETE FROM memberships WHERE operator_id=? AND user_id=?').bind(op,d2.id).run();assert.equal((await d2.call('/gps/'+trip)).status,404);assert.equal((await d2.call('/operations?operatorId='+op)).status,403);
 assert.equal((await sales.call('/bookings/'+sale.data.booking.id)).status,200);await r.db.prepare('DELETE FROM memberships WHERE operator_id=? AND user_id=?').bind(op,sales.id).run();assert.equal((await sales.call('/bookings/'+sale.data.booking.id)).status,403);assert.deepEqual((await sales.call('/bookings')).data.bookings,[]);assert.deepEqual((await get(owner,'/team/access')).data.capabilities,['*']);
 }finally{await r.mf.dispose();}
});
