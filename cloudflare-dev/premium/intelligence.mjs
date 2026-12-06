import {$,api,node,post,run,status} from './app.mjs';

const route='/premium/intelligence/';
const time=minutes=>[Math.floor(minutes/60),minutes%60].map(value=>String(value).padStart(2,'0')).join(':');
const minute=value=>value.split(':').reduce((total,part)=>total*60+Number(part),0);
const change=(label,input)=>{const el=node('label',label);el.append(input);return el;};

function snapshot(data){
 const {departures,sales,team,work,finance}=data.facts,card=node('article','');
 card.append(node('p',data.day+' · America/Guayaquil · '+new Date(data.generatedAt).toLocaleString()),
  node('p',departures.scheduled+' salidas · '+sales.bookings+' reservas · '+sales.passengers+' pasajeros · '+departures.occupied+'/'+departures.seats+' plazas'),
  node('p',team.activeVehicles+' vehículos activos · '+team.employeesScheduled+' personas en turnos · '+work.maintenanceDue+' controles vencidos · '+work.incidentsOpen+' incidencias abiertas'));
 if(finance)card.append(node('p','Ingresos de reservas simuladas: USD '+(finance.confirmedRevenueCents/100).toFixed(2)+
   ' · Gastos registrados: USD '+(finance.postedExpenseCents/100).toFixed(2)));
 if(data.recommendations.length){
  const list=node('ul','');for(const item of data.recommendations)list.append(node('li',item.action+' ('+item.count+')'));card.append(list);
 }
 return card;
}

export function renderIntelligence(access){
 const panel=$('intelligence'),body=$('intelligenceContent'),operator=$('operator').value;
 panel.hidden=!access.canReadIntelligence;
 body.replaceChildren();
 if(panel.hidden)return;
 async function load(){
  const current=await api(route+'context?operatorId='+encodeURIComponent(operator));
  if($('operator').value!==operator)return;
  body.replaceChildren(snapshot(current));
  if(current.level!=='super_premium')return;
  const {preferences,reports}=await api(route+'reports?operatorId='+encodeURIComponent(operator));
  if($('operator').value!==operator)return;
  if(access.canManageIntelligence){
   const form=node('form',''),enable=node('input',''),alerts=node('input',''),morning=node('input',''),evening=node('input','');
   enable.type=alerts.type='checkbox';enable.checked=!!preferences?.enabled;alerts.checked=preferences?.alerts!==0;
   morning.type=evening.type='time';morning.required=evening.required=true;
   morning.value=time(preferences?.morning??360);evening.value=time(preferences?.evening??1200);
   form.append(change('Programar informes diarios',enable),change('Alertas operativas',alerts),
    change('Resumen de la mañana',morning),change('Cierre del día',evening),node('button','Guardar programación'));
   form.onsubmit=event=>{event.preventDefault();run(async()=>{
    await post(route+'preferences',{enabled:enable.checked,alerts:alerts.checked,morning:minute(morning.value),evening:minute(evening.value),revision:preferences?.revision??0});
    await load();status('Programación guardada.');
   });};
   body.append(form);
  }
  for(const report of reports){
   const details=node('details',''),label={morning:'Resumen de la mañana',closing:'Cierre operativo',alert:'Alerta operativa'}[report.kind];
   details.append(node('summary',report.day+' · '+label+(report.acknowledged_at?' · Revisado':'')),snapshot(report.snapshot));
   if(!report.acknowledged_at&&access.canManageIntelligence){
    const action=node('button','Confirmar revisión');action.type='button';
    action.onclick=()=>run(async()=>{await post(route+'review',{id:report.id,confirm:true});await load();});
    details.append(action);
   }
   body.append(details);
  }
 }
 const refresh=()=>load().catch(error=>{if($('operator').value===operator)body.replaceChildren(node('p',error.message));});
 panel.ontoggle=()=>{if(panel.open)refresh();};
 if(panel.open||new URLSearchParams(location.search).has('intelligence')){if(panel.open)refresh();else panel.open=true;}
}
