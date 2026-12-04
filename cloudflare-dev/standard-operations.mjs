import {privateAgenda} from './standard-private-agenda.mjs';
import {privateDriver} from './standard-private-drivers.mjs';
import {tripReports} from './standard-trip-reports.mjs';
import {requireCapability,transactionCapability,transactionService} from './standard-organization-access.mjs';
import {executionInput,odometerStatement,executionError} from './standard-execution.mjs';
import {pageCursor,nextPage,cursorClause} from './standard-pagination.mjs';
import {role,operate,visibleService} from './standard-permissions.mjs';
import {prepareRoad,tripSnapshot,applyTripCommand,ROUTE_ID} from '../shared/trip-core.mjs';
import route from './out/reference-route.mjs';
import {cookie,COOKIE} from './identity.mjs';
import {boardPassenger,boardingWindow} from './standard-boarding.mjs';
const road=prepareRoad(route),validId=s=>typeof s==='string'&&/^[0-9a-f-]{36}$/i.test(s);
const notice='Este enlace no dispone de ubicación GPS.';
export async function handleOperations(request,env,core){
 const {identity,stmt,rows,owner,failure,integer}=core,db=env.DB,url=new URL(request.url),path=url.pathname;
 const tripMatch=path.match(/^\/api\/trips\/([0-9a-f-]{36})(\/commands)?$/i);
 async function permissions(row){
  if(!request.headers.get('Authorization')&&!cookie(request,COOKIE))return {control:false,passenger:false};
  let user;try{user=await identity(request,db);}catch(error){if([401,403].includes(error.status))return{control:false,passenger:false};throw error;}
  const control=!!await stmt(db,"SELECT 1 FROM organization_capabilities WHERE user_id=? AND operator_id=? AND capability IN('*','trips.operate_all')",[user.id,row.operator_id]).first();
  const passenger=!!await stmt(db,`SELECT 1 FROM bookings WHERE customer_id=? AND sales_channel<>'office' AND status='confirmed' AND (id=? OR departure_id=?)
   UNION SELECT 1 FROM standard_custom_bookings WHERE customer_id=? AND id=? AND status<>'cancelled' LIMIT 1`,[user.id,row.booking_id,row.departure_id,user.id,row.custom_booking_id]).first();
  return {control,passenger};
 }
 const publicView=async row=>row.mode==='operations'?{trip:JSON.parse(row.state_json),snapshot:null,permissions:await permissions(row),serverNow:Date.now(),source:'operations',simulated:false,notice:'Estado operativo registrado por tu operadora. No es seguimiento GPS.'}:({trip:JSON.parse(row.state_json),snapshot:tripSnapshot(JSON.parse(row.state_json),road),permissions:await permissions(row),serverNow:Date.now(),expiresAt:null,notice,source:'simulator',simulated:true});
 if(tripMatch){
  const row=await stmt(db,'SELECT * FROM standard_tracking WHERE id=?',[tripMatch[1]]).first();if(!row)throw failure('Seguimiento no encontrado',404);
  if(request.method==='GET'&&!tripMatch[2])return publicView(row);
  if(request.method!=='POST'||!tripMatch[2])throw failure('Método no permitido',405);
  if(row.mode==='operations')throw failure('El estado del servicio se gestiona desde Operaciones; no hay simulación ni SOS automático',409);
  const access=await permissions(row),raw=await request.text();if(raw.length>4096)throw failure('Solicitud demasiado grande',413);
  let b;try{b=JSON.parse(raw);}catch{throw failure('JSON no válido');}if(!b||typeof b!=='object')throw failure('Solicitud no válida');
  if(!access.control&&!(access.passenger&&['sos','close-sos'].includes(b.action)))throw failure('Este acceso no puede controlar el seguimiento',403);
  if(!validId(b.requestId))throw failure('requestId no válido');
  if(row.service_status==='completed'&&['start','pause','speed','reset'].includes(b.action))throw failure('Servicio ya finalizado',409);
  const state=JSON.parse(row.state_json);
  if(state.events.some(e=>e.id===b.requestId))return publicView(row);
  if(b.expectedRevision!==row.revision)throw failure('Seguimiento actualizado por otra sesión',409);
  let next;try{next=applyTripCommand(state,{action:b.action,multiplier:b.multiplier,requestId:b.requestId,alertId:b.action==='sos'?crypto.randomUUID():b.alertId},road);}catch(error){throw failure(error.message);}
  if(next===state)return publicView(row);
  const result=await stmt(db,'UPDATE standard_tracking SET state_json=?,revision=? WHERE id=? AND revision=?',[JSON.stringify(next),next.revision,row.id,row.revision]).run();
  if(result.meta.changes!==1)throw failure('Otra sesión actualizó el seguimiento; reintenta',409);
  return publicView({...row,state_json:JSON.stringify(next),revision:next.revision});
 }
 const user=await identity(request,db);
 if(path==='/api/operations/private-agenda')return privateAgenda(request,env,core,user);
 if(path==='/api/operations/private-driver')return privateDriver(request,env,core,user);
 if(path==='/api/operations/reports')return tripReports(request,env,core,user);
 if(path==='/api/operations/history'&&request.method==='GET'){
  const op=url.searchParams.get('operatorId'),cursor=url.searchParams.get('cursor');await requireCapability(db,user.id,op,'bookings.read',failure);const memberRole=await role(db,user.id,op,failure);let before=null;
  if(cursor){before=await stmt(db,'SELECT id,at FROM standard_operational_events WHERE id=? AND operator_id=?',[cursor,op]).first();if(!before)throw failure('Página de historial no disponible',404);}
  const events=await rows(db,`SELECT * FROM standard_operational_events WHERE operator_id=?${memberRole==='driver'?' AND entity_id IN('+visibleService+')':''}${before?' AND (at<? OR (at=? AND id<?))':''} ORDER BY at DESC,id DESC LIMIT 101`,[op,...(memberRole==='driver'?[user.id,user.id,user.id]:[]),...(before?[before.at,before.at,before.id]:[])]);
  return{events:events.slice(0,100),nextCursor:events.length>100?events[99].id:null};
 }
 if(path==='/api/operations'&&request.method==='GET'){
  const op=url.searchParams.get('operatorId');await requireCapability(db,user.id,op,'bookings.read',failure);const memberRole=await role(db,user.id,op,failure),scope=memberRole==='driver'?' AND id IN('+visibleService+')':'';
  const paging=pageCursor(url.searchParams.get('cursor'),failure),dc=cursorClause(paging.dep,'d.depart_at','d.id'),bc=cursorClause(paging.booking,'b.created_at','b.id'),cc=cursorClause(paging.custom,'c.created_at','c.id');
  const visible=memberRole==='driver'?' AND v.id IN(SELECT vehicle_id FROM organization_vehicle_access WHERE user_id=?)':'';
  const departures=await rows(db,`SELECT d.*,r.origin,r.destination,t.id AS liveId,t.service_status AS serviceStatus FROM departures d JOIN vehicles v ON v.id=d.vehicle_id JOIN route_offers r ON r.id=d.offer_id LEFT JOIN standard_tracking t ON t.departure_id=d.id WHERE r.operator_id=?${memberRole==='driver'?' AND d.id IN(SELECT departure_id FROM organization_departure_access WHERE user_id=?)':''}${dc.sql} ORDER BY d.depart_at DESC,d.id DESC LIMIT 101`,[op,...(memberRole==='driver'?[user.id]:[]),...dc.args]);
  const bookings=await rows(db,`SELECT b.*,m.vehicle_id,COALESCE(seg.origin,r.origin) AS origin,COALESCE(seg.destination,r.destination) AS destination,v.model AS vehicle,c.passenger_phone AS contactPhone,c.passenger_email AS contactEmail,COALESCE(seg.pickup_point,c.pickup_point) AS pickupPoint,COALESCE(seg.dropoff_point,c.dropoff_point) AS dropoffPoint,t.id AS liveId,t.service_status AS serviceStatus,(SELECT driver_name FROM standard_private_drivers a WHERE a.kind='booking' AND a.service_id=b.id) AS assignedDriver FROM bookings b
   JOIN standard_booking_details m ON m.booking_id=b.id JOIN route_offers r ON r.id=b.offer_id JOIN vehicles v ON v.id=m.vehicle_id
   LEFT JOIN standard_booking_segments seg ON seg.booking_id=b.id LEFT JOIN standard_booking_contacts c ON c.booking_id=b.id LEFT JOIN standard_tracking t ON t.booking_id=b.id WHERE m.operator_id=?${memberRole==='driver'?" AND b.id IN(SELECT service_id FROM organization_service_access WHERE user_id=? AND kind='booking')":''}${bc.sql} ORDER BY b.created_at DESC,b.id DESC LIMIT 101`,[op,...(memberRole==='driver'?[user.id]:[]),...bc.args]);
  const passengers=await rows(db,'SELECT p.* FROM standard_passengers p JOIN standard_booking_details m ON m.booking_id=p.booking_id WHERE m.operator_id=? AND p.cancelled_at IS NULL',[op]);
  const custom=await rows(db,`SELECT c.*,r.origin,r.destination,t.id AS liveId,(SELECT driver_name FROM standard_private_drivers a WHERE a.kind='custom' AND a.service_id=c.id) AS assignedDriver FROM standard_custom_bookings c JOIN vehicles v ON v.id=c.vehicle_id JOIN private_requests r ON r.id=c.request_id LEFT JOIN standard_tracking t ON t.custom_booking_id=c.id WHERE c.operator_id=?${memberRole==='driver'?" AND c.id IN(SELECT service_id FROM organization_service_access WHERE user_id=? AND kind='custom')":''}${cc.sql} ORDER BY c.created_at DESC,c.id DESC LIMIT 101`,[op,...(memberRole==='driver'?[user.id]:[]),...cc.args]);
  const tracks=await rows(db,'SELECT id,state_json FROM standard_tracking WHERE operator_id=?',[op]);
  const allowed=memberRole==='driver'?new Set((await rows(db,visibleService,[user.id,user.id,user.id])).map(x=>x.id)):null;
  const cursor=nextPage({dep:departures.length>100?{time:departures[99].depart_at,id:departures[99].id}:false,booking:bookings.length>100?{time:bookings[99].created_at,id:bookings[99].id}:false,custom:custom.length>100?{time:custom[99].created_at,id:custom[99].id}:false});
  const ds=departures.slice(0,100).filter(d=>!allowed||allowed.has(d.id)),bs=bookings.slice(0,100).filter(b=>!allowed||allowed.has(b.id)),cs=custom.slice(0,100).filter(b=>!allowed||allowed.has(b.id));
  const executable=new Set((await rows(db,'SELECT departure_id FROM organization_departure_operation WHERE user_id=? AND operator_id=?',[user.id,op])).map(r=>r.departure_id)),privateVehicles=new Set((await rows(db,'SELECT vehicle_id FROM organization_vehicle_operation WHERE user_id=? AND operator_id=?',[user.id,op])).map(r=>r.vehicle_id));ds.forEach(d=>d.canOperate=executable.has(d.id));const privateServices=new Set((await rows(db,'SELECT kind,service_id FROM organization_private_operation WHERE user_id=? AND operator_id=?',[user.id,op])).map(r=>r.kind+':'+r.service_id));bs.forEach(b=>b.canOperate=b.departure_id?executable.has(b.departure_id):privateServices.has('booking:'+b.id));cs.forEach(c=>c.canOperate=privateServices.has('custom:'+c.id));
  return {nextCursor:cursor,departures:ds,bookings:bs.map(b=>({...b,passengers:passengers.filter(p=>p.booking_id===b.id)})),custom:cs,
   alerts:tracks.filter(t=>memberRole!=='driver').flatMap(t=>JSON.parse(t.state_json).alerts.filter(a=>a.status!=='closed').map(a=>({...a,tripId:t.id}))),
   history:await rows(db,'SELECT * FROM standard_operational_events WHERE operator_id=?'+(allowed?' AND entity_id IN(SELECT value FROM json_each(?))':'')+' ORDER BY at DESC LIMIT 100',allowed?[op,JSON.stringify([...allowed])]:[op]),notifications:'dentro de la app; sin WhatsApp automático',simulated:true};
 }
 const executionView=path==='/api/operations/execution'&&request.method==='GET';
 if(!executionView&&(path!=='/api/operations'||request.method!=='POST'))throw failure('Método no permitido',405);
 const raw=executionView?JSON.stringify(Object.fromEntries(url.searchParams)):await request.text();if(raw.length>8192)throw failure('Solicitud demasiado grande',413);
 let b;try{b=JSON.parse(raw);}catch{throw failure('JSON no válido');}if(!b||typeof b!=='object')throw failure('Solicitud no válida');
 await role(db,user.id,b.operatorId,failure);
 if(b.action==='board'){const id=String(b.code||'').split(':')[1],kind=String(b.code).includes('CUSTOM')?'custom':'booking';const row=kind==='custom'?await stmt(db,'SELECT vehicle_id FROM standard_custom_bookings WHERE id=? AND operator_id=?',[id,b.operatorId]).first():await stmt(db,'SELECT m.vehicle_id,b.departure_id FROM standard_booking_details m JOIN bookings b ON b.id=m.booking_id WHERE m.booking_id=? AND m.operator_id=?',[id,b.operatorId]).first();await operate(db,user.id,b.operatorId,row?.vehicle_id,failure,row?.departure_id,kind,id);return boardPassenger(env,{...core,actorUserId:user.id},b);}
 if(!validId(b.id)||!['departure','booking','custom'].includes(b.kind))throw failure('Servicio no válido');
 const column={departure:'departure_id',booking:'booking_id',custom:'custom_booking_id'}[b.kind];
 let target;
 if(b.kind==='departure')target=await stmt(db,'SELECT d.*,r.operator_id FROM departures d JOIN route_offers r ON r.id=d.offer_id WHERE d.id=?',[b.id]).first();
 if(b.kind==='booking')target=await stmt(db,'SELECT b.*,m.operator_id FROM bookings b JOIN standard_booking_details m ON m.booking_id=b.id WHERE b.id=?',[b.id]).first();
 if(b.kind==='custom')target=await stmt(db,'SELECT * FROM standard_custom_bookings WHERE id=?',[b.id]).first();
 if(!target||target.operator_id!==b.operatorId)throw failure('Servicio de otra operadora',403);
 const operationVehicle=target.vehicle_id||(b.kind==='booking'?(await stmt(db,'SELECT vehicle_id FROM standard_booking_details WHERE booking_id=?',[b.id]).first())?.vehicle_id:null);
 const actorRole=await operate(db,user.id,b.operatorId,operationVehicle,failure,b.kind==='departure'?b.id:target.departure_id,b.kind,b.kind==='departure'?null:b.id);
 const transactionGuard=()=>transactionService(db,user.id,b.operatorId,target.vehicle_id||operationVehicle,b.kind==='departure'?b.id:target.departure_id,b.kind,b.kind==='departure'?null:b.id);
 if(['start','finish'].includes(b.action)&&b.execution?.vehicleId!==undefined&&b.execution.vehicleId!==operationVehicle)throw failure('La unidad asignada cambió desde que abriste el formulario. Cierra y revisa el servicio.',409);
 if(b.action==='cancel'){
  if(actorRole==='driver')throw failure('La administración de la operadora gestiona las cancelaciones',403);
  if(b.kind==='booking')return core.cancelBooking(b.id);
  if(b.kind==='custom')return core.cancelCustom(target.request_id);
  if(target.status==='cancelled')return {status:'cancelled'};
  if(target.status!=='published')throw failure('Solo se cancela una salida no iniciada',409);
  const expected=b.expectedRevision===undefined?null:integer(b.expectedRevision,1,100000000,'Revisión');
  if(expected!==null&&target.revision!==expected)throw failure('La salida cambió. Actualiza sus datos antes de cancelar.',409);
  await requireCapability(db,user.id,b.operatorId,'trips.write',failure);
  try{await db.batch([transactionGuard(),transactionCapability(db,user.id,b.operatorId,'trips.write'),
   stmt(db,"UPDATE departures SET status='cancelled',revision=revision+1 WHERE id=? AND status='published' AND (? IS NULL OR revision=?)",[target.id,expected,expected]),
   stmt(db,"UPDATE bookings SET status='cancelled' WHERE departure_id=? AND status IN('payment_pending','confirmed') AND EXISTS(SELECT 1 FROM departures WHERE id=? AND status='cancelled')",[target.id,target.id]),
   stmt(db,"UPDATE seat_claims SET status='released' WHERE departure_id=? AND EXISTS(SELECT 1 FROM departures WHERE id=? AND status='cancelled')",[target.id,target.id]),
   stmt(db,"UPDATE payments SET status='refunded' WHERE booking_id IN(SELECT id FROM bookings WHERE departure_id=? AND status='cancelled') AND status='paid'",[target.id]),
   stmt(db,"INSERT OR IGNORE INTO payment_events(id,payment_id,provider_event_id,kind,payload_json) SELECT lower(hex(randomblob(16))),id,'cancel:'||booking_id,'simulated_refund','{}' FROM payments WHERE booking_id IN(SELECT id FROM bookings WHERE departure_id=?) AND status='refunded'",[target.id]),
   stmt(db,"UPDATE standard_vehicle_slots SET active=0 WHERE departure_id=? AND EXISTS(SELECT 1 FROM departures WHERE id=? AND status='cancelled')",[target.id,target.id]),
   stmt(db,"INSERT OR IGNORE INTO standard_operational_events(id,operator_id,entity_kind,entity_id,event) SELECT ?,?,'departure',?,'cancelled' WHERE EXISTS(SELECT 1 FROM departures WHERE id=? AND status='cancelled')",[target.id+':cancel',b.operatorId,target.id,target.id])]);}
  catch(error){if(String(error.message).includes('organization_permission_changed'))throw failure('Tu acceso cambió antes de cancelar. Actualiza tu sesión.',403);if(String(error.message).includes('already_boarded'))throw failure('Hay pasajeros embarcados; no se cancela la salida',409);throw error;}
  const updated=await stmt(db,'SELECT status FROM departures WHERE id=?',[target.id]).first();if(updated.status!=='cancelled')throw failure('La salida cambió en otra sesión',409);return {status:'cancelled',refund:'simulated'};
 }
 if(b.kind==='booking'&&target.departure_id)throw failure('Controla la salida compartida, no el boleto individual');
 const existing=await stmt(db,`SELECT * FROM standard_tracking WHERE ${column}=?`,[target.id]).first();
 if(executionView){
  const vehicle=await stmt(db,'SELECT v.id,v.model,v.plate,p.odometer_km FROM vehicles v LEFT JOIN premium_vehicle_profiles p ON p.vehicle_id=v.id WHERE v.id=? AND v.operator_id=?',[operationVehicle,b.operatorId]).first();
  return{vehicle,execution:existing?{initialKm:existing.initial_odometer_km,finalKm:existing.final_odometer_km,preparedAt:existing.prepared_at,startedAt:existing.started_at,finishedAt:existing.finished_at,initialNote:existing.initial_odometer_note,finalNote:existing.final_odometer_note,status:existing.service_status}:null};
 }
 if(b.action==='start'){
  boardingWindow(env,target.depart_at||target.service_at,failure);
  if(existing){if(existing.service_status==='completed')throw failure('Servicio finalizado',409);return {liveId:existing.id,status:'running'};}
  if(!['published','confirmed'].includes(target.status))throw failure('Servicio no habilitado para iniciar',409);
  const input=executionInput(b,'start',integer,failure);
  const id=crypto.randomUUID(),now=Date.now();
  const initial={id,routeId:ROUTE_ID,simulated:true,source:'simulator',status:'ready',anchorMeters:0,anchorAt:now,multiplier:1,revision:1,createdAt:now,updatedAt:now,expiresAt:null,alerts:[],events:[]};
  const mode=env.ALLOW_DEVELOPMENT_AUTH==='true'?'simulator':'operations';
  const state=mode==='simulator'?applyTripCommand(initial,{action:'start',requestId:crypto.randomUUID()},road,now):{id,status:'running',revision:1,source:'operations',alerts:[],events:[],createdAt:now,updatedAt:now};
  const operations=[transactionGuard()];
  if(b.kind==='departure')operations.push(stmt(db,"UPDATE departures SET status='running' WHERE id=? AND status='published'",[target.id]));
  if(b.kind==='custom')operations.push(stmt(db,"UPDATE standard_custom_bookings SET status='running' WHERE id=? AND status='confirmed'",[target.id]));
  operations.push(stmt(db,`INSERT INTO standard_tracking(id,operator_id,${column},state_json,revision,mode,execution_vehicle_id,started_by,started_at,prepared_at,initial_odometer_km,initial_odometer_note) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)`,[id,b.operatorId,target.id,JSON.stringify(state),state.revision,mode,operationVehicle,user.id,now,input.prepared?now:null,input.km,input.note]),
   stmt(db,"INSERT OR IGNORE INTO standard_operational_events(id,operator_id,entity_kind,entity_id,event) VALUES(?,?,?,?,?)",[target.id+':start',b.operatorId,b.kind,target.id,mode==='operations'?'service_started':'simulation_started']));
  if(input.km!==null)operations.push(odometerStatement(db,stmt,operationVehicle,input.km));
  try{await db.batch(operations);}catch(error){const mapped=executionError(error,failure);if(mapped!==error)throw mapped;const prior=await stmt(db,`SELECT id,service_status FROM standard_tracking WHERE ${column}=?`,[target.id]).first();if(prior){if(prior.service_status==='completed')throw failure('Servicio ya finalizado',409);return {liveId:prior.id,status:'running'};}if(String(error.message).includes('vehicle_already_running'))throw failure('Este vehículo tiene otro viaje en curso. Finalízalo antes de iniciar el siguiente.',409);if(String(error.message).includes('service_unavailable'))throw failure('Servicio actualizado en otra sesión',409);throw error;}
  return {liveId:id,status:'running',notice};
 }
 if(b.action==='finish'){
  if(!existing)throw failure('Inicia el servicio antes de finalizar',409);
  if(existing.service_status==='completed')return {status:'completed',liveId:existing.id};
  const input=executionInput(b,'finish',integer,failure);
  if(input.km!==null&&existing.initial_odometer_km!==null&&input.km<existing.initial_odometer_km)throw failure('El kilometraje final no puede ser menor al inicial',409);
  const finishId=crypto.randomUUID();
  const next=JSON.parse(existing.state_json);next.status='arrived';if(existing.mode!=='operations')next.anchorMeters=road.totalMeters;next.anchorAt=Date.now();next.updatedAt=next.anchorAt;next.revision++;
  const guard=`EXISTS(SELECT 1 FROM standard_tracking WHERE id=? AND service_status='completed' AND finish_command_id=?)`;
  const operations=[transactionGuard(),stmt(db,"UPDATE standard_tracking SET service_status='completed',state_json=?,revision=?,finished_by=?,finished_at=?,final_odometer_km=?,final_odometer_note=?,finish_command_id=? WHERE id=? AND revision=? AND service_status='running' RETURNING id",[JSON.stringify(next),next.revision,user.id,next.updatedAt,input.km,input.note,finishId,existing.id,existing.revision])];
  if(b.kind==='departure')operations.push(stmt(db,`UPDATE departures SET status='completed' WHERE id=? AND ${guard}`,[target.id,existing.id,finishId]));
  if(b.kind==='custom')operations.push(stmt(db,`UPDATE standard_custom_bookings SET status='completed' WHERE id=? AND ${guard}`,[target.id,existing.id,finishId]));
  operations.push(stmt(db,`UPDATE standard_vehicle_slots SET active=0 WHERE ${column}=? AND ${guard}`,[target.id,existing.id,finishId]),
   stmt(db,`INSERT OR IGNORE INTO standard_operational_events(id,operator_id,entity_kind,entity_id,event) SELECT ?,?,?,?,? WHERE ${guard}`,[target.id+':finish',b.operatorId,b.kind,target.id,existing.mode==='operations'?'service_completed':'simulation_completed',existing.id,finishId]));
  if(input.km!==null)operations.push(odometerStatement(db,stmt,existing.execution_vehicle_id||operationVehicle,input.km,guard,[existing.id,finishId]));
  let result;try{result=await db.batch(operations);}catch(error){throw executionError(error,failure);}if(result[1].results.length!==1)throw failure('Seguimiento cambió; reintenta finalizar',409);
  return {status:'completed',liveId:existing.id};
 }
 throw failure('Acción no válida');
}
