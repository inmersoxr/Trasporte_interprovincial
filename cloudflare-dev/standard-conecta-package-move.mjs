import {sharedBookingBatch,transportCancellationBatch} from './standard-reservations.mjs';
import {day,moveReservation} from './standard-conecta-scheduling.mjs';

export async function packageMove(env,c,user,b,{run,get,guard,commit}){
  const {rows,failure,integer}=c,db=env.DB;
  const version=integer(b.revision,1,1000000000,'Revisión');
  const sale=await get(`SELECT s.*,p.agency_id FROM conecta_package_sales s JOIN conecta_packages p ON p.id=s.package_id
    WHERE s.id=? AND s.traveler_id=?`,[b.id||'',user.id]);
  if(!sale)throw failure('Reserva de paquete no encontrada',404);
  if(sale.revision!==version||sale.state!=='confirmed')throw failure('La reserva cambió en otra sesión',409);
  const target=await get(`SELECT p.* FROM conecta_packages p LEFT JOIN conecta_entities e ON e.id=p.agency_id
    WHERE p.id=? AND p.agency_id IS ? AND ((p.agency_id IS NULL AND p.owner_id=?) OR
      (p.state='published' AND e.state='published'))`,[b.targetId||'',sale.agency_id,user.id]);
  if(!target||target.id===sale.package_id||(sale.agency_id&&sale.price_cents!==target.price_cents*sale.quantity))
    throw failure('Selecciona otra salida del mismo proveedor y con el mismo importe',409);
  const items=await rows(db,`SELECT i.position,i.ticket_id,i.booking_id,b.state,b.quantity,b.service_id,b.schedule_revision,
      s.kind AS service_kind,(SELECT min(starts_at) FROM conecta_booking_slots WHERE booking_id=b.id) AS starts_at,
      (SELECT count(*) FROM conecta_booking_slots WHERE booking_id=b.id) AS slot_count
    FROM conecta_package_items i LEFT JOIN conecta_bookings b ON b.id=i.booking_id
    LEFT JOIN conecta_services s ON s.id=b.service_id WHERE i.sale_id=? ORDER BY i.position`,[sale.id]);
  const next=JSON.parse(target.components);
  if(items.length!==next.length||!items.length)throw failure('La nueva salida debe incluir los mismos servicios',409);
  const operations=[guard(`EXISTS(SELECT 1 FROM conecta_package_sales WHERE id=? AND traveler_id=? AND state='confirmed' AND revision=? AND package_id=?)`,
    [sale.id,user.id,version,sale.package_id]),
    guard(`EXISTS(SELECT 1 FROM conecta_packages p LEFT JOIN conecta_entities e ON e.id=p.agency_id
      WHERE p.id=? AND p.revision=? AND p.agency_id IS ?
      AND ((p.agency_id IS NULL AND p.owner_id=?) OR (p.state='published' AND e.state='published' AND p.capacity-p.reserved>=?)))`,
      [target.id,target.revision,sale.agency_id,user.id,sale.quantity])];
  const replaced=[];
  for(const [index,item] of items.entries()){
    const line=next[index];
    if(item.booking_id){
      if(item.state!=='confirmed'||item.service_id!==line.serviceId||line.units*sale.quantity!==item.quantity
        ||(item.service_kind==='room'&&(!day(line.end)||(Date.parse(line.end)-Date.parse(line.start))/86400000!==item.slot_count)))
        throw failure('Los servicios, la duración y las cantidades deben coincidir',409);
      operations.push(...moveReservation({...item,id:item.booking_id},line.start,user.id,run,guard,(msg,status)=>{throw failure(msg,status);}));
      continue;
    }
    const old=await get(`SELECT t.id,t.offer_id,t.departure_id,t.amount_cents,t.passenger_count,d.operator_id,c.passenger_phone
      FROM bookings t JOIN standard_booking_details d ON d.booking_id=t.id LEFT JOIN standard_booking_contacts c ON c.booking_id=t.id
      WHERE t.id=? AND t.customer_id=? AND t.status='confirmed' AND t.service_at>?`,[item.ticket_id,user.id,new Date().toISOString()]);
    const departure=await get("SELECT offer_id FROM departures WHERE id=? AND status='published' AND unixepoch(depart_at)>unixepoch('now')",[line.departureId||'']);
    if(!old||departure?.offer_id!==old.offer_id)throw failure('El trayecto original y el nuevo deben pertenecer a la misma ruta',409);
    if(old.departure_id===line.departureId)continue;
    const passengers=await rows(db,`SELECT name,seat_number FROM standard_passengers
      WHERE booking_id=? AND cancelled_at IS NULL AND boarded_at IS NULL ORDER BY position`,[old.id]);
    if(passengers.length!==old.passenger_count)throw failure('El boleto debe conservar todos los pasajeros sin embarque',409);
    const prepared=await sharedBookingBatch(db,user,{departureId:line.departureId,quotedPriceCents:line.quotedPriceCents,
      seatNumbers:b.seats?.[index]??passengers.map(p=>p.seat_number),passengers:passengers.map(p=>p.name),
      contactPhone:old.passenger_phone||undefined,requestId:b.requestId+':move:'+index},c,env,{inventoryCheck:true});
    if(prepared.amountCents!==old.amount_cents)throw failure('La tarifa del nuevo trayecto debe coincidir',409);
    operations.push(guard(`EXISTS(SELECT 1 FROM bookings t JOIN departures d ON d.id=t.departure_id
      WHERE t.id=? AND t.status='confirmed' AND t.customer_id=? AND d.status='published'
      AND unixepoch(t.service_at)>unixepoch('now')
      AND NOT EXISTS(SELECT 1 FROM standard_passengers sp WHERE sp.booking_id=t.id AND (sp.boarded_at IS NOT NULL OR sp.cancelled_at IS NOT NULL)))`,[old.id,user.id]),
      ...transportCancellationBatch(db,user.id,old.id,old.operator_id,c),
      guard("EXISTS(SELECT 1 FROM bookings WHERE id=? AND status='cancelled')",[old.id]),...prepared.operations);
    replaced.push({old:old.id,ticket:prepared.id,position:item.position});
  }
  if(sale.agency_id)operations.push(
    run('UPDATE conecta_packages SET reserved=reserved-? WHERE id=?',[sale.quantity,sale.package_id]),
    run('UPDATE conecta_packages SET reserved=reserved+? WHERE id=?',[sale.quantity,target.id]));
  operations.push(run('UPDATE conecta_package_sales SET package_id=?,title=?,revision=revision+1 WHERE id=?',[target.id,target.name,sale.id]),
    run('INSERT INTO conecta_package_changes(sale_id,revision,from_package,to_package,old_tickets) VALUES(?,?,?,?,?)',
      [sale.id,version+1,sale.package_id,target.id,JSON.stringify(replaced.map(x=>x.old))]));
  for(const item of replaced)operations.push(
    run('DELETE FROM conecta_package_items WHERE sale_id=? AND ticket_id=?',[sale.id,item.old]),
    run('INSERT INTO conecta_package_items(sale_id,ticket_id,position) VALUES(?,?,?)',[sale.id,item.ticket,item.position]));
  if(operations.length>150)throw failure('Este paquete requiere reprogramación asistida',409);
  return commit(sale.id,operations);
}
