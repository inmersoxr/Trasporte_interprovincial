const date=value=>value?new Date(value).toLocaleString('es-EC',{timeZone:'America/Guayaquil'}):'Sin registro';
export async function serviceExecution({api,operatorId,kind,id,action,edit=()=>{}}){
 const query=new URLSearchParams({operatorId,kind,id}),context=await api('/operations/execution?'+query),start=action==='start',view=action==='view',previous=context.execution;
 if(!document.querySelector('link[data-execution-style]')){const css=document.createElement('link');css.rel='stylesheet';css.href='/standard/execution-dialog.css';css.dataset.executionStyle='';document.head.append(css);}
 const dialog=document.createElement('dialog');dialog.className='execution-dialog';dialog.setAttribute('aria-label',view?'Registro del viaje':start?'Preparar e iniciar viaje':'Finalizar viaje');
 const form=document.createElement('form');form.innerHTML='<div class="execution-heading"><h2></h2><button type="button" data-close aria-label="Cerrar registro">×</button></div><p data-vehicle></p><p data-help></p><div class="execution-history"></div><div data-fields><label data-reading>Odómetro <input name="km" type="number" step="1" min="0" max="10000000" inputmode="numeric" required></label><label class="execution-check"><input name="unavailable" type="checkbox"> No puedo leer el odómetro</label><label data-reason hidden>Motivo <textarea name="reason" minlength="5" maxlength="240" rows="3" disabled></textarea></label><label class="execution-check" data-prepared><input name="prepared" type="checkbox" required> Confirmo la unidad asignada y que está preparada para salir.</label></div><p role="alert" aria-live="polite"></p><div class="execution-actions"><button type="button" data-back>Volver</button><button type="submit" class="primary"></button></div>';
 form.querySelector('h2').textContent=view?'Registro del viaje':start?'Preparar e iniciar viaje':'Finalizar viaje';
 form.querySelector('[data-vehicle]').textContent=context.vehicle.model+(context.vehicle.plate?' · '+context.vehicle.plate:'');
 form.querySelector('[data-help]').textContent=view?'Lecturas manuales y horas registradas para este servicio.':start?'Lee el odómetro de la unidad antes de salir. El GPS se activa después, desde el dispositivo que viaja a bordo.':'Lee el odómetro al llegar. Al confirmar se cerrará el seguimiento público y se liberará la unidad.';
 const history=form.querySelector('.execution-history');
 function fact(label,value){const p=document.createElement('p');p.textContent=label+': '+value;history.append(p);}
 if(context.vehicle.odometer_km!==null)fact('Última lectura de la unidad',context.vehicle.odometer_km+' km');
 if(previous){fact('Inicio',date(previous.startedAt));fact('Preparación',previous.preparedAt?'Confirmada al iniciar':'Sin confirmación registrada');fact('Odómetro inicial',previous.initialKm!==null?previous.initialKm+' km':previous.initialNote||'Sin lectura registrada');if(previous.status==='completed'){fact('Llegada',date(previous.finishedAt));fact('Odómetro final',previous.finalKm!==null?previous.finalKm+' km':previous.finalNote||'Sin lectura registrada');if(previous.initialKm!==null&&previous.finalKm!==null)fact('Distancia por odómetro',(previous.finalKm-previous.initialKm)+' km');}}
 history.hidden=!history.childElementCount;
 const km=form.elements.km,reason=form.elements.reason,unavailable=form.elements.unavailable,prepared=form.elements.prepared;
 km.min=String(Math.max(context.vehicle.odometer_km??0,previous?.initialKm??0));
 form.querySelector('[data-prepared]').hidden=!start;prepared.required=start;
 unavailable.onchange=()=>{km.disabled=unavailable.checked;km.required=!unavailable.checked;reason.disabled=!unavailable.checked;reason.required=unavailable.checked;form.querySelector('[data-reason]').hidden=!unavailable.checked;if(unavailable.checked)reason.focus();else km.focus();};
 const submit=form.querySelector('[type=submit]');submit.textContent=start?'Confirmar e iniciar':'Confirmar llegada';submit.hidden=view;form.querySelector('[data-fields]').hidden=view;
 dialog.append(form);document.body.append(dialog);edit(true);dialog.showModal();let saving=false;
 return new Promise(resolve=>{
  let result=null;const close=()=>{if(!saving)dialog.close();};form.querySelector('[data-close]').onclick=close;form.querySelector('[data-back]').onclick=close;dialog.oncancel=e=>{e.preventDefault();close();};dialog.onclose=()=>{edit(false);dialog.remove();resolve(result);};
  form.onsubmit=async e=>{e.preventDefault();if(view||saving)return;const error=form.querySelector('[role=alert]');error.textContent='';saving=true;form.inert=true;try{result=await api('/operations',{operatorId,kind,id,action,execution:{vehicleId:context.vehicle.id,odometerKm:unavailable.checked?null:Number(km.value),unavailableReason:unavailable.checked?reason.value.trim():undefined,...(start?{prepared:prepared.checked}:{})}});dialog.close();}catch(err){error.textContent=err.message||'Sin confirmación del servidor. Tus datos se conservan para reintentar.';error.scrollIntoView({block:'nearest'});}finally{saving=false;form.inert=false;}};
  (view?form.querySelector('[data-back]'):km).focus();
 });
}
