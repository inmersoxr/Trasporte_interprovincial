export function schedulePairDefinitions(db,pairs,userId,stmt){
 return stmt(db,`INSERT INTO standard_schedule_return_pairs(outbound_schedule_id,return_schedule_id,delay_minutes,created_by)
 SELECT json_extract(x.value,'$.outboundId'),json_extract(x.value,'$.returnId'),json_extract(x.value,'$.delayMinutes'),? FROM json_each(?) x`,[userId,JSON.stringify(pairs)]);
}
export function pairBatchMarker(db,outboundIds,stmt,remove=false){
 return remove?stmt(db,'DELETE FROM standard_schedule_pair_batches WHERE outbound_schedule_id IN(SELECT value FROM json_each(?))',[JSON.stringify(outboundIds)]):stmt(db,'INSERT INTO standard_schedule_pair_batches(outbound_schedule_id) SELECT value FROM json_each(?)',[JSON.stringify(outboundIds)]);
}
export function departurePairOperations(db,schedules,departures,userId,stmt){
 const bySchedule=new Map();for(const departure of departures){if(!bySchedule.has(departure.scheduleId))bySchedule.set(departure.scheduleId,new Map());bySchedule.get(departure.scheduleId).set(Date.parse(departure.departAt),departure);}
 const pairs=[];for(const out of schedules.filter(s=>s.returnScheduleId)){
  const returning=bySchedule.get(out.returnScheduleId);
  for(const [time,departure]of bySchedule.get(out.id)||[]){const back=returning?.get(time+out.returnDelayMinutes*60000);if(!back)throw Error('schedule_pair_incomplete');pairs.push({id:crypto.randomUUID(),operatorId:out.operatorId,vehicleId:out.vehicleId,outboundId:departure.id,returnId:back.id});}
 }
 // Joining generated IDs makes concurrent renewal retries harmless when the
 // corresponding INSERT OR IGNORE did not create an occurrence in this batch.
 return stmt(db,`INSERT INTO standard_return_pairs(id,operator_id,vehicle_id,outbound_id,return_id,created_by,created_at)
 SELECT json_extract(x.value,'$.id'),json_extract(x.value,'$.operatorId'),json_extract(x.value,'$.vehicleId'),a.id,b.id,?,?
 FROM json_each(?) x JOIN departures a ON a.id=json_extract(x.value,'$.outboundId') JOIN departures b ON b.id=json_extract(x.value,'$.returnId')`,[userId,Date.now(),JSON.stringify(pairs)]);
}
