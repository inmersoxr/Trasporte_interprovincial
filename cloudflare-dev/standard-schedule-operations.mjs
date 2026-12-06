// A constant number of bound statements for one or many ordinary schedules.
// JSON transport avoids per-unit D1 queries and the SQL bind-parameter limit.
export function scheduleOperations(db,schedules,stmt){
  const definitions=[],departures=[],slots=[];
  for(const s of schedules){
    definitions.push({id:s.id,operatorId:s.operatorId,offerId:s.offerId,vehicleId:s.vehicleId,
      timezone:s.plan.timezone,startDate:s.plan.startDate,endDate:s.plan.endDate,
      weekdays:s.plan.weekdays,times:s.plan.times,durationMinutes:s.plan.durationMinutes,
      autoRenew:s.autoRenew===true?1:0,frequency:s.plan.frequency,monthlyDay:s.plan.monthlyDay,
      driverId:s.driverId||null,suppress:s.driverId===null?1:0,
      intervalCount:s.plan.intervalCount,anchorDate:s.plan.anchorDate});
    for(const d of s.plan.departures){
      const id=crypto.randomUUID();
      departures.push({id,offerId:s.offerId,vehicleId:s.vehicleId,departAt:d.departAt,
        scheduleId:s.id,driverId:s.driverId||null,suppress:s.driverId===null?1:0});
      slots.push({id:crypto.randomUUID(),vehicleId:s.vehicleId,startsAt:d.startsAt,endsAt:d.endsAt,departureId:id});
    }
  }
  const extract=names=>names.map(name=>`json_extract(x.value,'$.${name}')`).join(',');
  const operations=[
    stmt(db,`INSERT INTO standard_recurring_schedules(id,operator_id,offer_id,vehicle_id,timezone,start_date,end_date,weekdays_json,times_json,duration_minutes,auto_renew,frequency,monthly_day,driver_override_id,suppress_default_driver,interval_count,anchor_date)
      SELECT ${extract(['id','operatorId','offerId','vehicleId','timezone','startDate','endDate','weekdays','times','durationMinutes','autoRenew','frequency','monthlyDay','driverId','suppress','intervalCount','anchorDate'])} FROM json_each(?) x`,[JSON.stringify(definitions)]),
    stmt(db,`INSERT INTO departures(id,offer_id,vehicle_id,depart_at,schedule_id,driver_override_id,suppress_default_driver)
      SELECT ${extract(['id','offerId','vehicleId','departAt','scheduleId','driverId','suppress'])} FROM json_each(?) x ORDER BY CAST(x.key AS INTEGER)`,[JSON.stringify(departures)]),
    stmt(db,`INSERT INTO standard_vehicle_slots(id,vehicle_id,starts_at,ends_at,departure_id)
      SELECT ${extract(['id','vehicleId','startsAt','endsAt','departureId'])} FROM json_each(?) x`,[JSON.stringify(slots)])
  ];
  return{operations,departures,slots};
}
