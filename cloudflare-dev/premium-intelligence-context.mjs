import {servicesSQL} from './premium-business.mjs';

const dayMs=86400000, zoneOffset=5*3600000;
export const businessDay=now=>new Date(now-zoneOffset).toISOString().slice(0,10);
export const startOfDay=day=>Date.parse(day+'T05:00:00Z');

export async function businessContext(db,operator,day,now=Date.now(),finance=false){
 const start=startOfDay(day),end=start+dayMs;
 const from=new Date(start).toISOString(),until=new Date(end).toISOString();
 const lookup=(sql,...args)=>db.prepare(sql).bind(...args);
 const queries=[
  lookup(`SELECT count(*) AS scheduled,coalesce(sum(capacity),0) AS seats,coalesce(sum(occupied),0) AS occupied,
    count(DISTINCT offer_id) AS routes,
    count(CASE WHEN assigned=0 AND status IN('published','boarding') THEN 1 END) AS withoutDriver,
    count(CASE WHEN occupied>=capacity THEN 1 END) AS full
   FROM (SELECT coalesce(l.capacity,v.capacity) AS capacity,d.offer_id,d.status,
    coalesce((SELECT max((SELECT count(*) FROM seat_claims c
      WHERE c.departure_id=d.id AND c.status='confirmed' AND c.start_stop<=s.start_stop AND c.end_stop>s.start_stop))
      FROM seat_claims s WHERE s.departure_id=d.id AND s.status='confirmed'),0) AS occupied,
    (EXISTS(SELECT 1 FROM standard_departure_drivers l JOIN standard_drivers dr ON dr.id=l.driver_id
       WHERE l.departure_id=d.id AND dr.operator_id=? AND dr.status='active') OR
     d.suppress_default_driver=0 AND NOT EXISTS(SELECT 1 FROM standard_departure_drivers l WHERE l.departure_id=d.id)
     AND EXISTS(SELECT 1 FROM standard_drivers dr WHERE dr.id=coalesce(d.driver_override_id,v.default_driver_id) AND dr.operator_id=? AND dr.status='active')) AS assigned
    FROM departures d JOIN route_offers r ON r.id=d.offer_id JOIN vehicles v ON v.id=d.vehicle_id
    LEFT JOIN standard_departure_layouts l ON l.departure_id=d.id
    WHERE r.operator_id=? AND d.depart_at>=? AND d.depart_at<? AND d.status IN('published','boarding','running','completed'))`,operator,operator,operator,from,until),
  lookup(`SELECT count(*) AS bookings,coalesce(sum(passenger_count),0) AS passengers,
   count(CASE WHEN mode='shared' THEN 1 END) AS sharedBookings,
   count(CASE WHEN mode<>'shared' THEN 1 END) AS privateBookings
   FROM (${servicesSQL}) WHERE service_at>=? AND service_at<? AND status IN('confirmed','running','completed')`,operator,operator,from,until),
  lookup(`SELECT
    (SELECT count(*) FROM vehicles WHERE operator_id=? AND status='active') AS activeVehicles,
    (SELECT count(DISTINCT v.id) FROM vehicles v JOIN standard_vehicle_slots s ON s.vehicle_id=v.id
      WHERE v.operator_id=? AND v.status='active' AND s.active=1 AND s.starts_at<? AND s.ends_at>?) AS vehiclesCommitted,
    (SELECT count(*) FROM premium_employees WHERE operator_id=? AND status='active') AS activeEmployees,
    (SELECT count(DISTINCT employee_id) FROM premium_shifts WHERE operator_id=? AND status IN('scheduled','active','completed') AND starts_at<? AND ends_at>?) AS employeesScheduled,
    (SELECT count(DISTINCT employee_id) FROM premium_absences WHERE operator_id=? AND status='active' AND starts_at<? AND ends_at>?) AS employeesAbsent,
    (SELECT count(DISTINCT s.employee_id) FROM premium_shifts s JOIN premium_absences a ON a.employee_id=s.employee_id AND a.operator_id=s.operator_id
      WHERE s.operator_id=? AND s.status IN('scheduled','active') AND a.status='active' AND s.starts_at<? AND s.ends_at>? AND
        max(s.starts_at,a.starts_at,?)<min(s.ends_at,a.ends_at,?)) AS shiftConflicts`,operator,operator,end,start,operator,operator,end,start,
    operator,end,start,operator,end,start,start,end),
  lookup(`SELECT
   (SELECT count(*) FROM premium_maintenance WHERE operator_id=? AND status='open' AND starts_at<?) AS maintenanceOpen,
   (SELECT count(*) FROM premium_component_plans p LEFT JOIN premium_vehicle_profiles v ON v.vehicle_id=p.vehicle_id
      WHERE p.operator_id=? AND ((p.due_on IS NOT NULL AND p.due_on<=?) OR (p.due_km IS NOT NULL AND v.odometer_km>=p.due_km))) AS maintenanceDue,
   (SELECT count(*) FROM standard_trip_reports WHERE operator_id=? AND kind='incident' AND status='open' AND created_at<?) AS incidentsOpen,
   (SELECT count(*) FROM standard_tracking WHERE operator_id=? AND mode='operations' AND finished_at>=? AND finished_at<? AND service_status='completed') AS tripsFinished`,
    operator,end,operator,day,operator,end,operator,start,end)
 ];
 if(finance)queries.push(lookup(`SELECT
   (SELECT coalesce(sum(amount_cents),0) FROM (${servicesSQL}) WHERE service_at>=? AND service_at<? AND status IN('confirmed','running','completed')) AS confirmedRevenueCents,
   (SELECT coalesce(sum(amount_cents),0) FROM premium_expenses WHERE operator_id=? AND incurred_on=? AND status='posted') AS postedExpenseCents,
   (SELECT count(*) FROM settlements WHERE operator_id=? AND period_start<=? AND period_end>=? AND status IN('approved','paid')) AS approvedSettlements`,
   operator,operator,from,until,operator,day,operator,day,day));
 const [departures,sales,team,work,financial]=(await db.batch(queries)).map(result=>result.results[0]);
 const facts={departures,sales,team,work};
 const estimates={sharedOccupancy:departures.seats?Math.round(departures.occupied*10000/departures.seats)/100:null};
 if(financial){
  facts.finance={...financial,currency:'USD',simulated:true};
  estimates.referenceResultCents=financial.confirmedRevenueCents-financial.postedExpenseCents;
 }
 const signals=[
  ['driver_missing',departures.withoutDriver,'Revisar las asignaciones de conductor de las salidas del día.'],
  ['shift_conflict',team.shiftConflicts,'Revisar los turnos que coinciden con ausencias registradas.'],
  ['maintenance_due',work.maintenanceDue,'Revisar el mantenimiento preventivo que alcanzó su fecha o kilometraje.'],
  ['open_incident',work.incidentsOpen,'Revisar las incidencias operativas todavía abiertas.'],
  ['full_departure',departures.full,'Revisar demanda y capacidad para una salida futura.']
 ];
 return {day,generatedAt:new Date(now).toISOString(),timezone:'America/Guayaquil',source:'D1',facts,estimates,
  unavailable:[...(!departures.seats?['sharedOccupancy']:[]),...(!finance?['finance']:[])],
  recommendations:signals.filter(([,count])=>count>0).map(([code,count,action])=>({code,count,action}))};
}
