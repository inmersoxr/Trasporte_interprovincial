const invalid=()=>Object.assign(new Error('Esta programación necesita revisar sus recursos antes de copiarse. Puedes crear una nueva desde el creador de viajes.'),{status:409});
const policy=s=>s.suppress_default_driver?null:s.driver_override_id||undefined;
const clockMinutes=t=>Number(t.slice(0,2))*60+Number(t.slice(3));
const route=s=>({origin:s.origin,destination:s.destination,priceCents:s.priceCents,pickupPoint:s.pickupPoint,dropoffPoint:s.dropoffPoint,durationMinutes:s.duration_minutes,authorizationNumber:s.authorizationNumber||'',frequencyReference:s.frequencyReference||'',features:s.features||'',...(s.stops?.length?{stops:s.stops}:{})});
const calendar=s=>({frequency:s.frequency||'weekly',intervalCount:s.interval_count||1,monthlyDay:s.monthly_day,weekdays:s.weekdays});
// A publication blueprint, derived from the existing relationships. Deliberately
// excludes original dates, occurrence IDs, request keys and opt-in renewal.
export function programTemplate(group,schedules,pairs){
 const outbound=schedules.filter(s=>s.leg==='outbound'),returning=schedules.filter(s=>s.leg==='return');
 if(!outbound.length||new Set(outbound.map(s=>s.vehicle_id)).size!==outbound.length)throw invalid();
 const first=outbound[0],common=route(first),cadence=calendar(first),hasReturn=returning.length>0,backBase=returning[0];
 if(hasReturn&&(returning.length!==outbound.length||pairs.length!==outbound.length))throw invalid();
 const resources=outbound.map(s=>{
  if(JSON.stringify(route(s))!==JSON.stringify(common)||JSON.stringify(calendar(s))!==JSON.stringify(cadence)||!s.times?.length)throw invalid();
  const selected=policy(s),resource={vehicleId:s.vehicle_id,times:[...s.times],...(selected===undefined?{}:{driverId:selected})};
  if(hasReturn){
   const pair=pairs.find(p=>p.outbound_schedule_id===s.id),back=returning.find(b=>b.position===s.position&&b.id===pair?.return_schedule_id);
   if(!back||s.times.length!==1||back.times.length!==1||back.vehicle_id!==s.vehicle_id||JSON.stringify(route(back))!==JSON.stringify(route(backBase)))throw invalid();
   const choice=policy(back),offsetDays=(pair.delay_minutes+clockMinutes(s.times[0])-clockMinutes(back.times[0]))/1440;
   if(!Number.isInteger(offsetDays)||offsetDays<0||offsetDays>7||choice===undefined&&selected!==undefined)throw invalid();
   resource.returnTrip={time:back.times[0],offsetDays,...(choice===undefined?{}:{driverId:choice})};
  }
  return resource;
 });
 return{operatorId:group.operator_id,serviceType:'shared',...common,...cadence,monthlyDay:cadence.monthlyDay??Number(first.start_date.slice(8)),resources,...(hasReturn?{returnTrip:route(backBase)}:{})};
}
