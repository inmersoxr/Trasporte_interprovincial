// Shared resolution for one schedule, a group, and rolling renewal.
export const scheduleWhen=at=>new Intl.DateTimeFormat('es-EC',{timeZone:'America/Guayaquil',dateStyle:'medium',timeStyle:'short',hour12:false}).format(new Date(at));
export const vehicleConflictMessage=(model,at)=>'El vehículo '+model+' tiene un viaje o mantenimiento que se cruza con la salida del '+scheduleWhen(at)+'. No se publicó ninguna salida.';
const reject=(message,status=403)=>Object.assign(new Error(message),{status});
export async function validateScheduleDrivers(db,operatorId,resources,excludeScheduleIds=[]){
  for(const resource of resources){
    const override=resource.driverId;
    if(override!==undefined&&override!==null&&(typeof override!=='string'||!/^[0-9a-f-]{36}$/i.test(override)))throw reject('Selecciona un conductor de tu empresa');
  }
  const vehicleIds=JSON.stringify([...new Set(resources.map(r=>r.vehicleId))]);
  const vehicles=(await db.prepare('SELECT id,model FROM vehicles WHERE operator_id=? AND id IN(SELECT value FROM json_each(?))').bind(operatorId,vehicleIds).all()).results;
  if(vehicles.length!==JSON.parse(vehicleIds).length)throw reject('Vehículo de otra empresa');
  const windows=(await db.prepare('SELECT vehicle_id,driver_id,priority,starts_at,ends_at FROM standard_vehicle_driver_windows WHERE vehicle_id IN(SELECT value FROM json_each(?)) ORDER BY priority DESC').bind(vehicleIds).all()).results;
  const resolved=resources.map(r=>r.departures.map(d=>({...d,vehicleId:r.vehicleId,driverId:r.driverId===undefined?windows.find(w=>w.vehicle_id===r.vehicleId&&w.starts_at<=d.startsAt&&w.ends_at>d.startsAt)?.driver_id||null:r.driverId})));
  const flat=resolved.flat();
  if(!flat.length)return resolved;
  const ids=JSON.stringify([...new Set(flat.map(d=>d.driverId).filter(Boolean))]);
  const profiles=(await db.prepare('SELECT id,full_name,status,license_expires_on FROM standard_drivers WHERE operator_id=? AND id IN(SELECT value FROM json_each(?))').bind(operatorId,ids).all()).results;
  const byId=new Map(profiles.map(p=>[p.id,p]));
  for(const d of flat){
    const p=byId.get(d.driverId);
    if(d.driverId&&(!p||p.status!=='active'||p.license_expires_on<new Date(d.startsAt-18000000).toISOString().slice(0,10)))throw reject('Selecciona un conductor con licencia vigente para cada salida'+(p?': '+p.full_name+' — '+vehicles.find(v=>v.id===d.vehicleId).model+', '+scheduleWhen(d.startsAt):''));
  }
  const first=Math.min(...flat.map(d=>d.startsAt)),last=Math.max(...flat.map(d=>d.endsAt));
  const occupied=(await db.prepare(`SELECT d.driver_id,s.starts_at,s.ends_at FROM standard_vehicle_slots s
    JOIN standard_departure_drivers d ON d.departure_id=s.departure_id
    WHERE d.driver_id IN(SELECT value FROM json_each(?)) AND s.active=1 AND s.starts_at<? AND s.ends_at>?
    AND NOT EXISTS(SELECT 1 FROM departures own WHERE own.id=s.departure_id AND own.schedule_id IN(SELECT value FROM json_each(?)))`)
    .bind(ids,last,first,JSON.stringify(excludeScheduleIds)).all()).results;
  const external=flat.find(d=>d.driverId&&occupied.some(s=>s.driver_id===d.driverId&&s.starts_at<d.endsAt&&s.ends_at>d.startsAt));if(external)throw reject('Cruce de conductor: '+byId.get(external.driverId).full_name+' en '+vehicles.find(v=>v.id===external.vehicleId).model+', '+scheduleWhen(external.startsAt)+'. Ya tiene otro viaje en ese horario. No se publicó ninguna salida.',409);
  const ordered=flat.filter(d=>d.driverId).sort((a,b)=>a.driverId.localeCompare(b.driverId)||a.startsAt-b.startsAt);
  const index=ordered.findIndex((d,i)=>i>0&&ordered[i-1].driverId===d.driverId&&d.startsAt<ordered[i-1].endsAt);if(index>0){const d=ordered[index],previous=ordered[index-1];throw reject('Cruce de conductor: '+byId.get(d.driverId).full_name+' entre '+vehicles.find(v=>v.id===previous.vehicleId).model+' y '+vehicles.find(v=>v.id===d.vehicleId).model+', '+scheduleWhen(d.startsAt)+'. No se publicó ninguna salida.',409);}
  return resolved.map(departures=>departures.map(d=>({departAt:d.departAt,driverId:d.driverId,driverName:byId.get(d.driverId)?.full_name||null})));
}
