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
  if(current.level==='super_premium'&&access.role==='owner')await agents(body,operator,load);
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

async function agents(body,operator,load){
 const {agents:list,proposals}=await api(route+'agents?operatorId='+encodeURIComponent(operator));
 if($('operator').value!==operator)return;
 const panel=node('details',''),form=node('form',''),name=node('input',''),finance=node('input','');
 panel.open=!!window.location.hash&&window.location.hash==='#agents';
 name.required=true;name.maxLength=80;finance.type='checkbox';
 panel.append(node('summary','Agentes de IA · Super Premium'),form);
 form.append(change('Nombre del agente',name),change('Autorizar lectura financiera',finance),node('button','Vincular agente'));
 form.onsubmit=event=>{event.preventDefault();run(async()=>{
  const secret=Array.from(crypto.getRandomValues(new Uint8Array(32)),byte=>byte.toString(16).padStart(2,'0')).join('');
  const {id}=await post(route+'agents',{label:name.value,finance:finance.checked,secret});
  await load();
  const input=node('input','');input.readOnly=true;input.value=id+'.'+secret;
  body.prepend(change('Credencial del agente. Cópiala ahora.',input),node('p','Herramientas: '+location.origin+'/standard-api/api/premium/agent-tools'));
  input.select();
 });};
 for(const agent of list){
  const row=node('p',agent.label+(!agent.active?' · Revocado':agent.last_seen_at?' · Conectado':' · Pendiente de conexión'));
  if(agent.active){
   const action=node('button','Revocar acceso');action.type='button';
   action.onclick=()=>run(async()=>{await post(route+'agent-revoke',{id:agent.id});await load();});
   row.append(action);
  }
  panel.append(row);
 }
 for(const proposal of proposals){
  const row=node('p',proposal.agent+' solicita revisar el informe del '+proposal.day);
  for(const [decision,label] of [['approved','Confirmar revisión'],['dismissed','Descartar']]){
   const action=node('button',label);action.type='button';
   action.onclick=()=>run(async()=>{await post(route+'agent-decision',{id:proposal.id,decision,confirm:true});await load();});
   row.append(action);
  }
  panel.append(row);
 }
 body.append(panel);
}
