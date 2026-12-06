export async function itineraryTimeline(db,rows,bookingSQL,params,userId,fail){
  let boundary=null;
  const cursor=params.get('cursor');
  if(cursor){
    try{
      boundary=JSON.parse(atob(cursor));
      if(!Array.isArray(boundary)||boundary.length!==2||!boundary.every(v=>typeof v==='string'&&v.length<=80))throw Error();
    }catch{fail('Página del itinerario no válida');}
  }
  const records=await rows(db,`WITH timeline AS (
    SELECT 'service' AS source,b.id,0 AS amount,'' AS title,b.state AS state,
      b.created_at AS added,(SELECT min(starts_at) FROM conecta_booking_slots WHERE booking_id=b.id) AS service_at,
      b.id AS reference FROM conecta_bookings b WHERE b.traveler_id=? AND b.channel='marketplace'
    UNION ALL
    SELECT 'ticket',b.id,b.amount_cents,COALESCE(s.origin,r.origin)||' → '||COALESCE(s.destination,r.destination),
      b.status,b.created_at,b.service_at,b.id FROM bookings b JOIN route_offers r ON r.id=b.offer_id
      LEFT JOIN standard_booking_segments s ON s.booking_id=b.id WHERE b.customer_id=? AND b.sales_channel<>'office'
    UNION ALL
    SELECT 'custom',b.id,b.amount_cents,r.origin||' → '||r.destination,b.status,b.created_at,b.service_at,r.id
    FROM standard_custom_bookings b JOIN private_requests r ON r.id=b.request_id WHERE b.customer_id=?
    UNION ALL
    SELECT 'package',p.id,p.price_cents,p.title,p.state,p.created_at,NULL,p.id
    FROM conecta_package_sales p WHERE p.traveler_id=?
    UNION ALL SELECT 'shop',s.id,s.quantity*s.unit_cents,s.label,s.state,s.created_at,NULL,e.slug
      FROM conecta_product_sales s JOIN conecta_products p ON p.id=s.product_id JOIN conecta_entities e ON e.id=p.entity_id
      WHERE s.actor_id=? AND s.channel='marketplace'
  ), ordered AS (
    SELECT *,source||':'||id AS key FROM timeline
  )
  SELECT * FROM ordered ${boundary?'WHERE (added < ? OR (added=? AND key<?))':''}
  ORDER BY added DESC,key DESC LIMIT 21`,[userId,userId,userId,userId,userId,...(boundary?[boundary[0],...boundary]:[])]);
  const items=records.slice(0,20),ids=items.filter(x=>x.source==='service').map(x=>x.id);
  const tourism=ids.length?await rows(db,bookingSQL+' WHERE b.traveler_id=? AND b.id IN(SELECT value FROM json_each(?))',[userId,JSON.stringify(ids)]):[];
  const last=items.at(-1);
  return {items:items.map(item=>item.source==='service'?{...item,...tourism.find(b=>b.id===item.id)}:item),
    next:records.length>20?btoa(JSON.stringify([last.added,last.key])):null};
}
