const invalid=message=>Object.assign(new Error(message),{status:400});
const dateAt=ms=>new Date(ms-18000000).toISOString().slice(0,10);
const shiftDate=(date,days)=>new Date(Date.parse(date+'T12:00:00Z')+days*86400000).toISOString().slice(0,10);
const minutes=time=>{if(typeof time!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))throw invalid('Completa la hora de salida del regreso');return Number(time.slice(0,2))*60+Number(time.slice(3));};
// Derive each return from its real outbound occurrence, not a second calendar expansion.
// This preserves sparse monthly dates and weekly interval boundaries across midnight.
export function returnSchedulePlan(outbound,back){
 if(!back||typeof back!=='object'||Array.isArray(back))throw invalid('Completa el horario del regreso');
 if(outbound.times.length!==1)throw invalid('Para incluir regreso utiliza un horario de ida por unidad');
 const offsetDays=back.offsetDays??0;
 if(!Number.isInteger(offsetDays)||offsetDays<0||offsetDays>7)throw invalid('El regreso puede salir el mismo día o hasta siete días después');
 const durationMinutes=back.durationMinutes;
 if(!Number.isInteger(durationMinutes)||durationMinutes<1||durationMinutes>2880)throw invalid('Duración del regreso no válida');
 const delayMinutes=offsetDays*1440+minutes(back.time)-minutes(outbound.times[0]);
 if(delayMinutes<outbound.durationMinutes)throw invalid('El regreso debe salir después de la llegada de ida');
 const departures=outbound.departures.map(d=>({departAt:new Date(d.startsAt+delayMinutes*60000).toISOString(),startsAt:d.startsAt+delayMinutes*60000,endsAt:d.startsAt+(delayMinutes+durationMinutes)*60000}));
 if(departures.some((d,i)=>outbound.departures[i+1]&&d.endsAt>outbound.departures[i+1].startsAt))throw invalid('El regreso debe finalizar antes de la siguiente ida de esta unidad');
 const startDate=shiftDate(outbound.startDate,offsetDays),endDate=shiftDate(outbound.endDate,offsetDays),anchorDate=shiftDate(outbound.anchorDate,offsetDays);
 return{...outbound,startDate,endDate,anchorDate,weekdays:outbound.weekdays.map(d=>(d+offsetDays)%7).sort(),times:[back.time],durationMinutes,monthlyDay:outbound.frequency==='monthly'?Number((departures[0]?dateAt(departures[0].startsAt):startDate).slice(8)):null,departures,delayMinutes,offsetDays};
}
