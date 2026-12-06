const dayMs=86400000;
export const civilDay=date=>new Date(date-18000000).toISOString().slice(0,10);
export const iso = value => typeof value==='string' && Number.isFinite(Date.parse(value)) && new Date(value).toISOString()===value;
export const day = value => typeof value==='string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && iso(value+'T00:00:00.000Z');

export function moveReservation(booking,start,actor,run,guard,fail){
  const room=booking.service_kind==='room',now=Date.now();
  const minimum=room?civilDay(now):new Date(now).toISOString();
  if(!(room?day(start):iso(start)))fail('Selecciona una fecha válida');
  if(start<minimum||!booking.starts_at||booking.starts_at<minimum||booking.slot_count<1)fail('La reserva o la nueva fecha ya pasó',409);
  const dates=room?Array.from({length:booking.slot_count},(_,i)=>new Date(Date.parse(start)+i*dayMs).toISOString().slice(0,10)):[start];
  const selected=JSON.stringify(dates),serviceId=booking.service_id,id=booking.id;
  return [
    guard(`EXISTS(SELECT 1 FROM conecta_bookings b JOIN conecta_services s ON s.id=b.service_id
      JOIN conecta_entities e ON e.id=s.entity_id WHERE b.id=? AND b.traveler_id=?
      AND b.state='confirmed' AND b.channel='marketplace' AND b.schedule_revision=?
      AND s.state='active' AND e.state='published')`,[id,actor,booking.schedule_revision]),
    guard(`(SELECT count(*) FROM conecta_slots a WHERE a.service_id=?
      AND a.starts_at IN(SELECT value FROM json_each(?)) AND (a.capacity-a.reserved>=?
        OR EXISTS(SELECT 1 FROM conecta_booking_slots old WHERE old.booking_id=? AND old.starts_at=a.starts_at)))=?`,
      [serviceId,selected,booking.quantity,id,dates.length]),
    run('DELETE FROM conecta_booking_slots WHERE booking_id=? AND starts_at NOT IN(SELECT value FROM json_each(?))',[id,selected]),
    run(`INSERT INTO conecta_booking_slots(booking_id,service_id,starts_at)
      SELECT ?,?,n.value FROM json_each(?) n WHERE NOT EXISTS(
        SELECT 1 FROM conecta_booking_slots old WHERE old.booking_id=? AND old.starts_at=n.value)`,[id,serviceId,selected,id]),
    run('UPDATE conecta_bookings SET schedule_revision=schedule_revision+1 WHERE id=?',[id])
  ];
}
