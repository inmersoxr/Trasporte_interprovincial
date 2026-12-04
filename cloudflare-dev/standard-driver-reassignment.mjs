import {automaticDriver} from './standard-driver-resolution.mjs';
export async function prepareDriverChange(db,user,departure,vehicle,body,at,duration,reason,c){
 const {stmt,failure}=c,current=await stmt(db,'SELECT * FROM standard_departure_drivers WHERE departure_id=?',[departure.id]).first();
 if(body.useVehicleDriver!=null&&typeof body.useVehicleDriver!=='boolean')throw failure('Selecciona cómo asignar el conductor');
 if(body.driverId!==undefined&&body.driverId!==null&&(typeof body.driverId!=='string'||!/^[0-9a-f-]{36}$/i.test(body.driverId)))throw failure('Selecciona un conductor de tu empresa');
 if(body.useVehicleDriver&&body.driverId!==undefined)throw failure('Elige asignación habitual o conductor específico');
 const automatic=body.useVehicleDriver===true,explicit=body.driverId!==undefined,id=automatic?(await automaticDriver(db,vehicle.id,at))?.driver_id||null:explicit?body.driverId:current?.driver_id||null;
 let name=current?.driver_name||null;
 if(id){const profile=await stmt(db,"SELECT full_name FROM standard_drivers WHERE id=? AND operator_id=? AND status='active' AND license_expires_on>=?",[id,departure.operator_id,new Date(at-18000000).toISOString().slice(0,10)]).first();if(!profile)throw failure('Selecciona un conductor de esta empresa con licencia vigente para la salida',403);if(automatic||explicit)name=profile.full_name;
  if(await stmt(db,'SELECT 1 FROM standard_departure_drivers dr JOIN standard_vehicle_slots s ON s.departure_id=dr.departure_id WHERE dr.driver_id=? AND dr.departure_id<>? AND s.active=1 AND s.starts_at<? AND s.ends_at>?',[id,departure.id,at+duration*60000,at]).first())throw failure('El conductor tiene otro viaje en ese horario. No se guardó ningún cambio.',409);
 }else name=null;
 const override=automatic?null:explicit?id:departure.driver_override_id,suppress=automatic?0:explicit?(id?0:1):departure.suppress_default_driver,guard='EXISTS(SELECT 1 FROM departures WHERE id=? AND last_change=?)',args=[departure.id,body.requestId],operations=[];
 if(id!==(current?.driver_id||null)||name!==(current?.driver_name||null)){
  operations.push(stmt(db,`INSERT INTO standard_departure_driver_history(id,operator_id,departure_id,old_driver_id,old_driver_name,old_assigned_by,old_assigned_at,new_driver_id,new_driver_name,actor_id,reason,changed_at) SELECT ?,?,?,?,?,?,?,?,?,?,?,? WHERE ${guard}`,[crypto.randomUUID(),departure.operator_id,departure.id,current?.driver_id||null,current?.driver_name||null,current?.assigned_by||null,current?.assigned_at||null,id,name,user.id,reason,Date.now(),...args]));
  if(id)operations.push(stmt(db,`INSERT INTO standard_departure_drivers(departure_id,operator_id,driver_id,driver_name,assigned_by) SELECT ?,?,?,?,? WHERE ${guard} ON CONFLICT(departure_id) DO UPDATE SET driver_id=excluded.driver_id,driver_name=excluded.driver_name,assigned_by=excluded.assigned_by,assigned_at=CURRENT_TIMESTAMP`,[departure.id,departure.operator_id,id,name,user.id,...args]));
  else if(current)operations.push(stmt(db,'DELETE FROM standard_departure_drivers WHERE departure_id=? AND '+guard,[departure.id,...args]));
 }
 return{override,suppress,operations,driverName:name,driverNameBefore:current?.driver_name||null};
}
