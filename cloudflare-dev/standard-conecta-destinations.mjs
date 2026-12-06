const empty={destinationPlace:null,destinationRecommendations:[]};
const continentalOffset=5*3600000;

export async function destinationContext(db,rows,destination,serviceAt,travelerId){
  if(!destination)return empty;
  const time=new Date(Math.max(Date.parse(serviceAt)||0,Date.now())).toISOString();
  const day=new Date(Date.parse(time)-continentalOffset).toISOString().slice(0,10);
  const end=new Date(Date.parse(day)+7*86400000).toISOString().slice(0,10);
  const candidates=await rows(db,`WITH cities AS (
    SELECT id,slug,name FROM conecta_entities WHERE kind='city' AND state='published' AND name=? ORDER BY id LIMIT 2
  ), city AS (SELECT * FROM cities WHERE (SELECT count(*) FROM cities)=1), ranked AS (
    SELECT e.slug,e.name,e.kind,json_extract(e.attributes,'$.photo') AS image,
      EXISTS(SELECT 1 FROM conecta_services s JOIN conecta_slots a ON a.service_id=s.id
        WHERE s.entity_id=e.id AND s.state='active' AND a.capacity>a.reserved
        AND a.starts_at>=CASE s.kind WHEN 'room' THEN ? ELSE ? END AND a.starts_at<?) AS bookable
    FROM city JOIN conecta_relations r ON r.target_id=city.id JOIN conecta_entities e ON e.id=r.source_id
    WHERE r.kind='located_in' AND e.state='published' AND e.kind IN('hotel','restaurant','agency','attraction')
      AND (e.kind<>'hotel' OR NOT EXISTS(
        SELECT 1 FROM conecta_bookings b JOIN conecta_booking_slots bs ON bs.booking_id=b.id
        JOIN conecta_services svc ON svc.id=b.service_id JOIN conecta_relations loc ON loc.source_id=svc.entity_id
        WHERE b.traveler_id=? AND b.state IN('confirmed','checked_in') AND svc.kind='room'
          AND loc.kind='located_in' AND loc.target_id=city.id AND bs.starts_at=?
      ))
  ), grouped AS (
    SELECT *,row_number() OVER(PARTITION BY kind ORDER BY bookable DESC,name,slug) AS position FROM ranked
  )
  SELECT city.slug AS citySlug,city.name AS cityName,g.* FROM city LEFT JOIN grouped g ON g.position<=2
    ORDER BY g.position,CASE g.kind WHEN 'hotel' THEN 0 WHEN 'restaurant' THEN 1 WHEN 'agency' THEN 2 ELSE 3 END`,
    [destination,day,time,end,travelerId,day]);
  if(!candidates.length)return empty;
  const [{cityName:name,citySlug:slug}]=candidates;
  return {destinationPlace:{name,slug},destinationRecommendations:candidates.filter(item=>item.slug).map(item=>({
    slug:item.slug,name:item.name,kind:item.kind,bookable:!!item.bookable,
    imageUrl:typeof item.image==='string'&&/^\/assets\/[\w/-]+\.(webp|png|jpe?g|avif)$/i.test(item.image)?item.image:null
  }))};
}

export async function optionalDestinationContext(db,rows,destination,serviceAt,travelerId){
  try{return await destinationContext(db,rows,destination,serviceAt,travelerId);}
  catch{console.warn('No se pudo consultar el destino del boleto');return empty;}
}
