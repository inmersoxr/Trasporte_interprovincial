// Shared field builders keep individual and grouped template editors consistent.
export function populateScheduleDriver(select,drivers,value){
 for(const driver of drivers||[])select.add(new Option(driver.full_name,driver.id));
 if(![...select.options].some(o=>o.value===value))select.add(new Option('Conductor guardado no disponible: elige otro',value));
 select.value=value;
}
export function mountScheduleTimes(container,{values,name='times',limit=12,onChange=()=>{}}){
 function add(value='',notify=true){
  if(container.children.length>=limit)return;
  const row=document.createElement('div');row.className='schedule-time-row';const label=document.createElement('label');label.textContent='Salida';const input=document.createElement('input');input.type='time';input.name=name;input.required=true;input.value=value;input.dataset.scheduleTime='';label.append(input);row.append(label);
  if(limit>1){const remove=document.createElement('button');remove.type='button';remove.setAttribute('aria-label','Quitar horario');remove.textContent='×';remove.onclick=()=>{if(container.children.length>1){row.remove();onChange();}};row.append(remove);}container.append(row);if(notify)onChange();
 }
 for(const value of values)add(value,false);
 return{add:()=>add(),read:()=>[...container.querySelectorAll('[data-schedule-time]')].map(i=>i.value)};
}
const choice=resource=>resource.driverId===null?'':resource.driverId||'auto';
export function groupScheduleFields(host,{group,drivers,onChange}){
 const template=group.template,records=[];host.className='group-schedule-fields';
 const heading=document.createElement('h3');heading.textContent='Unidades y horarios';host.append(heading);
 const note=document.createElement('p');note.className='market-note';note.textContent='Conservamos recorridos, tarifas y paradas. Abre una unidad si necesitas ajustar sus horarios o conductores.';host.append(note);
 for(const resource of template.resources){
  const source=group.schedules.find(s=>s.vehicle_id===resource.vehicleId&&s.leg==='outbound'),row=document.createElement('details');row.className='group-schedule-row';row.dataset.groupResource=resource.vehicleId;const summary=document.createElement('summary');row.append(summary);const content=document.createElement('div');row.append(content);
  const clockSet=document.createElement('fieldset');clockSet.innerHTML='<legend>Horas de ida</legend>';const clocks=document.createElement('div');clockSet.append(clocks);content.append(clockSet);
  let timeEditor;const refresh=()=>{if(!timeEditor)return;const values=timeEditor.read();summary.textContent=source.vehicle+' · '+(values.length===1?values[0]:values.length+' horarios')+(resource.returnTrip?' · regreso '+content.querySelector('[data-return-time]').value:'');};
  timeEditor=mountScheduleTimes(clocks,{values:resource.times,name:'groupTimes',limit:resource.returnTrip?1:12,onChange:()=>{refresh();onChange();}});
  if(!resource.returnTrip){const add=document.createElement('button');add.type='button';add.textContent='Añadir horario';add.onclick=()=>timeEditor.add();clockSet.append(add);}
  const label=document.createElement('label');label.textContent='Conductor de ida';const driver=document.createElement('select');driver.dataset.groupDriver='';driver.add(new Option('Automático según la fecha','auto'));driver.add(new Option('Sin asignar por ahora',''));populateScheduleDriver(driver,drivers,choice(resource));label.append(driver);content.append(label);
  let backTime=null,backDay=null,backDriver=null;
  if(resource.returnTrip){
   const title=document.createElement('h4');title.textContent='Regreso';content.append(title);
   const clockLabel=document.createElement('label');clockLabel.textContent='Salida del regreso';backTime=document.createElement('input');backTime.type='time';backTime.required=true;backTime.dataset.returnTime='';backTime.value=resource.returnTrip.time;clockLabel.append(backTime);content.append(clockLabel);
   const dayLabel=document.createElement('label');dayLabel.textContent='Día del regreso';backDay=document.createElement('select');backDay.dataset.returnDays='';for(let n=0;n<=7;n++)backDay.add(new Option(n===0?'El mismo día':n===1?'Al día siguiente':n+' días después',String(n)));backDay.value=String(resource.returnTrip.offsetDays);dayLabel.append(backDay);content.append(dayLabel);
   const backLabel=document.createElement('label');backLabel.textContent='Conductor del regreso';backDriver=document.createElement('select');backDriver.dataset.returnDriver='';backDriver.add(new Option('Usar la elección de ida','inherit'));backDriver.add(new Option('Sin asignar por ahora',''));const saved=resource.returnTrip.driverId===null?'':resource.returnTrip.driverId||'inherit';populateScheduleDriver(backDriver,drivers,saved);backLabel.append(backDriver);content.append(backLabel);
  }
  row.addEventListener('input',refresh);row.addEventListener('change',refresh);host.append(row);refresh();records.push({resource,timeEditor,driver,backTime,backDay,backDriver});
 }
 return{read:()=>records.map(({resource,timeEditor,driver,backTime,backDay,backDriver})=>({vehicleId:resource.vehicleId,times:timeEditor.read(),...(driver.value==='auto'?{}:{driverId:driver.value||null}),...(backTime?{returnTrip:{time:backTime.value,offsetDays:Number(backDay.value),...(backDriver.value==='inherit'?{}:{driverId:backDriver.value||null})}}:{})}))};
}
