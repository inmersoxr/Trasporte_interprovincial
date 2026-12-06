import { serviceOperations } from './standard-conecta-service-ops.mjs';
import { requireOrigin } from './identity.mjs';
const categories = {hotel:'room',restaurant:'table',agency:'tour',attraction:'entry'};
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const iso = value => typeof value==='string' && Number.isFinite(Date.parse(value)) && new Date(value).toISOString()===value;
const day = value => typeof value==='string' && datePattern.test(value) && iso(value+'T00:00:00.000Z');
const dayMs=86400000;

export async function inventory(request,env,c,path,central=false) {
  const {stmt,rows,identity,failure,command}=c;
  const db=env.DB, url=new URL(request.url);
  const run=(sql,args=[])=>stmt(db,sql,args);
  const get=(sql,args=[])=>run(sql,args).first();
  const list=(sql,args=[])=>rows(db,sql,args);
  const fail=(message,status)=>{throw failure(message,status);};
  const isGet=request.method==='GET';
  if(!central && isGet && path==='services'){
    const entity=url.searchParams.get('entity')||'';
    const items=await rows(db,`SELECT s.* FROM conecta_services s JOIN conecta_entities e ON e.id=s.entity_id
      WHERE e.id=? AND e.state='published' AND s.state='active' ORDER BY s.name LIMIT 100`,[entity]);
    const slots=await rows(db,`SELECT a.service_id,a.starts_at,a.capacity-a.reserved available
      FROM conecta_slots a JOIN conecta_services s ON s.id=a.service_id JOIN conecta_entities e ON e.id=s.entity_id
      WHERE e.id=? AND e.state='published' AND s.state='active' AND a.starts_at>=? ORDER BY a.starts_at LIMIT 500`,[entity,new Date().toISOString().slice(0,10)]);
    return {items,slots};
  }
  if(!central && isGet && path==='menu')return {items:await rows(db,`SELECT r.id,r.label,r.price_cents
    FROM conecta_resources r JOIN conecta_entities e ON e.id=r.entity_id
    WHERE e.id=? AND e.kind='restaurant' AND e.state='published' AND r.kind='menu_item' ORDER BY r.label LIMIT 200`,
    [url.searchParams.get('entity')||''])};
  const user=await identity(request,db);
  if(central && !await get("SELECT 1 FROM platform_admins WHERE user_id=? AND role='owner'",[user.id])) fail('Acceso de administración requerido',403);
  const owns=central ? "EXISTS(SELECT 1 FROM platform_admins WHERE user_id=? AND role='owner')"
    : "EXISTS(SELECT 1 FROM memberships WHERE operator_id=e.operator_id AND user_id=? AND role='owner')";
  const operates = `EXISTS(SELECT 1 FROM organization_capabilities access
    WHERE access.operator_id=e.operator_id AND access.user_id=?
    AND access.capability IN ('*','conecta.'||e.kind||'.operate'))`;
  if(central && isGet && path==='services'){
    const id=url.searchParams.get('entity')||'';
    const items=await rows(db,'SELECT * FROM conecta_services WHERE entity_id=? ORDER BY name LIMIT 100',[id]);
    const slots=await rows(db,`SELECT a.service_id,a.starts_at,a.capacity,a.reserved,a.capacity-a.reserved available
      FROM conecta_slots a JOIN conecta_services s ON s.id=a.service_id
      WHERE s.entity_id=? AND a.starts_at>=? ORDER BY a.starts_at,a.service_id LIMIT 500`,[id,new Date().toISOString().slice(0,10)]);
    return {items,slots};
  }
  if(central && !['service','slot','rooms','room','room-ready','resources'].includes(path)) fail('Operación no disponible',404);
  const bookingSQL=`SELECT b.*,s.name service,s.kind service_kind,e.id entity_id,e.name establishment,e.operator_id,e.kind entity_kind,
    (SELECT min(starts_at) FROM conecta_booking_slots WHERE booking_id=b.id) starts_at,
    (SELECT count(*) FROM conecta_booking_slots WHERE booking_id=b.id) slot_count,
    EXISTS(SELECT 1 FROM conecta_package_items i WHERE i.booking_id=b.id) is_package_component
    FROM conecta_bookings b JOIN conecta_services s ON s.id=b.service_id JOIN conecta_entities e ON e.id=s.entity_id`;
  if(isGet && path==='rooms'){
    return {items:await rows(db,`SELECT r.* FROM conecta_rooms r JOIN conecta_services s ON s.id=r.service_id
      JOIN conecta_entities e ON e.id=s.entity_id WHERE e.id=? AND ${central?owns:operates} ORDER BY r.label LIMIT 200`,
    [url.searchParams.get('entity')||'',user.id])};
  }
  if(isGet && path==='resources'){
    return {items:await rows(db,`SELECT r.* FROM conecta_resources r JOIN conecta_entities e ON e.id=r.entity_id
      WHERE e.id=? AND ${central?owns:operates} ORDER BY r.kind,r.label LIMIT 200`,[url.searchParams.get('entity')||'',user.id])};
  }
  if(isGet && ['orders','tour-departures'].includes(path))return serviceOperations(path,null,{get,rows:list,scope:operates,user,fail,entityId:url.searchParams.get('entity')||''});
  if(isGet&&path==='coupons')return {items:await list(`SELECT c.* FROM conecta_coupons c JOIN conecta_entities e ON e.id=c.entity_id
    WHERE e.id=? AND ${owns} ORDER BY c.ends_on DESC,c.code LIMIT 100`,[url.searchParams.get('entity')||'',user.id])};
  if(isGet && path==='itinerary') return {items:await rows(db,bookingSQL+" WHERE b.traveler_id=? AND b.channel='marketplace' ORDER BY b.created_at DESC LIMIT 100",[user.id])};
  if(isGet && path==='agenda'){
    const entity=url.searchParams.get('entity')||'';
    return {items:await rows(db,bookingSQL+' WHERE '+operates+" AND (?='' OR e.id=?) ORDER BY b.created_at DESC LIMIT 100",[user.id,entity,entity])};
  }
  // POST mutations share authorization, idempotence and transaction handling.
  if(request.method!=='POST') fail('Operación no disponible',405);
  if(env.ALLOW_DEVELOPMENT_AUTH!=='true') requireOrigin(request,failure);
  const raw=await request.text();
  if(raw.length>10000) fail('Solicitud demasiado grande',413);
  let b;
  try {b=JSON.parse(raw);}catch{fail('Solicitud no válida');}
  if(!b||typeof b!=='object'||Array.isArray(b)) fail('Solicitud no válida');
  const core=(sql,args)=>run('INSERT INTO conecta_assertions(id,ok) SELECT ?,('+sql+')',[crypto.randomUUID(),...args]);
  const entityOwner=id=>core('EXISTS(SELECT 1 FROM conecta_entities e WHERE e.id=? AND '+owns+')',[id,user.id]);
  const int=(value,min,max)=>{if(!Number.isSafeInteger(value)||value<min||value>max)fail('Cantidad o importe no válido');return value;};
  async function save(operations,id){
    try{return {id:await command(db,user,b,'conecta_'+path,operations,id)};}
    catch(error){
      if(/CHECK constraint failed|UNIQUE constraint failed/.test(error.message)) fail('La disponibilidad, los permisos o el estado cambiaron.',409);
      throw error;
    }
  }
  if(['order','order-status','tour-guide'].includes(path))return serviceOperations(path,b,{get,run,core,save,scope:operates,user,fail});
  if(path==='coupon'){
    const entity=await get(`SELECT e.id FROM conecta_entities e WHERE e.id=? AND e.kind IN('hotel','restaurant','agency','attraction') AND ${owns}`,[b.entityId||'',user.id]);
    if(!entity)fail('Sin acceso a la ficha',403);
    if(b.active===false)return save([entityOwner(entity.id),
      core('EXISTS(SELECT 1 FROM conecta_coupons WHERE entity_id=? AND id=?)',[entity.id,b.id||'']),
      run('UPDATE conecta_coupons SET active=0 WHERE entity_id=? AND id=?',[entity.id,b.id])],b.id);
    const code=typeof b.code==='string'?b.code.trim().toUpperCase():'';
    if(!/^[A-Z0-9-]{3,32}$/.test(code)||!day(b.end)||b.end<new Date(Date.now()-18000000).toISOString().slice(0,10))fail('Revisa el código y su fecha de vigencia');
    const id=crypto.randomUUID();
    return save([entityOwner(entity.id),run('INSERT INTO conecta_coupons(id,entity_id,code,percent,ends_on,use_limit) VALUES(?,?,?,?,?,?)',
      [id,entity.id,code,int(b.percent,1,90),b.end,int(b.limit,1,10000)])],id);
  }
  if(path==='resources'){
    const entity=await get('SELECT e.kind FROM conecta_entities e WHERE e.id=? AND '+owns,[b.entityId||'',user.id]);
    if(!entity)fail('Sin acceso a la ficha',403);
    const allowed={restaurant:['table','menu_item'],agency:['guide']};
    if(!allowed[entity.kind]?.includes(b.kind)||typeof b.label!=='string'||!b.label.trim()||b.label.trim().length>100)fail('Recurso no válido',400);
    const price=b.kind==='menu_item'?int(b.priceCents,0,10000000):null;
    const id=crypto.randomUUID();
    return save([entityOwner(b.entityId),core('NOT EXISTS(SELECT 1 FROM conecta_resources WHERE entity_id=? AND kind=? AND label=?)',[b.entityId,b.kind,b.label.trim()]),
      run('INSERT INTO conecta_resources(id,entity_id,kind,label,price_cents) VALUES(?,?,?,?,?)',[id,b.entityId,b.kind,b.label.trim(),price])],id);
  }
  if(path==='room' || path==='room-ready'){
    const room=path==='room-ready' ? await get('SELECT * FROM conecta_rooms WHERE id=?',[b.id||'']) : null;
    if(path==='room-ready'&&!room)fail('Habitación no disponible',404);
    const record=await get(`SELECT s.id,s.entity_id,${owns} managed,${operates} operable
      FROM conecta_services s JOIN conecta_entities e ON e.id=s.entity_id WHERE s.id=? AND s.kind='room'`,
      [user.id,user.id,room?.service_id||b.serviceId||'']);
    if(!record || !(record.managed || (room&&record.operable)))fail('Sin acceso a la habitación',403);
    if(path==='room'){
      if(typeof b.label!=='string'||!b.label.trim()||b.label.length>60)fail('Indica el número o nombre de la habitación');
      const id=crypto.randomUUID();
      return save([entityOwner(record.entity_id),run('INSERT INTO conecta_rooms(id,service_id,label) VALUES(?,?,?)',[id,record.id,b.label.trim()])],id);
    }
    return save([core(`EXISTS(SELECT 1 FROM conecta_entities e WHERE e.id=? AND ${record.managed?owns:operates})`,[record.entity_id,user.id]),
      core("EXISTS(SELECT 1 FROM conecta_rooms WHERE id=? AND state='cleaning')",[room.id]),
      run("UPDATE conecta_rooms SET state='ready' WHERE id=?",[room.id])],room.id);
  }
  if(path==='service'){
    const entity=await get('SELECT * FROM conecta_entities e WHERE id=? AND '+owns,[b.entityId||'',user.id]);
    if(!entity)fail('Sin acceso a la ficha',403);
    if(!categories[entity.kind]||typeof b.name!=='string'||!b.name.trim()||b.name.length>100) fail('Servicio no válido');
    const price=int(b.priceCents,0,10000000);
    const id=b.id||crypto.randomUUID();
    const ops=[entityOwner(entity.id)];
    if(b.id){
      if(!['active','inactive'].includes(b.state))fail('Estado no válido');
      ops.push(core('EXISTS(SELECT 1 FROM conecta_services WHERE id=? AND entity_id=?)',[id,entity.id]));
      ops.push(run('UPDATE conecta_services SET name=?,price_cents=?,state=? WHERE id=? AND entity_id=?',[b.name.trim(),price,b.state,id,entity.id]));
    }else ops.push(run('INSERT INTO conecta_services(id,entity_id,name,kind,price_cents) VALUES(?,?,?,?,?)',[id,entity.id,b.name.trim(),categories[entity.kind],price]));
    return save(ops,id);
  }
  if(['slot','booking','counter-booking','quote-service'].includes(path)){
    const counter=path==='counter-booking';
    if(path==='booking'||counter){
      const prior=await get('SELECT entity_id FROM standard_commands WHERE request_id=? AND user_id=?',[b.requestId||'',user.id]);
      if(prior)return save([],prior.entity_id);
    }
    const service=await get(`SELECT s.*,e.state entity_state,${owns} managed FROM conecta_services s
      JOIN conecta_entities e ON e.id=s.entity_id WHERE s.id=?`,[user.id,b.serviceId||'']);
    if(!service)fail('Servicio no disponible',404);
    if(counter && (service.kind==='room'||!await get('SELECT 1 FROM conecta_entities e WHERE e.id=? AND '+operates,[service.entity_id,user.id])))fail('Sin acceso a la venta de mostrador',403);
    if(path==='slot'&&!service.managed)fail('Sin acceso al inventario',403);
    let dates;
    if(service.kind==='room'){
      if(!day(b.start)||!day(b.end))fail('Selecciona fechas válidas');
      const start=Date.parse(b.start), span=(Date.parse(b.end)-start)/dayMs;
      if(!Number.isInteger(span)||span<1||span>30)fail('Selecciona entre 1 y 30 noches');
      dates=Array.from({length:span},(_,i)=>new Date(start+i*dayMs).toISOString().slice(0,10));
    }else{
      if(!iso(b.start))fail('Selecciona una hora válida');
      dates=[b.start];
    }
    if(path==='slot'){
      const capacity=int(b.capacity,1,500);
      return save([entityOwner(service.entity_id),...dates.map(start=>run(`INSERT INTO conecta_slots(service_id,starts_at,capacity)
        VALUES(?,?,?) ON CONFLICT(service_id,starts_at) DO UPDATE SET capacity=excluded.capacity`,[service.id,start,capacity]))],service.id);
    }
    const quantity=int(b.quantity,1,100);
    const participants=b.participants??[];
    if(!Array.isArray(participants)||participants.length>quantity||
      participants.some(name=>typeof name!=='string'||!name.trim()||name.trim().length>100)||
      (participants.length && !['tour','entry'].includes(service.kind))){
      fail('Revisa la lista de participantes');
    }
    const amount=quantity*dates.length*service.price_cents;
    const couponCode=typeof b.coupon==='string'?b.coupon.trim().toUpperCase():'';
    const couponScope=`SELECT 1 FROM conecta_coupons c WHERE c.id=? AND c.entity_id=? AND c.percent=? AND c.active=1
      AND c.ends_on>=date('now','-5 hours') AND c.uses<c.use_limit
      AND NOT EXISTS(SELECT 1 FROM conecta_coupon_redemptions r WHERE r.coupon_id=c.id AND r.traveler_id=?)`;
    const coupon=couponCode&&!counter?await get('SELECT * FROM conecta_coupons WHERE entity_id=? AND code=?',[service.entity_id,couponCode]):null;
    const couponArgs=coupon?[coupon.id,service.entity_id,coupon.percent,user.id]:null;
    if(couponCode&&(!coupon||!await get(couponScope,couponArgs)))fail('El cupón no está disponible',409);
    const total=coupon?Math.round(amount*(100-coupon.percent)/100):amount;
    if(dates[0]<(service.kind==='room'?new Date().toISOString().slice(0,10):new Date().toISOString()))fail('Elige una fecha vigente');
    if(path==='quote-service'){
      const remaining=await get(`SELECT count(*) AS n FROM conecta_slots
        WHERE service_id=? AND starts_at IN (SELECT value FROM json_each(?)) AND capacity-reserved>=?`,
        [service.id,JSON.stringify(dates),quantity]);
      if(service.entity_state!=='published'||service.state!=='active'||remaining.n!==dates.length)fail('La disponibilidad cambió',409);
      return {totalCents:total,discountCents:amount-total};
    }
    if(int(b.totalCents,0,30000000000)!==total)fail('El importe cambió. Consulta el nuevo total.',409);
    const id=crypto.randomUUID();
    const ops=[...(counter?[core('EXISTS(SELECT 1 FROM conecta_entities e WHERE e.id=? AND '+operates+')',[service.entity_id,user.id])]:[]),
      core(`EXISTS(SELECT 1 FROM conecta_services s JOIN conecta_entities e ON e.id=s.entity_id
      WHERE s.id=? AND s.state='active' AND e.state='published' AND s.price_cents*?*?=?)`,[service.id,quantity,dates.length,amount]),
      run('INSERT INTO conecta_bookings(id,service_id,traveler_id,quantity,total_cents,channel,participants) VALUES(?,?,?,?,?,?,?)',[id,service.id,user.id,quantity,total,counter?'counter':'marketplace',JSON.stringify(participants.map(name=>name.trim()))])];
    if(coupon)ops.push(core('EXISTS('+couponScope+')',couponArgs),
      run('INSERT INTO conecta_coupon_redemptions(booking_id,coupon_id,traveler_id,discount_cents) VALUES(?,?,?,?)',[id,coupon.id,user.id,amount-total]),
      run('UPDATE conecta_coupons SET uses=uses+1 WHERE id=?',[coupon.id]));
    for(const start of dates)ops.push(core('EXISTS(SELECT 1 FROM conecta_slots WHERE service_id=? AND starts_at=? AND capacity-reserved>=?)',[service.id,start,quantity]),
      run('INSERT INTO conecta_booking_slots(booking_id,service_id,starts_at) VALUES(?,?,?)',[id,service.id,start]));
    return save(ops,id);
  }
  if(path==='reschedule'){
    const id=typeof b.id==='string'?b.id:'';
    const prior=await get('SELECT entity_id FROM standard_commands WHERE request_id=? AND user_id=?',[b.requestId||'',user.id]);
    if(prior)return save([],prior.entity_id);
    const booking=await get(bookingSQL+" WHERE b.id=? AND b.traveler_id=? AND b.channel='marketplace'",[id,user.id]);
    if(!booking)fail('Reserva no disponible',404);
    if(booking.state!=='confirmed'||booking.is_package_component)fail('Esta reserva requiere gestionar su paquete o consultar a la empresa',409);
    const version=int(b.revision,1,1000000000), room=booking.service_kind==='room';
    const today=new Date(Date.now()-18000000).toISOString().slice(0,10),now=new Date().toISOString();
    const minimum=room?today:now;
    if(room?!day(b.start):!iso(b.start))fail('Selecciona una fecha válida');
    if(b.start<minimum||!booking.starts_at||booking.starts_at<minimum)fail('La reserva o la nueva fecha ya pasó',409);
    const dates=room?Array.from({length:booking.slot_count},(_,i)=>new Date(Date.parse(b.start)+i*dayMs).toISOString().slice(0,10)):[b.start];
    const selected=JSON.stringify(dates),serviceId=booking.service_id;
    return save([
      core(`EXISTS(SELECT 1 FROM conecta_bookings b JOIN conecta_services s ON s.id=b.service_id
        JOIN conecta_entities e ON e.id=s.entity_id WHERE b.id=? AND b.traveler_id=?
        AND b.state='confirmed' AND b.channel='marketplace' AND b.schedule_revision=?
        AND s.state='active' AND e.state='published'
        AND NOT EXISTS(SELECT 1 FROM conecta_package_items i WHERE i.booking_id=b.id))`,[id,user.id,version]),
      core(`(SELECT count(*) FROM conecta_slots a WHERE a.service_id=?
        AND a.starts_at IN(SELECT value FROM json_each(?)) AND (a.capacity-a.reserved>=?
          OR EXISTS(SELECT 1 FROM conecta_booking_slots old WHERE old.booking_id=? AND old.starts_at=a.starts_at)))=?`,
        [serviceId,selected,booking.quantity,id,dates.length]),
      run('DELETE FROM conecta_booking_slots WHERE booking_id=? AND starts_at NOT IN(SELECT value FROM json_each(?))',[id,selected]),
      run(`INSERT INTO conecta_booking_slots(booking_id,service_id,starts_at)
        SELECT ?,?,n.value FROM json_each(?) n WHERE NOT EXISTS(
          SELECT 1 FROM conecta_booking_slots old WHERE old.booking_id=? AND old.starts_at=n.value)`,[id,serviceId,selected,id]),
      run('UPDATE conecta_bookings SET schedule_revision=schedule_revision+1 WHERE id=?',[id])
    ],id);
  }
  if(path==='admit'){
    const pass=typeof b.pass==='string'&&/^RUTASEC-CONECTA:([a-f0-9-]{36})$/i.exec(b.pass.trim());
    if(!pass||typeof b.entityId!=='string')fail('Pase de Conecta no válido');
    b.id=pass[1];
    b.state='checked_in';
  }
  if(path==='transition'||path==='admit'){
    const booking=await get(bookingSQL+' WHERE b.id=?',[b.id||'']);
    if(!booking)fail('Reserva no disponible',404);
    const requiresPass=['tour','entry'].includes(booking.service_kind);
    if(path!=='admit'&&requiresPass&&b.state==='checked_in')fail('Valida el pase de la actividad para registrar la entrada',409);
    if(path==='admit'){
      const place=await get('SELECT entity_id FROM conecta_services WHERE id=?',[booking.service_id]);
      if(place.entity_id!==b.entityId||!requiresPass)fail('Pase no válido para esta actividad',403);
    }
    const transitions={cancelled:'confirmed',checked_in:'confirmed',completed:'checked_in'};
    const from=transitions[b.state];
    if(!from)fail('Estado no válido');
    const canOperate = "EXISTS(SELECT 1 FROM organization_capabilities WHERE operator_id=? AND user_id=? AND capability IN ('*',?))";
    const grant=[booking.operator_id,user.id,'conecta.'+booking.entity_kind+'.operate'];
    const managed=await get('SELECT '+canOperate+' AS allowed',grant);
    if(!managed.allowed && !(booking.channel==='marketplace'&&booking.traveler_id===user.id&&b.state==='cancelled'))fail('Sin acceso a esta reserva',403);
    const scope=managed.allowed ? core(canOperate,grant)
      : core('EXISTS(SELECT 1 FROM conecta_bookings WHERE id=? AND traveler_id=?)',[booking.id,user.id]);
    const ops=[scope,core('EXISTS(SELECT 1 FROM conecta_bookings WHERE id=? AND state=?)',[booking.id,from])];
    if(path==='admit')ops.push(core(`EXISTS(SELECT 1 FROM conecta_booking_slots
      WHERE booking_id=? AND abs(unixepoch(starts_at)-unixepoch('now'))<=7200)`,[booking.id]));
    if(booking.service_kind==='table' && b.state==='completed')ops.push(core("NOT EXISTS(SELECT 1 FROM conecta_orders WHERE booking_id=? AND state<>'closed')",[booking.id]));
    if(booking.service_kind==='room' && b.state==='checked_in'){
      ops.push(core("(SELECT count(*) FROM conecta_rooms WHERE service_id=? AND state='ready')>=?",[booking.service_id,booking.quantity]));
      ops.push(run(`INSERT INTO conecta_stays(booking_id,room_id) SELECT ?,id FROM conecta_rooms
        WHERE service_id=? AND state='ready' ORDER BY label,id LIMIT ?`,[booking.id,booking.service_id,booking.quantity]));
      ops.push(run("UPDATE conecta_rooms SET state='occupied' WHERE id IN (SELECT room_id FROM conecta_stays WHERE booking_id=?)",[booking.id]));
    }
    if(booking.service_kind==='room' && b.state==='completed'){
      ops.push(run("UPDATE conecta_rooms SET state='cleaning' WHERE id IN (SELECT room_id FROM conecta_stays WHERE booking_id=? AND released_at IS NULL)",[booking.id]));
      ops.push(run('UPDATE conecta_stays SET released_at=CURRENT_TIMESTAMP WHERE booking_id=? AND released_at IS NULL',[booking.id]));
    }
    ops.push(run('UPDATE conecta_bookings SET state=? WHERE id=?',[b.state,booking.id]));
    return save(ops,booking.id);
  }
  fail('Operación no disponible',404);
}
