const progresses = {ready:'kitchen',served:'ready',closed:'served'};

export async function serviceOperations(path, body, ctx) {
  const {get,rows,run,core,save,scope,user,fail,entityId}=ctx;
  if(path==='orders'||path==='tour-departures'){
    const kind=path==='orders'?'restaurant':'agency';
    if(!await get('SELECT 1 FROM conecta_entities e WHERE e.id=? AND e.kind=? AND '+scope,[entityId,kind,user.id])){
      fail('Sin acceso a la operación de esta ficha',403);
    }
    if(path==='tour-departures'){
      return {items:await rows(`SELECT a.service_id,a.starts_at,a.capacity,a.reserved,s.name,
        g.guide_id,r.label guide
        FROM conecta_slots a JOIN conecta_services s ON s.id=a.service_id
        LEFT JOIN conecta_tour_guides g ON g.service_id=a.service_id AND g.starts_at=a.starts_at
        LEFT JOIN conecta_resources r ON r.id=g.guide_id
        WHERE s.entity_id=? AND s.kind='tour' ORDER BY a.starts_at DESC LIMIT 100`,[entityId])};
    }
    const items=await rows(`SELECT o.*,t.label table_label,
      (SELECT sum(l.unit_price_cents*l.quantity) FROM conecta_order_lines l WHERE l.order_id=o.id) total_cents,
      (SELECT json_group_array(json_object('id',l.item_id,'label',l.label,'quantity',l.quantity,'unitPriceCents',l.unit_price_cents))
       FROM conecta_order_lines l WHERE l.order_id=o.id) lines
      FROM conecta_orders o JOIN conecta_resources t ON t.id=o.table_id
      WHERE t.entity_id=? ORDER BY o.state='closed',o.created_at DESC LIMIT 100`,[entityId]);
    return {items:items.map(row=>({...row,lines:JSON.parse(row.lines)}))};
  }

  if(path==='tour-guide'){
    const departure=await get(`SELECT s.entity_id FROM conecta_services s JOIN conecta_entities e ON e.id=s.entity_id
      JOIN conecta_slots a ON a.service_id=s.id AND a.starts_at=?
      WHERE s.id=? AND s.kind='tour' AND e.kind='agency' AND `+scope,[body.startsAt||'',body.serviceId||'',user.id]);
    if(!departure)fail('Salida no disponible para tu equipo',403);
    if(typeof body.guideId!=='string'||(body.expectedGuideId!=null&&typeof body.expectedGuideId!=='string'))fail('Guía no válido');
    return save([
      core('EXISTS(SELECT 1 FROM conecta_entities e WHERE e.id=? AND '+scope+')',[departure.entity_id,user.id]),
      core("EXISTS(SELECT 1 FROM conecta_resources WHERE id=? AND entity_id=? AND kind='guide')",[body.guideId,departure.entity_id]),
      core('(SELECT guide_id FROM conecta_tour_guides WHERE service_id=? AND starts_at=?) IS ?',[body.serviceId,body.startsAt,body.expectedGuideId||null]),
      run(`INSERT INTO conecta_tour_guides(service_id,starts_at,guide_id) VALUES(?,?,?)
        ON CONFLICT(service_id,starts_at) DO UPDATE SET guide_id=excluded.guide_id,
        assigned_at=max(conecta_tour_guides.assigned_at+1,excluded.assigned_at)
        WHERE conecta_tour_guides.guide_id<>excluded.guide_id`,[body.serviceId,body.startsAt,body.guideId])
    ],body.serviceId);
  }

  if(path==='order-status'){
    const previous=Object.hasOwn(progresses,body.state)?progresses[body.state]:null;
    if(!previous||!Number.isSafeInteger(body.revision)||body.revision<1)fail('Estado o revisión no válidos');
    const order=await get(`SELECT o.id,o.booking_id,e.id entity_id FROM conecta_orders o
      JOIN conecta_resources t ON t.id=o.table_id JOIN conecta_entities e ON e.id=t.entity_id
      WHERE o.id=? AND `+scope,[body.id||'',user.id]);
    if(!order)fail('Comanda no disponible para tu equipo',403);
    const ops=[
      core('EXISTS(SELECT 1 FROM conecta_entities e WHERE e.id=? AND '+scope+')',[order.entity_id,user.id]),
      core('EXISTS(SELECT 1 FROM conecta_orders WHERE id=? AND state=? AND revision=?)',[order.id,previous,body.revision]),
      run('UPDATE conecta_orders SET state=?,revision=revision+1 WHERE id=?',[body.state,order.id])
    ];
    if(body.state==='closed')ops.push(run("UPDATE conecta_bookings SET state='completed' WHERE id=? AND state='checked_in'",[order.booking_id]));
    return save(ops,order.id);
  }

  const booking=await get(`SELECT b.id,e.id entity_id FROM conecta_bookings b
    JOIN conecta_services s ON s.id=b.service_id JOIN conecta_entities e ON e.id=s.entity_id
    WHERE b.id=? AND s.kind='table' AND e.kind='restaurant' AND `+scope,[body.bookingId||'',user.id]);
  if(!booking)fail('Reserva de restaurante no disponible para tu equipo',403);
  const items=body.items;
  if(!Array.isArray(items)||!items.length||items.length>20||items.some(item=>!item||typeof item.id!=='string'||
    !Number.isSafeInteger(item.quantity)||item.quantity<1||item.quantity>100)||new Set(items.map(item=>item.id)).size!==items.length){
    fail('Selecciona platos y cantidades válidas');
  }
  const id=crypto.randomUUID();
  const menu=JSON.stringify(items);
  return save([
    core('EXISTS(SELECT 1 FROM conecta_entities e WHERE e.id=? AND '+scope+')',[booking.entity_id,user.id]),
    core("EXISTS(SELECT 1 FROM conecta_bookings WHERE id=? AND state IN ('confirmed','checked_in'))",[booking.id]),
    core("EXISTS(SELECT 1 FROM conecta_resources WHERE id=? AND entity_id=? AND kind='table')",[body.tableId||'',booking.entity_id]),
    core(`(SELECT count(*) FROM json_each(?) j JOIN conecta_resources m ON m.id=json_extract(j.value,'$.id')
      WHERE m.entity_id=? AND m.kind='menu_item' AND m.price_cents IS NOT NULL)=?`,[menu,booking.entity_id,items.length]),
    run('INSERT INTO conecta_orders(id,booking_id,table_id) VALUES(?,?,?)',[id,booking.id,body.tableId]),
    run(`INSERT INTO conecta_order_lines(order_id,item_id,label,unit_price_cents,quantity)
      SELECT ?,m.id,m.label,m.price_cents,json_extract(j.value,'$.quantity')
      FROM json_each(?) j JOIN conecta_resources m ON m.id=json_extract(j.value,'$.id')`,[id,menu]),
    run("UPDATE conecta_bookings SET state='checked_in' WHERE id=? AND state='confirmed'",[booking.id])
  ],id);
}
