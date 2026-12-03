const DAY = 86400000;
const encodeCursor=value=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(value))));
const decodeCursor=value=>JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(value),c=>c.charCodeAt(0))));
const invalid = message => Object.assign(new Error(message), {status:400});
export async function validateScheduleDriver(db,operatorId,vehicleId,override,departures,excludeScheduleId=null){
 const reject=(message,status=403)=>Object.assign(new Error(message),{status});
 if(override!==undefined&&override!==null&&(typeof override!=='string'||!/^[0-9a-f-]{36}$/i.test(override)))throw reject('Selecciona un conductor de tu empresa');
 const vehicle=await db.prepare('SELECT default_driver_id FROM vehicles WHERE id=? AND operator_id=?').bind(vehicleId,operatorId).first();if(!vehicle)throw reject('Vehículo de otra empresa');
 const windows=(await db.prepare('SELECT driver_id,priority,starts_at,ends_at FROM standard_vehicle_driver_windows WHERE vehicle_id=? ORDER BY priority DESC').bind(vehicleId).all()).results;
 const resolved=departures.map(d=>({...d,driverId:override===undefined?windows.find(w=>w.starts_at<=d.startsAt&&w.ends_at>d.startsAt)?.driver_id||null:override})),ids=JSON.stringify([...new Set(resolved.map(d=>d.driverId).filter(Boolean))]);
 const profiles=(await db.prepare('SELECT id,full_name,status,license_expires_on FROM standard_drivers WHERE operator_id=? AND id IN(SELECT value FROM json_each(?))').bind(operatorId,ids).all()).results,byId=new Map(profiles.map(p=>[p.id,p]));
 for(const d of resolved){const p=byId.get(d.driverId);if(d.driverId&&(!p||p.status!=='active'||p.license_expires_on<new Date(d.startsAt-18000000).toISOString().slice(0,10)))throw reject('Selecciona un conductor con licencia vigente para cada salida');}
 const last=departures.at(-1),occupied=(await db.prepare('SELECT d.driver_id,s.starts_at,s.ends_at FROM standard_vehicle_slots s JOIN standard_departure_drivers d ON d.departure_id=s.departure_id WHERE d.driver_id IN(SELECT value FROM json_each(?)) AND s.active=1 AND s.starts_at<? AND s.ends_at>? AND (? IS NULL OR NOT EXISTS(SELECT 1 FROM departures own WHERE own.id=s.departure_id AND own.schedule_id=?))').bind(ids,last.endsAt,departures[0].startsAt,excludeScheduleId,excludeScheduleId).all()).results;
 if(resolved.some(d=>d.driverId&&occupied.some(s=>s.driver_id===d.driverId&&s.starts_at<d.endsAt&&s.ends_at>d.startsAt)))throw reject('El conductor ya tiene otro viaje en uno de esos horarios',409);
 return resolved.map(d=>({departAt:d.departAt,driverId:d.driverId,driverName:byId.get(d.driverId)?.full_name||null}));

}
function calendarDate(value, label) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) throw invalid(label + ' no válida');
  const day = Date.parse(value + 'T00:00:00Z');
  if (!Number.isFinite(day) || new Date(day).toISOString().slice(0,10) !== value) throw invalid(label + ' no válida');
  return day;
}

