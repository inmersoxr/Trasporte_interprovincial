// Optional multi-unit mode stays inside the existing Unit step.
export function mountProgramUnits(form,{vehicles,drivers}){
 const host=document.createElement('section');host.className='program-units';host.hidden=true;
 host.innerHTML='<label class="return-trip-toggle"><input type="checkbox" id="programMultiple">Programar varias unidades</label><div data-program-units hidden><p class="market-note">Mismo recorrido y tarifa. Elige la salida de cada unidad; la duración se conserva.</p><div data-unit-rows></div><label>Añadir otra unidad<select class="form-input" data-add-unit><option value="">Seleccionar vehículo</option></select></label></div>';
 form.querySelector('[data-trip-assignment]').append(host);
 const checkbox=host.querySelector('input'),panel=host.querySelector('[data-program-units]'),list=host.querySelector('[data-unit-rows]'),add=host.querySelector('[data-add-unit]'),main=form.querySelector('#savedVehicle'),entries=new Map();let step=0;
 const recurring=()=>form.querySelector('[name=tripFrequency]:checked')?.value!=='once';
 const active=()=>recurring()&&checkbox.checked;
 function ensure(id){if(id&&!entries.has(id))entries.set(id,{time:form.querySelector('#marketTime').value,driverId:form.querySelector('#tripDriver').value});}
 function render(){
  if(active())ensure(main.value);list.replaceChildren();add.replaceChildren(new Option('Seleccionar vehículo',''));
  for(const vehicle of vehicles){
   if(!entries.has(vehicle.id)){add.add(new Option(vehicle.model,vehicle.id));continue;}
   const value=entries.get(vehicle.id),row=document.createElement('fieldset');row.dataset.programVehicle=vehicle.id;
   const legend=document.createElement('legend');legend.textContent=vehicle.model+' · '+vehicle.capacity+' plazas';row.append(legend);
   const label=document.createElement('label');label.textContent='Hora de salida';const time=document.createElement('input');time.type='time';time.className='form-input';time.required=true;time.value=value.time;time.dataset.unitTime='';time.oninput=()=>value.time=time.value;label.append(time);row.append(label);
   const driverLabel=document.createElement('label');driverLabel.textContent='Conductor';const select=document.createElement('select');select.className='form-input';select.dataset.unitDriver='';select.add(new Option('Automático según la fecha','auto'));select.add(new Option('Sin asignar por ahora',''));for(const driver of drivers)select.add(new Option(driver.full_name,driver.id));select.value=value.driverId;select.onchange=()=>value.driverId=select.value;driverLabel.append(select);row.append(driverLabel);
   if(vehicle.id!==main.value){const remove=document.createElement('button');remove.type='button';remove.textContent='Quitar '+vehicle.model;remove.onclick=()=>{entries.delete(vehicle.id);render();};row.append(remove);}
   list.append(row);
  }
  sync();
 }
 function sync(){const primaryDriver=form.querySelector('#tripDriver')?.closest('label');if(primaryDriver&&drivers.length){primaryDriver.hidden=active();const hint=primaryDriver.nextElementSibling;if(hint?.classList.contains('market-note'))hint.hidden=active();}const show=recurring()&&vehicles.length>1;host.hidden=!show;checkbox.disabled=!show||step!==1;panel.hidden=!active();for(const control of panel.querySelectorAll('input,select,button'))control.disabled=!active()||step!==1;}
 checkbox.onchange=()=>{ensure(main.value);render();};add.onchange=()=>{ensure(add.value);render();};main.addEventListener('change',()=>{if(active()){ensure(main.value);render();}});
 form.addEventListener('change',e=>{if(e.target.name==='tripFrequency')sync();});form.addEventListener('rutasec:trip-step',e=>{step=e.detail.step;sync();});
 return{read(){if(!active())return null;if(!main.value)throw Error('Selecciona una unidad registrada antes de programar varias.');ensure(main.value);const resources=[...entries].map(([vehicleId,v])=>{if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(v.time))throw Error('Completa el horario de cada unidad.');return{vehicleId,times:[v.time],...(v.driverId==='auto'?{}:{driverId:v.driverId||null})};});return resources;}};
}
export function programReview(root,preview,formatDate){
 root.replaceChildren();root.classList.add('paired-trip-review');root.closest('dialog').classList.remove('paired-publication');root.closest('dialog').classList.add('program-publication');root.closest('dialog').querySelector('#confirmPublish').textContent='Publicar programación';
 for(const unit of preview.units){const li=document.createElement('li'),title=document.createElement('strong'),detail=document.createElement('p'),driver=document.createElement('p');title.textContent=unit.vehicle+' · '+unit.capacity+' plazas';detail.textContent=unit.plan.times.join(', ')+' · '+unit.plan.departures.length+' salidas · '+formatDate(unit.plan.departures[0].departAt)+' a '+formatDate(unit.plan.departures.at(-1).departAt);driver.textContent=[...new Set(unit.drivers.map(d=>d.driverName||'Sin conductor asignado'))].join(' · ');li.append(title,detail,driver);root.append(li);}
}
