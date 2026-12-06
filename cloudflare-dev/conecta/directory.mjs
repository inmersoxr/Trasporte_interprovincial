const central = document.documentElement.hasAttribute('data-central');
const root = document.querySelector('#content');
const status = document.querySelector('#status');
const types = {city:'Ciudad',hotel:'Hotel',restaurant:'Restaurante',carrier:'Transportista',agency:'Agencia',shop:'Comercio',attraction:'Atractivo',gad:'GAD'};
const slug = new URLSearchParams(location.search).get('slug');
const base = central ? '/platform-api/api/platform/conecta/' : '/standard-api/api/conecta/';
const el = (tag, text) => Object.assign(document.createElement(tag), {textContent:text ?? ''});
function button(label, fn) {
  const b = el('button', label);
  b.type = 'button';
  b.onclick = async () => {b.disabled=true;try{await fn();}catch(e){status.textContent=e.message;}finally{b.disabled=false;}};
  return b;
}
async function api(path, body) {
  const response = await fetch(base+path,body ? {
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)
  } : {});
  const data = await response.json();
  if (!response.ok) throw Error(data.error || 'Operación no disponible');
  return data;
}
function form(parent, controls, label, submit) {
  const f = el('form');
  for (const [name,title,options,value] of controls) {
    const l = el('label',title);
    const input = el(Array.isArray(options) ? 'select' : options || 'input');
    input.name = name;
    if (Array.isArray(options)) for (const [key,text] of options) input.add(new Option(text,key));
    if (value !== undefined) input.value=value;
    l.append(input);
    f.append(l);
  }
  const send = el('button',label);
  send.type='submit';
  f.append(send);
  let requestId = crypto.randomUUID();
  f.addEventListener('input',()=>requestId=crypto.randomUUID());
  f.onsubmit=async event=>{
    event.preventDefault();
    send.disabled=true;
    try {
      await submit({...Object.fromEntries(new FormData(f)),requestId});
    } catch(error) {status.textContent=error.message;}
    finally {send.disabled=false;}
  };
  parent.append(f);
}
const titleFields = e => [['name','Nombre','input',e?.name],['description','Descripción','textarea',e?.description]];
function itemCard(e, parent) {
  const item=el('article');
  const title=el('h2',e.name);
  if (!central && !slug) {
    const link=el('a',e.name);
    link.href='?'+new URLSearchParams({slug:e.slug});
    title.replaceChildren(link);
  }
  item.append(title,el('p',types[e.kind]+(e.demo?' · Demostración':'')));
  if(e.description)item.append(el('p',e.description));
  parent.append(item);
  return item;
}
async function listing(container, after='') {
  const result=await api('directory?'+new URLSearchParams({after}));
  for(const e of result.items) {
    const card=itemCard(e,container);
    if(!central)continue;
    card.append(el('p','Identificador: '+e.slug),el('p','ID: '+e.id));
    form(card,[...titleFields(e),['source','Procedencia','input',e.source],['attributes','Atributos JSON','textarea',e.attributes],...(e.kind==='carrier'?[['transportOperatorId','ID de operadora de transporte','input',e.transport_operator_id||'']]:[]),['state','Publicación',[['draft','Borrador'],['published','Publicada'],['archived','Archivada']],e.state]],'Guardar ficha',async data=>{
      await api('entity',{...data,attributes:JSON.parse(data.attributes),id:e.id,revision:e.revision});
      await render();
      status.textContent='Ficha actualizada.';
    });
    const relations=el('details');
    relations.append(el('summary','Relacionar con otra ficha'));
    form(relations,[['targetId','ID de la ficha relacionada'],['kind','Relación',[['located_in','Ubicada en'],['promotes','Promueve'],['related_to','Relacionada con']]]],'Guardar relación',async data=>{
      await api('relation',{...data,id:e.id});
      status.textContent='Relación guardada.';
    });
    card.append(relations);
    if(['hotel','restaurant','agency','attraction'].includes(e.kind)){
      const ops=el('details');ops.append(el('summary','Servicios e inventario'));
      ops.addEventListener('toggle',()=>{if(ops.open&&ops.children.length===1)services(ops,e,true).catch(error=>status.textContent=error.message);});
      card.append(ops);
    }
  }
  if(result.next)container.append(button('Cargar más fichas',async ()=>{
    container.lastElementChild.remove();
    await listing(container,result.next);
  }));
}
const money=cents=>new Intl.NumberFormat('es-EC',{style:'currency',currency:'USD'}).format(cents/100);
const states={confirmed:'Confirmada',cancelled:'Cancelada',checked_in:'En atención',completed:'Completada'};
const dateFields=[['start','Inicio (fecha de entrada o fecha/hora ISO UTC)'],['end','Salida (alojamiento)']];
async function bookingList(parent, path) {
  const section=el('details');
  section.append(el('summary',path==='agenda'?'Agenda de mi empresa':'Mi itinerario'));
  const list=el('section');
  section.append(list);
  async function refresh(){
    const {items}=await api(path);
    list.replaceChildren();
    const timeline=[];
    if(path==='itinerary'){
      const sources=[
        ['/standard-api/api/bookings','bookings', trip=>({title:[trip.origin,trip.destination].filter(Boolean).join(' → '),date:trip.service_at,href:'/standard/?'+new URLSearchParams({ticket:trip.id})})],
        ['/standard-api/api/private-requests','requests', trip=>trip.booking?({title:[trip.origin,trip.destination].filter(Boolean).join(' → '),date:trip.booking.service_at,href:'/standard/?'+new URLSearchParams({private:'1',request:trip.id})}):null]
      ];
      const results=await Promise.allSettled(sources.map(async ([url,key,transform])=>{
        const response=await fetch(url);
        if(!response.ok)throw Error('Historial no disponible');
        return ((await response.json())[key]||[]).map(transform).filter(Boolean);
      }));
      for(const result of results){
        if(result.status==='rejected'){
          list.append(el('p','No se pudo cargar una parte del historial de transporte.'));
          continue;
        }
        for(const trip of result.value){
          const article=el('article'),a=el('a','Ver reserva de transporte');
          a.href=trip.href;
          article.append(el('h3',trip.title||'Reserva de transporte'),el('p',trip.date||''),a);
          timeline.push({article,date:trip.date});
        }
      }
    }
    for(const b of items){
      const article=el('article');
      article.append(el('h3',b.establishment+' · '+b.service),el('p',states[b.state]+' · '+b.starts_at+' · '+money(b.total_cents)));
      const actions=b.state==='confirmed'?(path==='agenda'?[['checked_in','Registrar entrada'],['cancelled','Cancelar']]:[['cancelled','Cancelar']]):b.state==='checked_in'&&path==='agenda'?[['completed','Registrar salida']]:[];
      for(const [state,label] of actions)article.append(button(label,async()=>{
        await api('transition',{id:b.id,state,requestId:crypto.randomUUID()});
        await refresh();
      }));
      timeline.push({article,date:b.starts_at});
    }
    timeline.sort((a,b)=>(a.date||'').localeCompare(b.date||''));
    list.append(...timeline.map(item=>item.article));
    if(!timeline.length&&!list.children.length)list.append(el('p','Todavía no hay reservas.'));
  }
  section.addEventListener('toggle',()=>{if(section.open)refresh().catch(e=>list.replaceChildren(el('p',e.message)));});
  parent.append(section);
}
async function roomList(card,entity,item,managed){
  const panel=el('details'), list=el('ul');
  panel.append(el('summary','Habitaciones y limpieza'),list);
  async function refresh(){
    const {items}=await api('rooms?'+new URLSearchParams({entity:entity.id}));
    const rooms=items.filter(room=>room.service_id===item.id);
    list.replaceChildren(...rooms.map(room=>{
      const entry=el('li',room.label+' · '+({ready:'Lista',occupied:'Ocupada',cleaning:'Por limpiar'})[room.state]);
      if(room.state==='cleaning')entry.append(' ',button('Marcar limpia',async()=>{
        await api('room-ready',{id:room.id,requestId:crypto.randomUUID()});
        await refresh();
      }));
      return entry;
    }));
    if(!rooms.length)list.append(el('li','Todavía no hay habitaciones registradas.'));
  }
  panel.addEventListener('toggle',()=>{if(panel.open)refresh().catch(e=>list.replaceChildren(el('li',e.message)));});
  if(managed)form(panel,[['label','Número o nombre de habitación']],'Agregar habitación',async data=>{
    await api('room',{...data,serviceId:item.id});
    await refresh();
  });
  card.append(panel);
}
async function resourceList(parent,entity,managed){
  const types=entity.kind==='restaurant'?[['table','Mesa'],['menu_item','Plato del menú']]:[['guide','Guía']];
  const section=el('details'), list=el('ul');
  section.append(el('summary',entity.kind==='restaurant'?'Mesas y menú':'Guías'),list);
  async function refresh(){
    const {items}=await api('resources?'+new URLSearchParams({entity:entity.id}));
    list.replaceChildren(...items.map(r=>el('li',r.label+(r.price_cents===null?'':' · '+money(r.price_cents)))));
    if(!items.length)list.append(el('li','Todavía no hay recursos registrados.'));
  }
  section.addEventListener('toggle',()=>{if(section.open)refresh().catch(e=>list.replaceChildren(el('li',e.message)));});
  if(managed)form(section,[['kind','Tipo',types],['label','Nombre'],...(entity.kind==='restaurant'?[['priceCents','Precio del plato en centavos']]:[])],'Agregar recurso',async data=>{
    await api('resources',{...data,entityId:entity.id,priceCents:Number(data.priceCents)});
    await refresh();
  });
  parent.append(section);
}
async function services(parent,entity,managed,canOperate=managed){
  const {items,slots}=await api('services?'+new URLSearchParams({entity:entity.id}));
  if(canOperate&&['restaurant','agency'].includes(entity.kind))await resourceList(parent,entity,managed);
  if(!items.length&&!managed)return;
  const section=el('section');
  section.append(el('h2','Servicios'));
  if(managed && ['hotel','restaurant','agency','attraction'].includes(entity.kind)) {
    form(section,[['name','Nombre del servicio'],['priceCents','Precio en centavos de dólar']],'Crear servicio',async data=>{
      await api('service',{...data,entityId:entity.id,priceCents:Number(data.priceCents)});
      await render();
    });
  }
  for(const item of items){
    const card=el('article');
    card.append(el('h3',item.name),el('p',money(item.price_cents)+(item.kind==='room'?' por habitación y noche':' por plaza')));
    if(item.kind==='room'&&canOperate)await roomList(card,entity,item,managed);
    const serviceSlots=slots.filter(slot=>slot.service_id===item.id);
    const dates=serviceSlots.filter(slot=>slot.available>0);
    if(central&&serviceSlots.length){
      const inventory=el('ul');
      for (const slot of serviceSlots.slice(0,8))inventory.append(el('li',slot.starts_at+' · '+(slot.available===0?'Agotado':slot.available+' disponibles')+' · '+slot.reserved+' de '+slot.capacity+' reservados'));
      card.append(inventory);
    }
    if(dates.length)card.append(el('p','Próxima disponibilidad: '+dates.slice(0,4).map(slot=>slot.starts_at+' ('+slot.available+')').join(', ')));
    if(managed){
      form(card,[...dateFields,['capacity','Capacidad por noche o turno']],'Guardar disponibilidad',async data=>{
        await api('slot',{...data,serviceId:item.id,capacity:Number(data.capacity)});
        await render();
      });
    }
    if(dates.length){
      const available=dates.map(slot=>[slot.starts_at,slot.starts_at+' · '+slot.available+' disponibles']);
      const when=[['start',item.kind==='room'?'Entrada':'Horario',available],...(item.kind==='room'?[['end','Salida (AAAA-MM-DD)']]:[])];
      form(card,[...when,['quantity',item.kind==='room'?'Habitaciones':'Plazas','input','1']],'Confirmar reserva con pago simulado',async data=>{
        const length=item.kind==='room'?(Date.parse(data.end)-Date.parse(data.start))/86400000:1;
        if(!Number.isInteger(length)||length<1||length>30)throw Error('Revisa la duración de la reserva.');
        await api('booking',{...data,serviceId:item.id,quantity:Number(data.quantity),totalCents:length*item.price_cents*Number(data.quantity)});
        status.textContent='Reserva confirmada. Puedes verla en Mis reservas.';
        await render();
      });
    }
    section.append(card);
  }
  parent.append(section);
}
async function render() {
  root.replaceChildren();
  if (central) {
    const create=el('details');
    create.append(el('summary','Crear ficha'));
    form(create,[['kind','Tipo',Object.entries(types)],['slug','Identificador público'],...titleFields(),['source','Procedencia']],'Crear borrador',async data=>{
      await api('entity',data);
      await render();
      status.textContent='Borrador creado.';
    });
    const importBox=el('details');
    importBox.append(el('summary','Importar fichas JSON'),el('p','Cada registro incluye slug, kind, name y, opcionalmente, description, source y attributes.'));
    form(importBox,[['items','Lote JSON','textarea'],['action','Acción',[['preview','Revisar lote'],['save','Importar borradores']]]],'Procesar lote',async data=>{
      const result=await api('import',{items:JSON.parse(data.items),preview:data.action==='preview',requestId:data.requestId});
      if(data.action==='preview')status.textContent=result.count+' fichas. Duplicados: '+(result.duplicates.join(', ')||'ninguno');
      else {await render();status.textContent='Lote importado.';}
    });
    root.append(create,importBox);
    const claims=await api('claims');
    const queue=el('details');
    queue.append(el('summary','Reclamaciones pendientes ('+claims.items.length+')'));
    for(const claim of claims.items) {
      const card=el('article');
      card.append(el('h3',claim.name+' · '+claim.display_name),el('p',claim.evidence));
      for(const [state,label] of [['approved','Aprobar titularidad'],['rejected','Rechazar solicitud']])card.append(button(label,async()=>{
        await api('review',{id:claim.id,state,requestId:crypto.randomUUID()});
        await render();
      }));
      queue.append(card);
    }
    root.append(queue);
  }
  if(!central) await bookingList(root,'itinerary');
  if(!central && slug) {
    const {entity,related}=await api('directory?'+new URLSearchParams({slug}));
    const back=el('a','Volver al directorio');back.href='./';root.append(back);
    const card=itemCard(entity,root);
    if(entity.kind==='city') {
      const travel=el('a','Buscar transporte');travel.href='/standard/';card.append(travel);
    }
    if(related.length){
      root.append(el('h2','Fichas relacionadas'));
      for(const e of related){const a=el('a',e.name);a.href='?'+new URLSearchParams({slug:e.slug});const p=el('p');p.append(a);root.append(p);}
    }
    if(!['city','gad'].includes(entity.kind)) {
      const claim=el('details');
      claim.append(el('summary','Solicitar gestión de esta ficha'));
      const profile=await api('profile?'+new URLSearchParams({slug})).catch(()=>null);
      if(profile?.profile){
        claim.querySelector('summary').textContent='Administrar ficha';
        form(claim,titleFields(entity),'Guardar ficha',async data=>{
          await api('profile',{...data,id:entity.id,revision:profile.profile.revision});
          await render();
          status.textContent='Ficha actualizada.';
        });
      } else if(profile?.companies.length) {
        form(claim,[['operatorId','Empresa',profile.companies.map(o=>[o.id,o.display_name])],['evidence','Referencia de verificación','textarea']],'Enviar a revisión',async data=>{
          await api('claim',{...data,id:entity.id});status.textContent='Solicitud enviada a revisión.';
        });
      } else {
        claim.append(el('p','Entra con una cuenta titular de una empresa de RutasEC para enviar una solicitud.'));
      }
      root.append(claim);
      await services(root,entity,!!profile?.profile,!!profile?.serviceAccess);
      if(profile?.serviceAccess)await bookingList(root,'agenda');
    }
    return;
  }
  const container=el('section');
  root.append(container);
  await listing(container);
}
render().catch(error=>status.textContent=error.message);