export function planSchedule(body, now = Date.now(), options = {}) {
  const start = calendarDate(body.startDate, 'Fecha inicial'), end = calendarDate(body.endDate, 'Fecha final');
  const today = calendarDate(new Date(now - 5 * 3600000).toISOString().slice(0,10), 'Fecha actual');
  if (body.timezone && body.timezone !== 'America/Guayaquil') throw invalid('Usa la hora de Ecuador continental');
  if (start < today || end < start || end > today + 365 * DAY) throw invalid('El periodo debe ser futuro y estar dentro del próximo año');
  if (end - start >= 90 * DAY) throw invalid('El periodo admite como máximo 90 días');
  if (!Array.isArray(body.weekdays) || !body.weekdays.length || body.weekdays.length > 7 || body.weekdays.some(d=>!Number.isInteger(d)||d<0||d>6) || new Set(body.weekdays).size !== body.weekdays.length) throw invalid('Selecciona días de la semana distintos');
  if (!Array.isArray(body.times) || !body.times.length || body.times.length > 12 || body.times.some(t=>typeof t!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(t)) || new Set(body.times).size !== body.times.length) throw invalid('Indica horarios válidos y distintos');
  if (!Number.isSafeInteger(body.durationMinutes) || body.durationMinutes < 1 || body.durationMinutes > 2880) throw invalid('Duración no válida');
  const frequency=body.frequency||'weekly';if(!['daily','weekly','monthly'].includes(frequency))throw invalid('Frecuencia no válida');const monthlyDay=body.monthlyDay??Number(body.startDate.slice(8));if(frequency==='monthly'&&(!Number.isInteger(monthlyDay)||monthlyDay<1||monthlyDay>31))throw invalid('Día mensual no válido');
  const intervalCount=body.intervalCount??1;if(!Number.isInteger(intervalCount)||intervalCount<1||intervalCount>12)throw invalid('El intervalo debe ser un número entero entre1y12');
  const anchorDate=options.anchorDate||body.startDate,anchor=calendarDate(anchorDate,'Fecha de referencia');if(anchor>start)throw invalid('La fecha de referencia debe preceder al periodo');
  const anchorWeek=anchor-((new Date(anchor).getUTCDay()+6)%7)*DAY,anchorMonth=new Date(anchor).getUTCFullYear()*12+new Date(anchor).getUTCMonth();
  const weekdays = [...body.weekdays].sort(), times = [...body.times].sort(), departures = [];
  for (let day = start; day <= end; day += DAY) {
    if(frequency==='daily'&&((day-anchor)/DAY)%intervalCount!==0)continue;
    if(frequency==='weekly'&&Math.floor((day-anchorWeek)/(7*DAY))%intervalCount!==0)continue;
    if(frequency==='monthly'&&(new Date(day).getUTCFullYear()*12+new Date(day).getUTCMonth()-anchorMonth)%intervalCount!==0)continue;
    if(frequency==='monthly'&&new Date(day).getUTCDate()!==monthlyDay)continue;
    if(frequency==='weekly'&&!weekdays.includes(new Date(day).getUTCDay()))continue;
    const date = new Date(day).toISOString().slice(0,10);
    for (const time of times) {
      const at = Date.parse(date + 'T' + time + ':00-05:00');
      if (at <= now) continue;
      departures.push({departAt:new Date(at).toISOString(),startsAt:at,endsAt:at+body.durationMinutes*60000});
    }
  }
  if (!departures.length&&!options.allowEmpty) throw invalid('No hay salidas futuras en los días y horarios elegidos');
  if (departures.length > 90) throw invalid('Una programación admite hasta 90 salidas. Reduce el periodo o los horarios');
  if (departures.some((d,i)=>i>0&&d.startsAt<departures[i-1].endsAt)) throw invalid('Los horarios se cruzan para el mismo vehículo. Usa otro vehículo u otros horarios');
  return {frequency,intervalCount,anchorDate,monthlyDay:frequency==='monthly'?monthlyDay:null,timezone:'America/Guayaquil',startDate:body.startDate,endDate:body.endDate,weekdays,times,durationMinutes:body.durationMinutes,departures};
}

