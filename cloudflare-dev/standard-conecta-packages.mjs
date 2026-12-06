import {adConversion} from './standard-conecta-promotions.mjs';
import {packageMove} from './standard-conecta-package-move.mjs';
import {requireOrigin} from './identity.mjs';
import {sharedBookingBatch,transportCancellationBatch} from './standard-reservations.mjs';

const agencyAccess="EXISTS(SELECT 1 FROM memberships m WHERE m.operator_id=e.operator_id AND m.user_id=? AND m.role='owner')";
const midnight=/^\d{4}-\d{2}-\d{2}$/;
const instant=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;
const dayMs=86400000;
const publicColumns='p.id,p.name,p.revision,p.price_cents,p.capacity-p.reserved available,p.components,p.agency_id AS agencyId,e.name agency,e.operated_by_conecta';

export async function packages(request,env,c,path){
  const {identity,stmt,rows,command,failure,integer,text}=c;
  const db=env.DB,url=new URL(request.url),run=(sql,args=[])=>stmt(db,sql,args),get=(sql,args=[])=>run(sql,args).first();
  if(request.method==='GET'&&path==='packages'){
    const items=await rows(db,`SELECT ${publicColumns} FROM conecta_packages p JOIN conecta_entities e ON e.id=p.agency_id
      WHERE p.state='published' AND e.state='published' AND (?='' OR e.id=?) AND (?='' OR p.id=?) ORDER BY p.name,p.id LIMIT 100`,
      [url.searchParams.get('agency')||'',url.searchParams.get('agency')||'',url.searchParams.get('package')||'',url.searchParams.get('package')||'']);
    return {items};
  }
  if(request.method==='GET'&&path==='package-services'){
    const items=await rows(db,`SELECT s.id serviceId,s.name,e.name provider,s.kind,s.price_cents priceCents,a.starts_at start,a.capacity-a.reserved available
      FROM conecta_slots a JOIN conecta_services s ON s.id=a.service_id JOIN conecta_entities e ON e.id=s.entity_id
      WHERE s.state='active' AND e.state='published' AND a.reserved<a.capacity AND a.starts_at>=?
      ORDER BY a.starts_at,s.id LIMIT 700`,[new Date().toISOString().slice(0,10)]);
    return {items};
  }
  const user=await identity(request,db);
  if(request.method==='GET'&&path==='my-packages'){
    const agency=url.searchParams.get('agency')||null;
    const items=await rows(db,`SELECT p.* FROM conecta_packages p LEFT JOIN conecta_entities e ON e.id=p.agency_id
      WHERE (p.agency_id IS NULL AND ? IS NULL AND p.owner_id=?) OR (p.agency_id=? AND ${agencyAccess})
      ORDER BY p.name,p.id LIMIT 100`,[agency,user.id,agency,user.id]);
    const sales=agency?[]:await rows(db,`SELECT s.*,p.agency_id,(SELECT json_group_array(json_object('bookingId',i.booking_id,'ticketId',i.ticket_id,'state',COALESCE(b.state,t.status)))
      FROM conecta_package_items i LEFT JOIN conecta_bookings b ON b.id=i.booking_id
      LEFT JOIN bookings t ON t.id=i.ticket_id WHERE i.sale_id=s.id) items FROM conecta_package_sales s
      JOIN conecta_packages p ON p.id=s.package_id WHERE s.traveler_id=? ORDER BY s.created_at DESC,s.id LIMIT 100`,[user.id]);
    return {items,sales};
  }
  if(request.method!=='POST')throw failure('Operación no disponible',405);
  if(env.ALLOW_DEVELOPMENT_AUTH!=='true')requireOrigin(request,failure);
  const raw=await request.text();
  if(raw.length>16000)throw failure('Solicitud demasiado grande',413);
  let b;
  try{b=JSON.parse(raw);}catch{throw failure('Solicitud no válida');}
  if(!b||typeof b!=='object'||Array.isArray(b))throw failure('Solicitud no válida');
  if(typeof b.requestId!=='string'||!/^[a-f0-9-]{36}$/i.test(b.requestId))throw failure('requestId requerido');
  const kind='conecta_'+path;
  const prior=await get('SELECT entity_id FROM standard_commands WHERE user_id=? AND request_id=?',[user.id,b.requestId]);
  if(prior)return {id:await command(db,user,b,kind,[],prior.entity_id)};
  const guard=(sql,args)=>run('INSERT INTO conecta_assertions(id,ok) SELECT ?,('+sql+')',[crypto.randomUUID(),...args]);
  async function commit(id,ops){
    try{return {id:await command(db,user,b,kind,ops,id)};}
    catch(e){if(/CHECK constraint failed|seat_unavailable|already_boarded|UNIQUE constraint failed/.test(e.message))throw failure('Cambió la disponibilidad, el precio o la revisión. Actualiza el paquete.',409);throw e;}
  }
  if(path==='save-package'){
    if(!Array.isArray(b.components)||b.components.length<1||b.components.length>24)throw failure('Elige entre uno y veinticuatro componentes');
    const components=b.components.map(line=>{
      if(!line||typeof line!=='object')throw failure('Componente no válido');
      if(line.departureId){
        if(typeof line.departureId!=='string')throw failure('Salida no válida');
        return {departureId:line.departureId,quotedPriceCents:integer(line.quotedPriceCents,0,10000000,'Tarifa')};
      }
      if(typeof line.serviceId!=='string'||typeof line.start!=='string'||(!midnight.test(line.start)&&!instant.test(line.start)))throw failure('Fecha o servicio no válido');
      if(line.end!=null&&(typeof line.end!=='string'||!midnight.test(line.end)))throw failure('Salida de alojamiento no válida');
      return {serviceId:line.serviceId,start:line.start,end:line.end??null,units:integer(line.units??1,1,20,'Cantidad')};
    });
    const name=text(b.name,'Nombre del paquete',120),agency=b.agencyId||null;
    if(agency&&typeof agency!=='string')throw failure('Agencia no válida');
    const state=agency&&b.state==='published'?'published':'draft';
    const price=agency?integer(b.priceCents,0,10000000,'Precio'):0;
    const capacity=agency?integer(b.capacity,1,500,'Cupos'):1;
    const terms=agency?components.map((_,index)=>{
      const term=Array.isArray(b.terms)?b.terms[index]:null;
      return {costCents:integer(term?.costCents??0,0,10000000,'Coste por viajero'),
        agreement:term?.agreement?text(term.agreement,'Referencia del convenio',300):''};
    }):[];
    const ops=[];
    if(agency){
      const authorization="SELECT 1 FROM conecta_entities e WHERE e.id=? AND e.kind='agency' AND e.state='published' AND "+agencyAccess;
      if(!await get(authorization,[agency,user.id]))throw failure('Sin acceso a la agencia',403);
      ops.push(guard('EXISTS('+authorization+')',[agency,user.id]));
    }
    if(state==='published'){
      for(const line of components){
        if(line.departureId){
          ops.push(guard("EXISTS(SELECT 1 FROM departures WHERE id=? AND status='published' AND unixepoch(depart_at)>unixepoch('now'))",[line.departureId]));
        }else{
          ops.push(guard(`EXISTS(SELECT 1 FROM conecta_slots a JOIN conecta_services s ON s.id=a.service_id
            JOIN conecta_entities e ON e.id=s.entity_id WHERE a.service_id=? AND a.starts_at=? AND s.state='active' AND e.state='published')`,[line.serviceId,line.start]));
        }
      }
    }
    const id=b.id||crypto.randomUUID();
    if(b.id){
      const scope='id=? AND revision=? AND agency_id IS ? AND (? IS NOT NULL OR owner_id=?)';
      const args=[id,integer(b.revision,1,100000000,'Revisión'),agency,agency,user.id];
      ops.push(guard('EXISTS(SELECT 1 FROM conecta_packages WHERE '+scope+')',args));
      ops.push(run('UPDATE conecta_packages SET name=?,state=?,price_cents=?,capacity=?,components=?,terms=?,revision=revision+1 WHERE '+scope,
        [name,state,price,capacity,JSON.stringify(components),JSON.stringify(terms),...args]));
    }else ops.push(run('INSERT INTO conecta_packages(id,owner_id,agency_id,name,state,price_cents,capacity,components,terms) VALUES(?,?,?,?,?,?,?,?,?)',
      [id,user.id,agency,name,state,price,capacity,JSON.stringify(components),JSON.stringify(terms)]));
    return commit(id,ops);
  }
  if(path==='reschedule-package')return packageMove(env,c,user,b,{run,get,guard,commit});
  if(path==='cancel-package'){
    const saleId=text(b.id,'Reserva',80);
    const sale=await get('SELECT * FROM conecta_package_sales WHERE id=? AND traveler_id=?',[saleId,user.id]);
    if(!sale)throw failure('Reserva de paquete no encontrada',404);
    if(sale.state==='cancelled')return {id:sale.id};
    const associated=await rows(db,`SELECT i.booking_id,i.ticket_id,d.operator_id FROM conecta_package_items i
      LEFT JOIN standard_booking_details d ON d.booking_id=i.ticket_id WHERE i.sale_id=?`,[saleId]);
    const ops=[guard("EXISTS(SELECT 1 FROM conecta_package_sales WHERE id=? AND traveler_id=? AND state='confirmed' AND revision=?)",[sale.id,user.id,sale.revision])];
    for(const item of associated){
      if(item.booking_id){
        ops.push(guard("EXISTS(SELECT 1 FROM conecta_bookings WHERE id=? AND traveler_id=? AND state IN('confirmed','cancelled'))",[item.booking_id,user.id]));
        ops.push(run("UPDATE conecta_bookings SET state='cancelled' WHERE id=? AND state='confirmed'",[item.booking_id]));
      }else{
        ops.push(...transportCancellationBatch(db,user.id,item.ticket_id,item.operator_id,c));
        ops.push(guard("EXISTS(SELECT 1 FROM bookings WHERE id=? AND customer_id=? AND status='cancelled')",[item.ticket_id,user.id]));
      }
    }
    ops.push(run('UPDATE conecta_packages SET reserved=reserved-? WHERE id=? AND agency_id IS NOT NULL',[sale.quantity,sale.package_id]),
      run("UPDATE conecta_package_sales SET state='cancelled' WHERE id=?",[sale.id]));
    return commit(sale.id,ops);
  }
  if(!['buy-package','quote-package'].includes(path))throw failure('Operación no disponible',404);
  const pack=await get(`SELECT p.* FROM conecta_packages p LEFT JOIN conecta_entities e ON e.id=p.agency_id
    WHERE p.id=? AND ((p.agency_id IS NULL AND p.owner_id=?) OR (p.state='published' AND e.state='published'))`,[b.id||'',user.id]);
  if(!pack)throw failure('Paquete no disponible',404);
  if(pack.revision!==b.revision)throw failure('El paquete cambió',409);
  const quantity=pack.agency_id?integer(b.quantity,1,20,'Cantidad'):1;
  const id=crypto.randomUUID(),parts=[],links=[];
  let cost=0;
  for(const [index,line] of JSON.parse(pack.components).entries()){
    if(line.departureId){
      const transport=b.transport?.[index];
      if(!transport)throw failure('Selecciona asientos y pasajeros para cada trayecto');
      const prepared=await sharedBookingBatch(db,user,{...transport,departureId:line.departureId,quotedPriceCents:line.quotedPriceCents,
        requestId:b.requestId+':'+index},c,env,{inventoryCheck:true});
      if(pack.agency_id&&prepared.quantity!==quantity)throw failure('Selecciona un asiento por viajero');
      parts.push(...prepared.operations);
      links.push(run('INSERT INTO conecta_package_items(sale_id,ticket_id,position) VALUES(?,?,?)',[id,prepared.id,index]));
      cost+=prepared.amountCents;
      continue;
    }
    const service=await get(`SELECT s.* FROM conecta_services s JOIN conecta_entities e ON e.id=s.entity_id
      WHERE s.id=? AND s.state='active' AND e.state='published'`,[line.serviceId]);
    if(!service)throw failure('Un servicio ya no está disponible',409);
    const times=[line.start];
    if(service.kind==='room'){
      const start=Date.parse(line.start),end=Date.parse(line.end),days=(end-start)/dayMs;
      if(!midnight.test(line.start)||!midnight.test(line.end)||!Number.isSafeInteger(days)||days<1||days>15)throw failure('Revisa las noches del alojamiento');
      for(let i=1;i<days;i++)times.push(new Date(start+i*dayMs).toISOString().slice(0,10));
    }else if(!instant.test(line.start))throw failure('Selecciona un turno');
    if(line.start<(service.kind==='room'?new Date().toISOString().slice(0,10):new Date().toISOString()))throw failure('El paquete contiene una fecha vencida',409);
    const units=line.units*quantity,amount=service.price_cents*units*times.length,bookingId=crypto.randomUUID();
    const names=b.participants?.[index]??[];
    if(!Array.isArray(names)||names.length>units||names.some(name=>typeof name!=='string'||!name.trim()||name.length>100)||
      (names.length&&!['tour','entry'].includes(service.kind)))throw failure('Revisa los participantes del componente');
    const availability=`SELECT 1 FROM conecta_slots WHERE service_id=? AND starts_at IN(SELECT value FROM json_each(?))
      AND capacity-reserved>=? GROUP BY service_id HAVING count(*)=?`;
    const required=[service.id,JSON.stringify(times),units,times.length];
    if(path==='quote-package'&&!await get(availability,required))throw failure('Ya no hay cupos para todas las fechas del componente',409);
    cost+=amount;
    parts.push(guard(`EXISTS(SELECT 1 FROM conecta_services s JOIN conecta_entities e ON e.id=s.entity_id
      WHERE s.id=? AND s.price_cents=? AND s.state='active' AND e.state='published')`,[service.id,service.price_cents]),
      run('INSERT INTO conecta_bookings(id,service_id,traveler_id,quantity,total_cents,participants) VALUES(?,?,?,?,?,?)',
        [bookingId,service.id,user.id,units,amount,JSON.stringify(names.map(name=>name.trim()))]),
      guard('EXISTS('+availability+')',required),
      run('INSERT INTO conecta_booking_slots SELECT ?,?,value FROM json_each(?)',[bookingId,service.id,JSON.stringify(times)]));
    links.push(run('INSERT INTO conecta_package_items(sale_id,booking_id,position) VALUES(?,?,?)',[id,bookingId,index]));
  }
  const price=pack.agency_id?pack.price_cents*quantity:cost;
  if(parts.length+links.length>150)throw failure('La reserva tiene demasiados turnos o noches. Divide el itinerario en dos.');
  if(path==='quote-package'){
    if(pack.agency_id&&pack.capacity-pack.reserved<quantity)throw failure('El paquete no tiene suficientes cupos',409);
    return {priceCents:price,quantity};
  }
  if(b.quotedPriceCents!==price)throw failure('El total cambió. Confirma el nuevo importe.',409);
  const ops=[guard(`EXISTS(SELECT 1 FROM conecta_packages p LEFT JOIN conecta_entities e ON e.id=p.agency_id
    WHERE p.id=? AND p.revision=? AND ((p.agency_id IS NULL AND p.owner_id=?) OR
    (p.state='published' AND e.state='published' AND p.capacity-p.reserved>=?)))`,[pack.id,pack.revision,user.id,quantity])];
  if(pack.agency_id)ops.push(run('UPDATE conecta_packages SET reserved=reserved+? WHERE id=?',[quantity,pack.id]));
  return commit(id,[...ops,...parts,run('INSERT INTO conecta_package_sales(id,package_id,traveler_id,title,price_cents,quantity) VALUES(?,?,?,?,?,?)',
    [id,pack.id,user.id,pack.name,price,quantity]),...links,...adConversion(run,b.adTouch,'package',id,{packageId:pack.id})]);
}
