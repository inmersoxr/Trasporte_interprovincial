import {routeStops} from './standard-route-stops.mjs';
const selection=`SELECT r.id,r.operator_id,r.origin,r.destination,r.price_cents AS priceCents,r.pickup_point AS pickup,r.dropoff_point AS dropoff,rv.vehicle_id AS vehicleId,rv.duration_minutes AS durationMinutes,v.model AS vehicle,t.authorization_number AS authorizationNumber,t.frequency_reference AS frequencyReference,t.features,
 (SELECT json_group_array(json_object('city',city,'terminal',terminal,'offsetMinutes',offset_minutes,'fareCents',fare_cents)) FROM (SELECT * FROM standard_route_stops WHERE offer_id=r.id ORDER BY position)) AS stops_json
 FROM route_offers r JOIN standard_route_vehicles rv ON rv.offer_id=r.id JOIN vehicles v ON v.id=rv.vehicle_id LEFT JOIN standard_route_transport t ON t.offer_id=r.id WHERE r.operator_id=? AND r.service_type='shared' AND r.active=1 AND v.status='active' AND rv.duration_minutes<=1440`;
const present=row=>{const{stops_json,operator_id,rank,...rest}=row;return{...rest,stops:JSON.parse(stops_json),authorizationNumber:row.authorizationNumber||'',frequencyReference:row.frequencyReference||'',features:row.features||''};};
export async function reusableRoutes(db,operatorId,url,c){
 const id=url.searchParams.get('id');if(id){if(!/^[0-9a-f-]{36}$/i.test(id))throw c.failure('Ruta no válida');const row=await c.stmt(db,selection+' AND r.id=?',[operatorId,id]).first();if(!row)throw c.failure('La ruta no está disponible en esta empresa',403);return{route:present(row)};}
 const cursor=url.searchParams.get('cursor')||'',q=(url.searchParams.get('q')||'').trim();if(cursor&&!/^[0-9a-f-]{36}$/i.test(cursor))throw c.failure('Actualiza la lista de rutas');if(q.length>100)throw c.failure('Acorta la búsqueda de rutas');
 const rows=await c.rows(db,`WITH configured AS (${selection}),ranked AS (SELECT *,ROW_NUMBER() OVER(PARTITION BY vehicleId,origin,destination,priceCents,pickup,dropoff,durationMinutes,COALESCE(authorizationNumber,''),COALESCE(frequencyReference,''),COALESCE(features,''),stops_json ORDER BY id DESC) AS rank FROM configured) SELECT * FROM ranked WHERE rank=1 AND (?='' OR id<?) AND (?='' OR instr(lower(origin||' '||destination||' '||vehicle),lower(?))>0) ORDER BY id DESC LIMIT 41`,[operatorId,cursor,cursor,q,q]);
 return{routes:rows.slice(0,40).map(present),nextCursor:rows.length>40?rows[39].id:null};
}
export async function matchingReusableRoute(db,operatorId,sourceId,body,c){
 if(typeof sourceId!=='string'||!/^[0-9a-f-]{36}$/i.test(sourceId))throw c.failure('Selecciona una ruta guardada válida');
 const row=await c.stmt(db,selection+' AND r.id=?',[operatorId,sourceId]).first();if(!row)throw c.failure('La ruta ya no está disponible en esta empresa',403);const saved=present(row),short=(v,max)=>String(v||'').trim().slice(0,max);
 const current={origin:body.origin,destination:body.destination,vehicleId:body.vehicleId,priceCents:body.priceCents,pickup:body.pickupPoint,dropoff:body.dropoffPoint,durationMinutes:body.durationMinutes??240,authorizationNumber:short(body.authorizationNumber,120),frequencyReference:short(body.frequencyReference,120),features:short(body.features,1000)},stops=routeStops(body,c.failure).map(({position,...s})=>s);
 if(Object.entries(current).some(([key,value])=>saved[key]!==value)||JSON.stringify(saved.stops)!==JSON.stringify(stops))throw c.failure('Los datos de la ruta cambiaron. Usa un recorrido nuevo o vuelve a seleccionarla.',409);
 return saved.id;
}