export async function handleRecurring(request, env, core) {
  const {identity,owner,stmt,rows,failure,command,hash} = core, db = env.DB;
  const user = await identity(request,db), url = new URL(request.url), path = url.pathname;
  const match = path.match(/^\/api\/recurring-schedules(?:\/(preview|[0-9a-f-]{36}))?$/i);
  if (!match) throw failure('Programación no encontrada',404);
  const item = match[1];
  const select = `SELECT s.*,r.origin,r.destination,r.price_cents AS priceCents,v.model AS vehicle,v.capacity,
    (SELECT COUNT(*) FROM departures WHERE schedule_id=s.id) AS departureCount,
    (SELECT COUNT(*) FROM departures WHERE schedule_id=s.id AND status='published' AND depart_at>?) AS upcomingCount,
    (SELECT COUNT(*) FROM departures d WHERE schedule_id=s.id AND d.status='published' AND d.depart_at>?
      AND EXISTS(SELECT 1 FROM bookings b WHERE b.departure_id=d.id AND b.status IN('payment_pending','confirmed'))) AS retainedCount
    FROM standard_recurring_schedules s JOIN route_offers r ON r.id=s.offer_id JOIN vehicles v ON v.id=s.vehicle_id`;
  const present = row => { const {weekdays_json,times_json,...rest}=row; return {...rest,weekdays:JSON.parse(weekdays_json),times:JSON.parse(times_json)}; };
  async function one(id) {
    const now = new Date().toISOString(), row = await stmt(db,select+' WHERE s.id=?',[now,now,id]).first();
    if (!row) throw failure('Programación no encontrada',404);
    await owner(db,user.id,row.operator_id);
    return {schedule:present(row)};
  }
  if (request.method === 'GET') {
    if (item && item !== 'preview') return one(item);
    if (item) throw failure('Método no permitido',405);
    const op = url.searchParams.get('operatorId'); await owner(db,user.id,op);
    const now = new Date().toISOString();
    const limit=Number(url.searchParams.get('limit')||100),q=(url.searchParams.get('q')||'').trim();if(!Number.isInteger(limit)||limit<1||limit>100||q.length>100)throw failure('Revisa la búsqueda de programaciones');
    let cursor=null;try{if(url.searchParams.get('cursor')){cursor=decodeCursor(url.searchParams.get('cursor'));if(!Array.isArray(cursor)||cursor.length!==4||cursor[0]!==op||cursor[3]!==q||typeof cursor[1]!=='string'||cursor[1].length>40||!Number.isFinite(Date.parse(cursor[1]))||!/^[0-9a-f-]{36}$/i.test(cursor[2]))throw Error();}}catch{throw failure('Actualiza la lista de programaciones');}
    const found=await rows(db,select+" WHERE s.operator_id=? AND (?='' OR instr(lower(r.origin||' '||r.destination||' '||v.model),lower(?))>0)"+(cursor?' AND (s.created_at<? OR (s.created_at=? AND s.id>?))':'')+' ORDER BY s.created_at DESC,s.id LIMIT ?',[now,now,op,q,q,...(cursor?[cursor[1],cursor[1],cursor[2]]:[]),limit+1]),page=found.slice(0,limit),last=page.at(-1);
    return {schedules:page.map(present),nextCursor:found.length>limit?encodeCursor([op,last.created_at,last.id,q]):null};
  }
  if (request.method !== 'POST') throw failure('Método no permitido',405);
  const raw = await request.text(); if (raw.length > 8192) throw failure('Solicitud demasiado grande',413);
  let body; try { body=JSON.parse(raw); } catch { throw failure('Solicitud no válida'); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw failure('Solicitud no válida');
  await owner(db,user.id,body.operatorId);
  if (item !== 'preview' && (typeof body.requestId !== 'string' || !/^[0-9a-f-]{36}$/i.test(body.requestId))) throw failure('requestId requerido');

  if (item && item !== 'preview') {
    const current = await one(item);
    if (current.schedule.operator_id !== body.operatorId) throw failure('Programación de otra operadora',403);
    if (body.action !== 'stop') throw failure('Acción no válida');
    const now = new Date().toISOString();
    await command(db,user,body,'recurring_stop',[
      stmt(db,"UPDATE standard_recurring_schedules SET status='stopped' WHERE id=?",[item]),
      stmt(db,`INSERT OR IGNORE INTO standard_operational_events(id,operator_id,entity_kind,entity_id,event)
        SELECT d.id||':recurring-stop',?,'departure',d.id,'recurring_cancelled_without_bookings' FROM departures d
        WHERE d.schedule_id=? AND d.status='published' AND d.depart_at>?
        AND NOT EXISTS(SELECT 1 FROM bookings WHERE departure_id=d.id AND status IN('payment_pending','confirmed'))
        AND NOT EXISTS(SELECT 1 FROM seat_claims WHERE departure_id=d.id AND status IN('held','confirmed'))`,[body.operatorId,item,now]),
      stmt(db,`UPDATE departures SET status='cancelled' WHERE schedule_id=? AND status='published' AND depart_at>?
        AND NOT EXISTS(SELECT 1 FROM bookings WHERE departure_id=departures.id AND status IN('payment_pending','confirmed'))
        AND NOT EXISTS(SELECT 1 FROM seat_claims WHERE departure_id=departures.id AND status IN('held','confirmed'))`,[item,now]),
      stmt(db,"UPDATE standard_vehicle_slots SET active=0 WHERE departure_id IN(SELECT id FROM departures WHERE schedule_id=? AND status='cancelled')",[item])
    ],item);
    return {...await one(item),notice:'Programación detenida. Las salidas futuras sin reservas se retiraron; las que tienen reservas se conservan y se gestionan individualmente.'};
  }

  if (!item) {
    const previous = await stmt(db,'SELECT * FROM standard_commands WHERE user_id=? AND request_id=?',[user.id,body.requestId??null]).first();
    if (previous) {
      if (previous.kind !== 'recurring_schedule' || previous.fingerprint !== await hash(JSON.stringify(body))) throw failure('Reintento con contenido distinto',409);
      return one(previous.entity_id);
    }
  }
  const offer = await stmt(db,`SELECT r.*,rv.vehicle_id,v.model,v.capacity FROM route_offers r
    JOIN standard_route_vehicles rv ON rv.offer_id=r.id JOIN vehicles v ON v.id=rv.vehicle_id JOIN operators o ON o.id=r.operator_id
    WHERE r.id=? AND r.operator_id=? AND r.service_type='shared' AND r.active=1 AND v.status='active' AND o.status='approved'`,[typeof body.offerId==='string'?body.offerId:'',body.operatorId]).first();
  if (!offer) throw failure('Selecciona una ruta compartida activa de tu operadora',403);
  const plan = planSchedule(body), first = plan.departures[0], last = plan.departures.at(-1);
  await validateScheduleDriver(db,body.operatorId,offer.vehicle_id,body.driverId,plan.departures);
  const occupied = await rows(db,'SELECT starts_at,ends_at FROM standard_vehicle_slots WHERE vehicle_id=? AND active=1 AND starts_at<? AND ends_at>?',[offer.vehicle_id,last.endsAt,first.startsAt]);
  if (plan.departures.some(d=>occupied.some(s=>s.starts_at<d.endsAt&&s.ends_at>d.startsAt))) throw failure('El vehículo ya tiene un viaje o mantenimiento en uno de esos horarios. No se publicó ninguna salida',409);
  if (item === 'preview') return {preview:{...plan,count:plan.departures.length,origin:offer.origin,destination:offer.destination,vehicle:offer.model,capacity:offer.capacity,priceCents:offer.price_cents}};

  const id = crypto.randomUUID();
  const operations = [stmt(db,`INSERT INTO standard_recurring_schedules(id,operator_id,offer_id,vehicle_id,timezone,start_date,end_date,weekdays_json,times_json,duration_minutes,auto_renew,frequency,monthly_day,driver_override_id,suppress_default_driver,interval_count,anchor_date)
    VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,[id,body.operatorId,offer.id,offer.vehicle_id,plan.timezone,plan.startDate,plan.endDate,JSON.stringify(plan.weekdays),JSON.stringify(plan.times),plan.durationMinutes,body.autoRenew===true?1:0,plan.frequency,plan.monthlyDay,body.driverId||null,body.driverId===null?1:0,plan.intervalCount,plan.anchorDate])];
  // Bounded chunks stay below D1's parameter limit and use a single atomic batch.
  for (let offset=0; offset<plan.departures.length; offset+=12) {
    const chunk = plan.departures.slice(offset,offset+12).map(d=>({...d,id:crypto.randomUUID(),slotId:crypto.randomUUID()}));
    operations.push(stmt(db,'INSERT INTO departures(id,offer_id,vehicle_id,depart_at,schedule_id,driver_override_id,suppress_default_driver) VALUES '+chunk.map(()=>'(?,?,?,?,?,?,?)').join(','),chunk.flatMap(d=>[d.id,offer.id,offer.vehicle_id,d.departAt,id,body.driverId||null,body.driverId===null?1:0])));
    operations.push(stmt(db,'INSERT INTO standard_vehicle_slots(id,vehicle_id,starts_at,ends_at,departure_id) VALUES '+chunk.map(()=>'(?,?,?,?,?)').join(','),chunk.flatMap(d=>[d.slotId,offer.vehicle_id,d.startsAt,d.endsAt,d.id])));
  }
  try { return one(await command(db,user,body,'recurring_schedule',operations,id)); }
  catch (error) {
    if (/schedule_unavailable|idx_standard_recurring_occurrence|recurrence_interval_invalid/.test(error.message)) throw failure('La programación cambió; actualiza y vuelve a intentarlo',409);
    throw error;
  }
}

// Rolling schedules are opt-in. Keep seven future days, never remove reservations.
export async function renewSchedules(env,now=Date.now()){
 const db=env.DB,today=new Date(now-5*3600000).toISOString().slice(0,10),end=new Date(now-5*3600000+7*86400000).toISOString().slice(0,10);
 const schedules=(await db.prepare("SELECT * FROM standard_recurring_schedules WHERE auto_renew=1 AND status='active' AND end_date<? ORDER BY renewal_attempted_at,end_date,id LIMIT 1").bind(end).all()).results;let renewed=0,failed=0;
 for(const s of schedules){try{
  const tomorrow=new Date(now-5*3600000+86400000).toISOString().slice(0,10),plan=planSchedule({frequency:s.frequency,monthlyDay:s.monthly_day??Number(s.start_date.slice(8)),startDate:s.start_date>tomorrow?s.start_date:tomorrow,endDate:end,weekdays:JSON.parse(s.weekdays_json),times:JSON.parse(s.times_json),durationMinutes:s.duration_minutes,intervalCount:s.interval_count||1},now,{anchorDate:s.anchor_date||s.start_date,allowEmpty:true}),ops=[db.prepare("UPDATE standard_recurring_schedules SET end_date=MAX(end_date,?),renewal_error='',renewal_attempted_at=MAX(renewal_attempted_at,?) WHERE id=? AND status='active' AND auto_renew=1").bind(end,now,s.id)];
  if(plan.departures.length)await validateScheduleDriver(db,s.operator_id,s.vehicle_id,s.suppress_default_driver?null:s.driver_override_id||undefined,plan.departures,s.id);
  else if(!await db.prepare("SELECT 1 FROM operators o JOIN vehicles v ON v.operator_id=o.id JOIN route_offers r ON r.operator_id=o.id WHERE o.id=? AND v.id=? AND r.id=? AND o.status='approved' AND v.status='active' AND r.active=1").bind(s.operator_id,s.vehicle_id,s.offer_id).first())throw invalid('La ruta o la unidad no está disponible');
  for(let offset=0;offset<plan.departures.length;offset+=12){
   const chunk=plan.departures.slice(offset,offset+12).map(d=>({...d,id:crypto.randomUUID(),slotId:crypto.randomUUID()}));
   ops.push(db.prepare('INSERT OR IGNORE INTO departures(id,offer_id,vehicle_id,depart_at,schedule_id,driver_override_id,suppress_default_driver) VALUES '+chunk.map(()=>'(?,?,?,?,?,?,?)').join(',')).bind(...chunk.flatMap(d=>[d.id,s.offer_id,s.vehicle_id,d.departAt,s.id,s.driver_override_id||null,s.suppress_default_driver])));
   const slots=JSON.stringify(chunk.map(d=>({id:d.slotId,vehicleId:s.vehicle_id,startsAt:d.startsAt,endsAt:d.endsAt,departureId:d.id})));
   ops.push(db.prepare("INSERT INTO standard_vehicle_slots(id,vehicle_id,starts_at,ends_at,departure_id) SELECT json_extract(x.value,'$.id'),json_extract(x.value,'$.vehicleId'),json_extract(x.value,'$.startsAt'),json_extract(x.value,'$.endsAt'),json_extract(x.value,'$.departureId') FROM json_each(?) x JOIN departures d ON d.id=json_extract(x.value,'$.departureId')").bind(slots));

  }

  const saved=await db.batch(ops);if(saved[0].meta.changes)renewed++;
 }catch{failed++;await db.prepare("UPDATE standard_recurring_schedules SET renewal_error='No se pudo renovar. Revisa la habilitación y los cruces del calendario.',renewal_attempted_at=MAX(renewal_attempted_at,?) WHERE id=? AND status='active'").bind(now,s.id).run();}}
 return{renewed,failed};
}
