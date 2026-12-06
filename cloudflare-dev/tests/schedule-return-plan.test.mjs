import test from 'node:test';
import assert from 'node:assert/strict';
import {planSchedule} from '../standard-recurring.mjs';
import {returnSchedulePlan} from '../standard-schedule-return-plan.mjs';
const at=Date.parse('2028-01-01T00:00:00-05:00'),base={startDate:'2028-01-01',endDate:'2028-01-07',frequency:'daily',weekdays:[0,1,2,3,4,5,6],times:['08:00'],durationMinutes:240};
test('Recurring returns follow real outbound dates, preserve sparse months and cross midnight and interval weeks without invented services',()=>{
 const out=planSchedule(base,at),back=returnSchedulePlan(out,{time:'13:00',durationMinutes:240});assert.equal(back.departures.length,7);assert.equal(back.delayMinutes,300);assert.equal(back.departures[0].departAt,'2028-01-01T18:00:00.000Z');
 const monthly=planSchedule({...base,startDate:'2028-01-31',endDate:'2028-04-29',frequency:'monthly',monthlyDay:31,times:['20:00'],durationMinutes:240},at);
 const nextDay=returnSchedulePlan(monthly,{time:'01:00',offsetDays:1,durationMinutes:240});assert.deepEqual(nextDay.departures.map(d=>new Date(d.startsAt-18000000).toISOString().slice(0,10)),['2028-02-01','2028-04-01']);assert.equal(nextDay.monthlyDay,1);
 const weekly=planSchedule({...base,startDate:'2028-01-03',endDate:'2028-02-01',frequency:'weekly',intervalCount:2,weekdays:[0,1],times:['20:00'],durationMinutes:120},at);
 const crossed=returnSchedulePlan(weekly,{time:'00:00',offsetDays:1,durationMinutes:120});assert.equal(crossed.departures.length,weekly.departures.length);for(let i=0;i<crossed.departures.length;i++)assert.equal(crossed.departures[i].startsAt-weekly.departures[i].startsAt,240*60000);
 assert.deepEqual(returnSchedulePlan({...monthly,departures:[]},{time:'01:00',offsetDays:1,durationMinutes:120}).departures,[]);
});
test('Recurring return planning rejects invalid clocks, reversed journeys and cycles that cannot finish before the next outbound',()=>{
 const out=planSchedule(base,at);for(const back of [{time:'12:99',durationMinutes:240},{time:'11:00',durationMinutes:240},{time:'13:00',offsetDays:1,durationMinutes:240},{time:'13:00',offsetDays:8,durationMinutes:240},{time:'13:00',durationMinutes:0}])assert.throws(()=>returnSchedulePlan(out,back));
 assert.throws(()=>returnSchedulePlan({...out,times:['08:00','18:00']},{time:'13:00',durationMinutes:240}));
 const nextDay=planSchedule({...base,times:['20:00'],durationMinutes:240},at);assert.equal(returnSchedulePlan(nextDay,{time:'01:00',offsetDays:1,durationMinutes:240}).departures.length,7);
});
