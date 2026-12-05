import {programTemplate} from './standard-program-template.mjs';
import {returnSchedulePlan} from './standard-schedule-return-plan.mjs';
import {schedulePairDefinitions,pairBatchMarker,departurePairOperations} from './standard-schedule-return-operations.mjs';
import {planSchedule} from './standard-recurring.mjs';
import {scheduleOperations} from './standard-schedule-operations.mjs';
import {validateScheduleDrivers,vehicleConflictMessage} from './standard-schedule-drivers.mjs';
import {prepareRouteOffer} from './standard-route-offers.mjs';
import {operatorReady,vehicleReady} from './standard-catalog.mjs';

// Parent groups link ordinary schedules; inventory and renewal keep using the same entities.
export async function handleProgramGroups(request,env,c){
 const {identity,owner,stmt,rows,failure,command,hash}=c,db=env.DB;
 const user=await identity(request,db),url=new URL(request.url),match=url.pathname.match(/^\/api\/program-groups(?:\/(preview|[0-9a-f-]{36}))?$/i);
 if(!match)throw failure('Programación no encontrada',404);
 const item=match[1];
 async function one(id){
  const group=await stmt(db,'SELECT * FROM standard_program_groups WHERE id=?',[id]).first();
  if(!group)throw failure('Programación no encontrada',404);
  await owner(db,user.id,group.operator_id);
  const schedules=await rows(db,`SELECT s.*,m.position,m.leg,v.model AS vehicle,v.capacity,r.origin,r.destination,r.price_cents AS priceCents,r.pickup_point AS pickupPoint,r.dropoff_point AS dropoffPoint,t.authorization_number AS authorizationNumber,t.frequency_reference AS frequencyReference,t.features,
   (SELECT json_group_array(json_object('city',city,'terminal',terminal,'offsetMinutes',offset_minutes,'fareCents',fare_cents)) FROM(SELECT * FROM standard_route_stops WHERE offer_id=r.id ORDER BY position)) AS stops_json,
   (SELECT COUNT(*) FROM departures WHERE schedule_id=s.id) AS departureCount
   FROM standard_program_members m JOIN standard_recurring_schedules s ON s.id=m.schedule_id JOIN vehicles v ON v.id=s.vehicle_id JOIN route_offers r ON r.id=s.offer_id LEFT JOIN standard_route_transport t ON t.offer_id=r.id WHERE m.group_id=? AND s.operator_id=? AND r.operator_id=? AND v.operator_id=? ORDER BY m.position,m.leg`,[id,group.operator_id,group.operator_id,group.operator_id]);
  const presented=schedules.map(s=>({...s,times:JSON.parse(s.times_json),weekdays:JSON.parse(s.weekdays_json),stops:JSON.parse(s.stops_json||'[]')})),pairs=await rows(db,'SELECT p.* FROM standard_schedule_return_pairs p JOIN standard_program_members m ON m.schedule_id=p.outbound_schedule_id WHERE m.group_id=?',[id]);
  let template=null,templateNotice=null;try{template=programTemplate(group,presented,pairs);}catch(error){if(error.status!==409)throw error;templateNotice=error.message;}
  return{group:{...group,schedules:presented,count:schedules.reduce((n,s)=>n+s.departureCount,0),template,templateNotice}};
 }
 if(request.method==='GET'){
  if(!item||item==='preview')throw failure('Selecciona una programación',400);
  return one(item);
 }
 if(request.method!=='POST'||item&&item!=='preview')throw failure('Método no permitido',405);
 const raw=await request.text();if(new TextEncoder().encode(raw).byteLength>65536)throw failure('Solicitud demasiado grande',413);
 let body;try{body=JSON.parse(raw);}catch{throw failure('Solicitud no válida');}
 if(!body||typeof body!=='object'||Array.isArray(body))throw failure('Solicitud no válida');
 await owner(db,user.id,body.operatorId);
 if(item!=='preview'){
  if(!/^[0-9a-f-]{36}$/i.test(body.requestId||''))throw failure('requestId requerido');
  const previous=await stmt(db,'SELECT * FROM standard_commands WHERE user_id=? AND request_id=?',[user.id,body.requestId]).first();
  if(previous){if(previous.kind!=='program_group'||previous.fingerprint!==await hash(JSON.stringify(body)))throw failure('Reintento con contenido distinto',409);return one(previous.entity_id);}
 }
 if(body.serviceType!=='shared')throw failure('La programación utiliza viajes compartidos');
 if(!Array.isArray(body.resources)||!body.resources.length||body.resources.length>100)throw failure('Selecciona entre 1 y 100 unidades');
 const ids=body.resources.map(r=>r?.vehicleId);
 if(ids.some(id=>typeof id!=='string'||!/^[0-9a-f-]{36}$/i.test(id))||new Set(ids).size!==ids.length)throw failure('Selecciona vehículos distintos');
 const vehicles=await rows(db,`SELECT v.* FROM vehicles v JOIN operators o ON o.id=v.operator_id WHERE v.operator_id=? AND v.id IN(SELECT value FROM json_each(?)) AND v.status='active' AND o.status='approved' AND ${operatorReady()} AND ${vehicleReady()}`,[body.operatorId,JSON.stringify(ids)]);
 if(vehicles.length!==ids.length)throw failure('Una unidad no está disponible en tu empresa',403);
 const byId=new Map(vehicles.map(v=>[v.id,v])),prepared=[],pairs=[];let count=0;
 for(const [position,resource]of body.resources.entries()){
  if(!resource||typeof resource!=='object'||Array.isArray(resource))throw failure('Revisa las unidades');
  const plan=planSchedule({...body,times:resource.times});count+=plan.departures.length;
  if(count>2000)throw failure('Publica hasta 2000 salidas por grupo; reduce el periodo');
  const offer=await prepareRouteOffer(db,env,{...body,vehicleId:resource.vehicleId},c,crypto.randomUUID(),null,{vehicle:byId.get(resource.vehicleId),bulk:true});
  const out={id:crypto.randomUUID(),operatorId:body.operatorId,offerId:offer.id,vehicleId:resource.vehicleId,driverId:resource.driverId,autoRenew:body.autoRenew,plan,offer,position,leg:'outbound'};prepared.push(out);
  if(body.returnTrip!==undefined){
   const returnPlan=returnSchedulePlan(plan,{...resource.returnTrip,durationMinutes:body.returnTrip?.durationMinutes});count+=returnPlan.departures.length;if(count>2000)throw failure('Publica hasta 2000 salidas por grupo; reduce el periodo');
   const back=body.returnTrip;if(!back||typeof back!=='object'||Array.isArray(back))throw failure('Completa los datos del regreso');
   const returnOffer=await prepareRouteOffer(db,env,{...back,operatorId:body.operatorId,vehicleId:resource.vehicleId,serviceType:'shared',origin:body.destination,destination:body.origin,pickupPoint:back.pickupPoint||body.dropoffPoint,dropoffPoint:back.dropoffPoint||body.pickupPoint,authorizationNumber:back.authorizationNumber??body.authorizationNumber,frequencyReference:back.frequencyReference??body.frequencyReference,features:back.features??body.features},c,crypto.randomUUID(),null,{vehicle:byId.get(resource.vehicleId),bulk:true});
   const returning={id:crypto.randomUUID(),operatorId:body.operatorId,offerId:returnOffer.id,vehicleId:resource.vehicleId,driverId:resource.returnTrip?.driverId===undefined?resource.driverId:resource.returnTrip.driverId,autoRenew:false,plan:returnPlan,offer:returnOffer,position,leg:'return'};
   out.returnScheduleId=returning.id;out.returnDelayMinutes=returnPlan.delayMinutes;prepared.push(returning);pairs.push({outboundId:out.id,returnId:returning.id,delayMinutes:returnPlan.delayMinutes});
  }else if(resource.returnTrip!==undefined)throw failure('Completa también el recorrido y tarifa del regreso');
 }
 const drivers=await validateScheduleDrivers(db,body.operatorId,prepared.map(s=>({...s,departures:s.plan.departures})));
 const first=Math.min(...prepared.map(s=>s.plan.departures[0].startsAt)),last=Math.max(...prepared.map(s=>s.plan.departures.at(-1).endsAt));
 const occupied=await rows(db,'SELECT vehicle_id,starts_at,ends_at FROM standard_vehicle_slots WHERE active=1 AND vehicle_id IN(SELECT value FROM json_each(?)) AND starts_at<? AND ends_at>?',[JSON.stringify(ids),last,first]);
 for(const s of prepared){const conflict=s.plan.departures.find(d=>occupied.some(o=>o.vehicle_id===s.vehicleId&&o.starts_at<d.endsAt&&o.ends_at>d.startsAt));if(conflict)throw failure(vehicleConflictMessage(s.offer.vehicle.model,conflict.startsAt),409);}
 if(item==='preview')return{preview:{count,units:prepared.map((s,i)=>({vehicleId:s.vehicleId,vehicle:s.offer.vehicle.model,capacity:s.offer.vehicle.capacity,leg:s.leg,position:s.position,origin:s.offer.origin,destination:s.offer.destination,priceCents:s.offer.priceCents,plan:s.plan,drivers:drivers[i]})),origin:prepared[0].offer.origin,destination:prepared[0].offer.destination,priceCents:prepared[0].offer.priceCents}};
 const id=crypto.randomUUID(),definitions=prepared.map(s=>s.offer.definition),extract=names=>names.map(n=>`json_extract(x.value,'$.${n}')`).join(','),json=JSON.stringify(definitions);
 const built=scheduleOperations(db,prepared,stmt),memberRows=prepared.map(s=>({id:s.id,position:s.position,leg:s.leg})),pairIds=pairs.map(p=>p.outboundId);
 const operations=[stmt(db,'INSERT INTO standard_program_groups(id,operator_id,created_by) VALUES(?,?,?)',[id,body.operatorId,user.id]),
  stmt(db,`INSERT INTO route_offers(id,operator_id,origin,destination,service_type,vehicle_type,price_cents,pickup_point,dropoff_point) SELECT ${extract(['id','operatorId','origin','destination','serviceType','vehicleType','priceCents','pickup','dropoff'])} FROM json_each(?) x`,[json]),
  stmt(db,`INSERT INTO standard_route_vehicles(offer_id,vehicle_id,duration_minutes) SELECT ${extract(['id','vehicleId','durationMinutes'])} FROM json_each(?) x`,[json]),
  stmt(db,`INSERT INTO standard_route_transport(offer_id,authorization_number,frequency_reference,features) SELECT ${extract(['id','authorizationNumber','frequencyReference','features'])} FROM json_each(?) x`,[json]),
  stmt(db,`INSERT INTO standard_route_stops(offer_id,position,city,terminal,offset_minutes,fare_cents) SELECT json_extract(x.value,'$.id'),json_extract(s.value,'$.position'),json_extract(s.value,'$.city'),json_extract(s.value,'$.terminal'),json_extract(s.value,'$.offsetMinutes'),json_extract(s.value,'$.fareCents') FROM json_each(?) x,json_each(json_extract(x.value,'$.stops')) s`,[json]),
  built.operations[0],
  stmt(db,`INSERT INTO standard_program_members(group_id,schedule_id,position,leg) SELECT ?,json_extract(x.value,'$.id'),json_extract(x.value,'$.position'),json_extract(x.value,'$.leg') FROM json_each(?) x`,[id,JSON.stringify(memberRows)]),
  ...(pairs.length?[schedulePairDefinitions(db,pairs,user.id,stmt),pairBatchMarker(db,pairIds,stmt)]:[]),
  ...built.operations.slice(1),
  ...(pairs.length?[departurePairOperations(db,prepared,built.departures,user.id,stmt),pairBatchMarker(db,pairIds,stmt,true)]:[])];
 return one(await command(db,user,body,'program_group',operations,id));
}
