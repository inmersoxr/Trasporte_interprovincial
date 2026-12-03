import {matchingReusableRoute} from './standard-reusable-routes.mjs';
import {cities} from './standard/cities.mjs';
import {operatorReady,vehicleReady} from './standard-catalog.mjs';
import {routeStops,routeOperations} from './standard-route-stops.mjs';
// Reused by ordinary offers and atomic outbound/return publication.
export async function prepareRouteOffer(db,env,body,c,id,sourceId=null,prepared=null){
 const {stmt,failure,text,integer}=c,origin=text(body.origin,'Origen'),destination=text(body.destination,'Destino');
 if(origin.toLocaleLowerCase()===destination.toLocaleLowerCase())throw failure('Origen y destino deben ser distintos');if(!['shared','private_fixed'].includes(body.serviceType))throw failure('Modalidad no válida');
 if(env.ALLOW_DEVELOPMENT_AUTH!=='true'&&(!cities.includes(origin)||!cities.includes(destination)))throw failure('Selecciona ciudades del catálogo de Ecuador');
 const pickup=env.ALLOW_DEVELOPMENT_AUTH==='true'&&!body.pickupPoint?'':text(body.pickupPoint,'Punto de encuentro',250),dropoff=env.ALLOW_DEVELOPMENT_AUTH==='true'&&!body.dropoffPoint?'':text(body.dropoffPoint,'Punto de llegada',250),price=integer(body.priceCents,1,1000000,'Precio en centavos'),duration=integer(body.durationMinutes??240,1,2880,'Duración');
 const vehicle=prepared?.vehicle??await stmt(db,`SELECT v.* FROM vehicles v JOIN operators o ON o.id=v.operator_id WHERE v.id=? AND v.operator_id=? AND v.status='active' AND o.status='approved' AND ${operatorReady()} AND ${vehicleReady()}`,[body.vehicleId,body.operatorId]).first();if(!vehicle)throw failure('Vehículo ajeno o no disponible',403);
 if(sourceId){id=await matchingReusableRoute(db,body.operatorId,sourceId,{...body,origin,destination,priceCents:price,pickupPoint:pickup,dropoffPoint:dropoff,durationMinutes:duration},c);return{id,vehicle,origin,destination,pickup,dropoff,priceCents:price,durationMinutes:duration,operations:[]};}
 const normalized={...body,origin,destination,priceCents:price,durationMinutes:duration};
 const stops=routeStops(normalized,failure),short=(v,n)=>String(v||'').trim().slice(0,n);
 const definition={id,operatorId:body.operatorId,origin,destination,serviceType:body.serviceType,vehicleType:vehicle.type,priceCents:price,pickup,dropoff,vehicleId:vehicle.id,durationMinutes:duration,authorizationNumber:short(body.authorizationNumber,120),frequencyReference:short(body.frequencyReference,120),features:short(body.features,1000),stops};
 return{id,vehicle,origin,destination,pickup,dropoff,priceCents:price,durationMinutes:duration,definition,operations:prepared?.bulk?[]:[stmt(db,'INSERT INTO route_offers(id,operator_id,origin,destination,service_type,vehicle_type,price_cents,pickup_point,dropoff_point) VALUES(?,?,?,?,?,?,?,?,?)',[id,body.operatorId,origin,destination,body.serviceType,vehicle.type,price,pickup,dropoff]),stmt(db,'INSERT INTO standard_route_vehicles(offer_id,vehicle_id,duration_minutes) VALUES(?,?,?)',[id,vehicle.id,duration]),...routeOperations(db,id,{...body,origin,destination,priceCents:price,durationMinutes:duration},{stmt,failure})]};
}
