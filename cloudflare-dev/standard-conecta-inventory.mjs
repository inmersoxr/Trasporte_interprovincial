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
  const user=await identity(request,db);
  if(central && !await get("SELECT 1 FROM platform_admins WHERE user_id=? AND role='owner'",[user.id])) fail('Acceso de administración requerido',403);
  const owns=central ? "EXISTS(SELECT 1 FROM platform_admins WHERE user_id=? AND role='owner')"
    : "EXISTS(SELECT 1 FROM memberships WHERE operator_id=e.operator_id AND user_id=? AND role='owner')";
  if(central && isGet && path==='services'){
    const id=url.searchParams.get('entity')||'';
    return {items:await rows(db,'SELECT * FROM conecta_services WHERE entity_id=? ORDER BY name LIMIT 100',[id]),slots:[]};
  }
  if(central && !['service','slot'].includes(path)) fail('Operación no disponible',404);
  const bookingSQL=`SELECT b.*,s.name service,e.name establishment,e.operator_id,
    (SELECT min(starts_at) FROM conecta_booking_slots WHERE booking_id=b.id) starts_at
    FROM conecta_bookings b JOIN conecta_services s ON s.id=b.service_id JOIN conecta_entities e ON e.id=s.entity_id`;
  if(isGet && path==='itinerary') return {items:await rows(db,bookingSQL+' WHERE b.traveler_id=? ORDER BY b.created_at DESC LIMIT 100',[user.id])};
  if(isGet && path==='agenda') return {items:await rows(db,bookingSQL+' WHERE '+owns+' ORDER BY b.created_at DESC LIMIT 100',[user.id])};
  if(request.method!=='POST') fail('Operación no disponible',405);
  if(env.ALLOW_DEVELOPMENT_AUTH!=='true') requireOrigin(request,failure);
  const raw=await request.text();
  if(raw.length>10000) fail('Solicitud demasiado grande',413);
  let b;
  try {b=JSON.parse(raw);}catch{fail('JSON no válido');}
  if(!b||typeof b!=='object'||Array.isArray(b)) fail('Solicitud no válida');
  const core=(sql,args)=>run('INSERT INTO conecta_assertions(id,ok) SELECT ?,('+sql+')',[crypto.randomUUID(),...args]);
  const entityOwner=id=>core('EXISTS(SELECT 1 FROM conecta_entities e WHERE e.id=? AND '+owns+')',[id,user.id]);
  const int=(value,min,max)=>{if(!Number.isSafeInteger(value)||value<min||value>max)fail('Cantidad o importe no válido');return value;};
  async function save(operations,id){
    try{return {id:await command(db,user,b,'conecta_'+path,operations,id)};}
    catch(error){
      if(/CHECK constraint failed/.test(error.message)) fail('La disponibilidad, los permisos o el estado cambiaron.',409);
      throw error;
    }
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
  if(path==='slot'||path==='booking'){
    const service=await get(`SELECT s.*,e.state entity_state,${owns} managed FROM conecta_services s
      JOIN conecta_entities e ON e.id=s.entity_id WHERE s.id=?`,[user.id,b.serviceId||'']);
    if(!service)fail('Servicio no disponible',404);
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
    const total=int(b.totalCents,0,30000000000);
    if(dates[0]<(service.kind==='room'?new Date().toISOString().slice(0,10):new Date().toISOString()))fail('Elige una fecha vigente');
    const id=crypto.randomUUID();
    const ops=[core(`EXISTS(SELECT 1 FROM conecta_services s JOIN conecta_entities e ON e.id=s.entity_id
      WHERE s.id=? AND s.state='active' AND e.state='published' AND s.price_cents*?*?=?)`,[service.id,quantity,dates.length,total]),
      run('INSERT INTO conecta_bookings(id,service_id,traveler_id,quantity,total_cents) VALUES(?,?,?,?,?)',[id,service.id,user.id,quantity,total])];
    for(const start of dates)ops.push(core('EXISTS(SELECT 1 FROM conecta_slots WHERE service_id=? AND starts_at=? AND capacity-reserved>=?)',[service.id,start,quantity]),
      run('INSERT INTO conecta_booking_slots(booking_id,service_id,starts_at) VALUES(?,?,?)',[id,service.id,start]));
    return save(ops,id);
  }
  if(path==='transition'){
    const booking=await get(bookingSQL+' WHERE b.id=?',[b.id||'']);
    if(!booking)fail('Reserva no disponible',404);
    const transitions={cancelled:'confirmed',checked_in:'confirmed',completed:'checked_in'};
    const from=transitions[b.state];
    if(!from)fail('Estado no válido');
    const managed=await get('SELECT 1 FROM memberships WHERE operator_id=? AND user_id=? AND role=?',[booking.operator_id,user.id,'owner']);
    if(!managed && !(booking.traveler_id===user.id&&b.state==='cancelled'))fail('Sin acceso a esta reserva',403);
    const scope=managed ? core("EXISTS(SELECT 1 FROM memberships WHERE operator_id=? AND user_id=? AND role='owner')",[booking.operator_id,user.id])
      : core('EXISTS(SELECT 1 FROM conecta_bookings WHERE id=? AND traveler_id=?)',[booking.id,user.id]);
    return save([scope,core('EXISTS(SELECT 1 FROM conecta_bookings WHERE id=? AND state=?)',[booking.id,from]),
      run('UPDATE conecta_bookings SET state=? WHERE id=?',[b.state,booking.id])],booking.id);
  }
  fail('Operación no disponible',404);
}
