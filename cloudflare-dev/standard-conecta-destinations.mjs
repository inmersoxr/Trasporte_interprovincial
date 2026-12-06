const empty={destinationPlace:null,destinationRecommendations:[]};
const continentalOffset=5*3600000;

export async function destinationContext(db,rows,destination,serviceAt,travelerId,journey={}){
  if(!destination)return empty;
  const now=Date.now();
  const arrived=Number.isSafeInteger(journey.finishedAt)&&journey.finishedAt>0&&journey.finishedAt<=now;
  const stage=journey.status==='completed'?(arrived&&now-journey.finishedAt<86400000?'arrival':'after')
    :journey.status==='running'?'during':'before';
  const basis=stage==='before'?Math.max(Date.parse(serviceAt)||0,now):now;
  const time=new Date(basis).toISOString();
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
      AND (e.kind<>'hotel' OR (?<>'after' AND NOT EXISTS(
        SELECT 1 FROM conecta_bookings b JOIN conecta_booking_slots bs ON bs.booking_id=b.id
        JOIN conecta_services svc ON svc.id=b.service_id JOIN conecta_relations loc ON loc.source_id=svc.entity_id
        WHERE b.traveler_id=? AND b.state IN('confirmed','checked_in') AND svc.kind='room'
          AND loc.kind='located_in' AND loc.target_id=city.id AND bs.starts_at=?
      )))
  ), grouped AS (
    SELECT *,row_number() OVER(PARTITION BY kind ORDER BY bookable DESC,name,slug) AS position FROM ranked
  )
  SELECT city.slug AS citySlug,city.name AS cityName,g.* FROM city LEFT JOIN grouped g ON g.position<=2
    ORDER BY g.position,
      CASE WHEN ?='before' AND g.kind='hotel' THEN 0 WHEN g.kind='restaurant' THEN 1
        WHEN g.kind='agency' AND ?='before' THEN 2 WHEN g.kind='attraction' THEN 3 WHEN g.kind='agency' THEN 4 ELSE 5 END`,
    [destination,day,time,end,stage,travelerId,day,stage,stage]);
  if(!candidates.length)return empty;
  const [{cityName:name,citySlug:slug}]=candidates;
  return {destinationPlace:{name,slug},destinationStage:stage,destinationRecommendations:candidates.filter(item=>item.slug).map(item=>({
    slug:item.slug,name:item.name,kind:item.kind,bookable:!!item.bookable,
    imageUrl:typeof item.image==='string'&&/^\/assets\/[\w/-]+\.(webp|png|jpe?g|avif)$/i.test(item.image)?item.image:null
  }))};
}

export async function optionalDestinationContext(db,rows,destination,serviceAt,travelerId,journey={}){
  try{return await destinationContext(db,rows,destination,serviceAt,travelerId,journey);}
  catch{console.warn('No se pudo consultar el destino del boleto');return empty;}
}
