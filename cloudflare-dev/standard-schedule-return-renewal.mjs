import {returnSchedulePlan} from './standard-schedule-return-plan.mjs';
import {scheduleOperations} from './standard-schedule-operations.mjs';
import {validateScheduleDrivers} from './standard-schedule-drivers.mjs';
import {pairBatchMarker,departurePairOperations} from './standard-schedule-return-operations.mjs';
import {operatorReady,vehicleReady} from './standard-catalog.mjs';
const stmt=(db,sql,args=[])=>db.prepare(sql).bind(...args);
const policy=s=>s.suppress_default_driver?null:s.driver_override_id||undefined;
const clockMinutes=t=>Number(t.slice(0,2))*60+Number(t.slice(3));
export async function renewScheduleReturnPair(db,out,back,plan,now){
 if(back.status!=='active'||back.auto_renew)throw Error('schedule_return_unavailable');
 const ready=await stmt(db,`SELECT 1 FROM operators o JOIN vehicles v ON v.operator_id=o.id JOIN route_offers a ON a.operator_id=o.id JOIN route_offers b ON b.operator_id=o.id WHERE o.id=? AND v.id=? AND a.id=? AND b.id=? AND a.active=1 AND b.active=1 AND o.status='approved' AND v.status='active' AND ${operatorReady()} AND ${vehicleReady()}`,[out.operator_id,out.vehicle_id,out.offer_id,back.offer_id]).first();
 if(!ready)throw Error('schedule_return_unavailable');
 const time=JSON.parse(back.times_json)[0],offsetDays=(back.delay_minutes+clockMinutes(plan.times[0])-clockMinutes(time))/1440;
 const wholeReturn=returnSchedulePlan(plan,{time,offsetDays,durationMinutes:back.duration_minutes});
 let existing=[];if(plan.departures.length)existing=(await stmt(db,'SELECT depart_at FROM departures WHERE schedule_id=? AND depart_at>=? AND depart_at<=?',[out.id,plan.departures[0].departAt,plan.departures.at(-1).departAt]).all()).results;
 const present=new Set(existing.map(d=>d.depart_at)),outPlan={...plan,departures:plan.departures.filter(d=>!present.has(d.departAt))},returnPlan={...wholeReturn,departures:wholeReturn.departures.filter((_,i)=>!present.has(plan.departures[i].departAt))};
 const schedules=[{id:out.id,operatorId:out.operator_id,offerId:out.offer_id,vehicleId:out.vehicle_id,driverId:policy(out),plan:outPlan,returnScheduleId:back.id,returnDelayMinutes:back.delay_minutes},{id:back.id,operatorId:out.operator_id,offerId:back.offer_id,vehicleId:out.vehicle_id,driverId:policy(back),plan:returnPlan}];
 if(outPlan.departures.length)await validateScheduleDrivers(db,out.operator_id,schedules.map(s=>({...s,departures:s.plan.departures})));
 const built=scheduleOperations(db,schedules,stmt),outDepartures=built.departures.filter(d=>d.scheduleId===out.id),backDepartures=built.departures.filter(d=>d.scheduleId===back.id),byOutTime=new Map(outDepartures.map(d=>[Date.parse(d.departAt),d.id]));
 for(const d of backDepartures)d.outboundId=byOutTime.get(Date.parse(d.departAt)-back.delay_minutes*60000);
 const extract=names=>names.map(n=>`json_extract(x.value,'$.${n}')`).join(','),fields='id,offer_id,vehicle_id,depart_at,schedule_id,driver_override_id,suppress_default_driver',values=extract(['id','offerId','vehicleId','departAt','scheduleId','driverId','suppress']);
 const operations=[
  stmt(db,"UPDATE standard_recurring_schedules SET end_date=MAX(end_date,?),renewal_error='',renewal_attempted_at=MAX(renewal_attempted_at,?) WHERE id=? AND status='active' AND auto_renew=1 AND EXISTS(SELECT 1 FROM standard_recurring_schedules WHERE id=? AND status='active' AND auto_renew=0)",[plan.endDate,now,out.id,back.id]),
  stmt(db,"UPDATE standard_recurring_schedules SET end_date=MAX(end_date,?),renewal_error='',renewal_attempted_at=MAX(renewal_attempted_at,?) WHERE id=? AND status='active' AND auto_renew=0 AND EXISTS(SELECT 1 FROM standard_recurring_schedules WHERE id=? AND status='active' AND auto_renew=1)",[wholeReturn.endDate,now,back.id,out.id]),
  pairBatchMarker(db,[out.id],stmt),
  stmt(db,`INSERT OR IGNORE INTO departures(${fields}) SELECT ${values} FROM json_each(?) x WHERE EXISTS(SELECT 1 FROM standard_recurring_schedules a JOIN standard_recurring_schedules b ON b.id=? WHERE a.id=? AND a.status='active' AND a.auto_renew=1 AND b.status='active' AND b.auto_renew=0) ORDER BY CAST(x.key AS INTEGER)`,[JSON.stringify(outDepartures),back.id,out.id]),
  stmt(db,`INSERT INTO departures(${fields}) SELECT ${values} FROM json_each(?) x JOIN departures a ON a.id=json_extract(x.value,'$.outboundId') ORDER BY CAST(x.key AS INTEGER)`,[JSON.stringify(backDepartures)]),
  stmt(db,`INSERT INTO standard_vehicle_slots(id,vehicle_id,starts_at,ends_at,departure_id) SELECT ${extract(['id','vehicleId','startsAt','endsAt','departureId'])} FROM json_each(?) x JOIN departures d ON d.id=json_extract(x.value,'$.departureId')`,[JSON.stringify(built.slots)]),
  departurePairOperations(db,schedules,built.departures,back.created_by,stmt),
  pairBatchMarker(db,[out.id],stmt,true)
 ];
 const saved=await db.batch(operations);return saved[0].meta.changes?1:0;
}
