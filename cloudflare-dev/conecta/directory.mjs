const central = document.documentElement.hasAttribute('data-central');
const root = document.querySelector('#content');
const status = document.querySelector('#status');
const types = {city:'Ciudad',hotel:'Hotel',restaurant:'Restaurante',carrier:'Transportista',agency:'Agencia',shop:'Comercio',attraction:'Atractivo',gad:'GAD'};
const query = new URLSearchParams(location.search);
const slug = query.get('slug');
const base = central ? '/platform-api/api/platform/conecta/' : '/standard-api/api/conecta/';
const el = (tag, text) => Object.assign(document.createElement(tag), {textContent:text ?? ''});
function button(label, fn) {
  const b = el('button', label);
  b.type = 'button';
  b.onclick = async () => {b.disabled=true;try{await fn();}catch(e){status.textContent=e.message;}finally{b.disabled=false;}};
  return b;
}
async function api(path, body) {
  if(!central&&body&&['booking','buy-package','product-buy'].includes(path)&&body.channel!=='counter'){
    try{
      const touch=sessionStorage.getItem('conecta-ad-touch');
      if(touch)body={...body,adTouch:touch};
    }catch{}
  }
  const response = await fetch(base+path,body ? {
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)
  } : {});
  const data = await response.json();
  if (!response.ok) throw Error(data.error || 'Operación no disponible');
  return data;
}
function form(parent, controls, label, submit) {
  const f = el('form');
  for (const [name,title,options,value,inputType] of controls) {
    const l = el('label',title);
    const input = el(Array.isArray(options) ? 'select' : options || 'input');
    input.name = name;
    if(inputType)input.type=inputType;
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
function importItems(value, mapping) {
  const source=value.trim();
  if(source.startsWith('['))return JSON.parse(source);
  const separator=source.split(/\r?\n/,1)[0].includes(';')?';':',';
  const records=[]; let row=[],field='',quoted=false;
  for(let i=0;i<source.length;i++){
    const ch=source[i];
    if(ch==='"'){
      if(quoted&&source[i+1]==='"'){field+='"';i++;}
      else quoted=!quoted;
    }else if(!quoted&&(ch===separator||ch==='\n')){
      row.push(field.trim());field='';
      if(ch==='\n'){records.push(row);row=[];}
    }else field+=ch;
  }
  if(quoted)throw Error('El CSV contiene comillas sin cerrar.');
  records.push([...row,field.trim()]);
  const headers=records.shift();
  const names=JSON.parse(mapping||'{}');
  const columns=['kind','slug','name','description','source'];
  for(const key of columns.slice(0,3)){
    if(!headers.includes(names[key]||key))throw Error('El CSV requiere la columna '+(names[key]||key));
  }
  return records.filter(cells=>cells.some(Boolean)).map(cells=>{
    if(cells.length!==headers.length)throw Error('Revisa los separadores en las filas del CSV.');
    return Object.fromEntries(columns.map(key=>[key,cells[headers.indexOf(names[key]||key)]||'']));
  });
}
function homeAds(parent){
  const panel=el('details'),body=el('div');
  panel.append(el('summary','Publicidad de la portada'),body);
  async function refresh(){
    const {items}=await api('home-ads');
    body.replaceChildren();
    const editor=(container,ad={})=>{
      const states=[['draft','Borrador'],['published','Publicado'],['archived','Retirado']];
      form(container,[
        ['title','Título del anuncio','input',ad.title],['actionLabel','Texto del enlace','input',ad.action_label||'Ver oferta'],
        ['targetKind','Tipo de destino',[['place','Ficha'],['package','Paquete'],['url','Enlace']],ad.target_kind||'place'],
        ['targetValue','Identificador de ficha, ID de paquete o URL HTTPS','input',ad.target_value],
        ['imageUrl','Imagen opcional (ruta de assets o URL HTTPS)','input',ad.image_url],
        ['startsOn','Visible desde (opcional)','input',ad.starts_on||'','date'],['endsOn','Visible hasta (opcional)','input',ad.ends_on||'','date'],
        ['priority','Prioridad de 0 a 100','input',ad.priority??50,'number'],['state','Estado',states,ad.state||'draft']
      ],ad.id?'Actualizar anuncio':'Guardar anuncio',async data=>{
        await api('home-ads',{...data,id:ad.id,revision:ad.revision,priority:Number(data.priority)});
        await refresh();status.textContent='Anuncio guardado.';
      });
    };
    const create=el('details');create.append(el('summary','Crear anuncio'));editor(create);body.append(create);
    for(const ad of items){
      const card=el('details');
      card.append(el('summary',ad.title+' · '+({draft:'Borrador',published:'Publicado',archived:'Retirado'})[ad.state]));
      card.append(el('p',ad.impressions+' impresiones · '+ad.clicks+' clics · '+ad.conversions+' compras atribuidas'));
      editor(card,ad);body.append(card);
    }
  }
  panel.addEventListener('toggle',()=>{if(panel.open)refresh().catch(error=>body.replaceChildren(el('p',error.message)));});
  parent.append(panel);
}
async function promotions(parent,entity) {
  const {items}=await api('campaigns'+(entity?'?'+new URLSearchParams({entity:entity.id}):''));
  if(!items.length)return;
  const section=el('section');
  section.className='promotions';
  section.append(el('h2','Destacados'));
  for(const promo of items){
    const card=el('article'),link=el('a','Explorar '+promo.name);
    link.href='/conecta/?'+new URLSearchParams({slug:promo.slug});
    card.append(el('h3',promo.title),el('p',promo.description),link);
    section.append(card);
  }
  parent.append(section);
}
function gadPanel(parent,entity,profile){
  if(!profile?.profile)return;
  const section=el('details'),content=el('div');
  section.append(el('summary','Gestión territorial'),content);
  async function refresh(){
    const {targets,campaigns,metrics,transport}=await api('territory?'+new URLSearchParams({entity:entity.id}));
    content.replaceChildren(el('p',metrics.fiches+' fichas publicadas · '+metrics.bookings+' reservas · '+metrics.completed+' completadas en 30 días'));
    if(transport)content.append(el('p',transport.departures+' salidas publicadas · '+transport.tickets+' boletos · '+transport.productSales+' ventas de comercios'));
    form(content,titleFields(entity),'Actualizar ficha de GAD',async data=>{
      await api('profile',{...data,id:entity.id,revision:profile.profile.revision});await render();
    });
    const decision={pending:'En revisión',published:'Publicada',rejected:'Rechazada',withdrawn:'Retirada'};
    for(const item of campaigns)content.append(el('p',item.title+' · '+item.target+' · '+decision[item.state]));
    if(targets.length)form(content,[
      ['targetId','Ficha a promocionar',targets.map(t=>[t.id,t.name])],['title','Título'],['description','Descripción','textarea'],
      ['start','Inicio','input',undefined,'date'],['end','Fin','input',undefined,'date']
    ],'Enviar campaña a revisión',async data=>{
      await api('campaign',{...data,gadId:entity.id});await refresh();
    });
  }
  section.addEventListener('toggle',()=>{if(section.open)refresh().catch(error=>content.replaceChildren(el('p',error.message)));});
  parent.append(section);
}
function moderation(parent){
  const section=el('details'),content=el('div');
  section.append(el('summary','Moderar campañas y reseñas'),content);
  async function refresh(){
    const {campaigns,reviews}=await api('moderation');
    content.replaceChildren();
    for(const [kind,items] of [['campaign',campaigns],['review',reviews]]){
      for(const item of items){
        const card=el('article');
        card.append(el('h3',item.title||item.target),el('p',item.description||item.score+' / 5 · '+item.comment));
        for(const [state,label] of item.state==='pending'?[['published','Publicar'],['rejected','Rechazar']]:[['withdrawn','Retirar']]){
          card.append(button(label,async()=>{await api('moderate',{kind,id:item.id,state,requestId:crypto.randomUUID()});await refresh();}));
        }
        content.append(card);
      }
    }
    if(!content.children.length)content.append(el('p','Sin campañas ni reseñas para moderar.'));
  }
  section.addEventListener('toggle',()=>{if(section.open)refresh().catch(error=>content.replaceChildren(el('p',error.message)));});
  parent.append(section);
}
async function reviews(parent,entity){
  const {items}=await api('reviews?'+new URLSearchParams({entity:entity.id}));
  if(!items.length)return;
  const section=el('section');
  section.append(el('h2','Reseñas de reservas verificadas'));
  for(const item of items) section.append(el('p',item.score+' / 5 · '+item.comment));
  parent.append(section);
}
function placeMap(parent,city,related) {
  const valid=coords=>Array.isArray(coords)&&coords.length===2&&coords.every(Number.isFinite)&&
    Math.abs(coords[0])<=90&&Math.abs(coords[1])<=180;
  const points=[city,...related].map(entity=>({entity,coords:JSON.parse(entity.attributes||'{}').coords})).filter(point=>valid(point.coords));
  if(!points.length||!window.L)return;
  const panel=el('details'),canvas=el('div');
  canvas.className='conecta-map';
  canvas.setAttribute('aria-label','Ubicaciones del destino');
  panel.append(el('summary','Mapa del destino'),canvas);
  let map;
  panel.addEventListener('toggle',()=>{
    if(!panel.open)return;
    if(map){map.invalidateSize();return;}
    const L=window.L;
    map=L.map(canvas,{scrollWheelZoom:false}).setView(points[0].coords,13);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
      attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',maxZoom:19
    }).addTo(map);
    for(const point of points){
      const link=el('a',point.entity.name);link.href=placeURL(point.entity);
      L.circleMarker(point.coords,{color:'#965900',radius:9,fillOpacity:0.8}).addTo(map).bindPopup(link);
    }
    if(points.length>1)map.fitBounds(points.map(point=>point.coords),{padding:[20,20],maxZoom:15});
  });
  parent.append(panel);
}
function couponPanel(parent,entity){
  const section=el('details'),body=el('div');
  section.append(el('summary','Cupones de mi empresa'),body);
  async function refresh(){
    const {items}=await api('coupons?'+new URLSearchParams({entity:entity.id}));
    body.replaceChildren();
    for(const coupon of items){
      const row=el('p',coupon.code+' · '+coupon.percent+' % · '+coupon.uses+'/'+coupon.use_limit+' usos · hasta '+coupon.ends_on);
      if(coupon.active)row.append(button('Desactivar',async()=>{
        await api('coupon',{id:coupon.id,entityId:entity.id,active:false,requestId:crypto.randomUUID()});await refresh();
      }));
      body.append(row);
    }
    form(body,[['code','Código'],['percent','Descuento porcentual','input',undefined,'number'],['end','Válido hasta','input',undefined,'date'],
      ['limit','Usos máximos','input',undefined,'number']],'Crear cupón',async data=>{
      await api('coupon',{...data,entityId:entity.id,percent:Number(data.percent),limit:Number(data.limit)});await refresh();
    });
  }
  section.addEventListener('toggle',()=>{if(section.open)refresh().catch(error=>body.replaceChildren(el('p',error.message)));});
  parent.append(section);
}
function picture(entity) {
  const attrs=JSON.parse(entity.attributes||'{}');
  const defaults={banos:'/assets/conecta/banos.webp',manta:'/assets/manta-cinematic.webp',cuenca:'/assets/cuenca-cinematic.webp'};
  const fallback=entity.demo&&['hotel','restaurant'].includes(entity.kind)?'/assets/conecta/'+entity.kind+'.webp':'';
  return /^\/assets\/[a-zA-Z0-9_\/-]+\.(webp|png|jpeg|jpg)$/.test(attrs.photo||'')?attrs.photo:defaults[entity.slug]||fallback;
}
const placeURL=entity=>'/conecta/?'+new URLSearchParams({slug:entity.slug});
const titleFields = e => [['name','Nombre','input',e?.name],['description','Descripción','textarea',e?.description]];
function itemCard(e, parent) {
  const item=el('article');
  const title=el('h2',e.name);
  if (!central && slug!==e.slug) {
    const link=el('a',e.name);
    link.href=placeURL(e);
    title.replaceChildren(link);
  }
  const photo=!central&&picture(e);
  if(photo){
    const image=el('img');
    image.src=photo;image.alt=e.name;image.loading='lazy';
    item.append(image);
  }
  item.append(title,el('p',types[e.kind]+(e.demo?' · Demostración':'')));
  const coords=JSON.parse(e.attributes||'{}').coords;
  if(!central&&slug===e.slug&&Array.isArray(coords)&&coords.length===2&&coords.every(Number.isFinite)){
    const link=el('a','Ver ubicación en el mapa');
    link.href='https://www.openstreetmap.org/?'+new URLSearchParams({mlat:coords[0],mlon:coords[1]})+'#map=14/'+coords.join('/');
    item.append(link);
  }
  if(e.description)item.append(el('p',e.description));
  parent.append(item);
  return item;
}
function comparePlaces(parent,places){
  const candidates=places.filter(item=>['hotel','restaurant','agency','attraction'].includes(item.kind));
  if(candidates.length<2)return;
  const panel=el('details'),result=el('div');
  panel.append(el('summary','Comparar establecimientos'));
  const options=[['','Selecciona una ficha'],...candidates.map(place=>[place.id,place.name])];
  form(panel,[['first','Primera ficha',options],['second','Segunda ficha',options]],'Comparar disponibilidad',async data=>{
    if(!data.first||!data.second||data.first===data.second)throw Error('Elige dos establecimientos diferentes.');
    const offers=await Promise.all([data.first,data.second].map(async id=>{
      const place=candidates.find(item=>item.id===id);
      const {items,slots}=await api('services?'+new URLSearchParams({entity:id}));
      const card=el('article'),link=el('a',place.name),title=el('h3');
      link.href=placeURL(place);title.append(link);card.append(title);
      for(const item of items){
        const slot=slots.find(x=>x.service_id===item.id&&x.available>0);
        card.append(el('p',item.name+' · '+money(item.price_cents)+' · '+(slot?schedule(slot.starts_at)+' · '+slot.available+' disponibles':'Sin fechas con cupo')));
      }
      if(!items.length)card.append(el('p','Servicios por publicar.'));
      return card;
    }));
    result.replaceChildren(...offers);
  });
  result.className='directory-grid';
  panel.append(result);parent.append(panel);
}
async function listing(container, after='',kind='') {
  const result=await api('directory?'+new URLSearchParams({after,kind}));
  for(const e of result.items) {
    const card=itemCard(e,container);
    if(!central)continue;
    card.append(el('p','Identificador: '+e.slug),el('p','ID: '+e.id));
    form(card,[...titleFields(e),['source','Procedencia','input',e.source],['attributes','Atributos JSON','textarea',e.attributes],...(e.kind==='agency'?[['agencyOrigin','Operación',[['external','Agencia externa'],['conecta','Agencia de CONECTA']],e.operated_by_conecta?'conecta':'external']]:[]),...(e.kind==='carrier'?[['transportOperatorId','ID de operadora de transporte','input',e.transport_operator_id||'']]:[]),['state','Publicación',[['draft','Borrador'],['published','Publicada'],['archived','Archivada']],e.state]],'Guardar ficha',async data=>{
      await api('entity',{...data,attributes:JSON.parse(data.attributes),operatedByConecta:data.agencyOrigin==='conecta',id:e.id,revision:e.revision});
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
    if(e.kind==='shop')shopWorkspace(card,e,true);
    if(e.source==='Piloto ficticio CONECTA'&&e.operator_id)card.append(button('Habilitar gestión con mi cuenta',async()=>{
      await api('demo-manage',{id:e.id,requestId:crypto.randomUUID()});
      status.textContent='Acceso guardado. Entra con esta cuenta en la app y abre Mis empresas.';
    }));
    if(e.kind==='gad')form(card,[['operatorId','ID de la organización delegada','input',e.operator_id||'']], 'Guardar delegación territorial',async data=>{
      await api('delegate-territory',{...data,id:e.id,revision:e.revision});
      await render();
    });
    if(['hotel','restaurant','agency','attraction'].includes(e.kind)){
      const ops=el('details');ops.append(el('summary','Servicios e inventario'));
      ops.addEventListener('toggle',()=>{if(ops.open&&ops.children.length===1)services(ops,e,true).catch(error=>status.textContent=error.message);});
      card.append(ops);
    }
  }
  if(result.next)container.append(button('Cargar más fichas',async ()=>{
    container.lastElementChild.remove();
    await listing(container,result.next,kind);
  }));
}
const money=cents=>new Intl.NumberFormat('es-EC',{style:'currency',currency:'USD'}).format(cents/100);
const states={confirmed:'Confirmada',cancelled:'Cancelada',checked_in:'En atención',completed:'Completada'};
const dateFields=kind=>kind==='room'?
  [['start','Entrada','input',undefined,'date'],['end','Salida','input',undefined,'date']]:
  [['start','Fecha y hora de Ecuador continental','input',undefined,'datetime-local']];
const scheduleFormat=new Intl.DateTimeFormat('es-EC',{dateStyle:'medium',timeStyle:'short',timeZone:'America/Guayaquil'});
function schedule(value){
  if(!value||value.length===10)return value||'';
  return scheduleFormat.format(new Date(value));
}
async function bookingList(parent,path,entity) {
  const section=el('details');
  section.append(el('summary',path==='agenda'?'Agenda de mi empresa':'Mi itinerario'));
  const list=el('section');
  section.append(list);
  async function refresh(cursor=null){
    const itinerary=path==='itinerary',parameters=new URLSearchParams();
    if(entity)parameters.set('entity',entity.id);
    if(cursor)parameters.set('cursor',cursor);
    const {items,next}=await api((itinerary?'timeline':path)+'?'+parameters);
    if(!cursor)list.replaceChildren();
    list.querySelector('[data-more]')?.remove();
    for(const b of items){
      const article=el('article');
      if(itinerary&&b.source!=='service'){
        const link=el('a',({package:'Gestionar paquete',shop:'Ver comercio'})[b.source]||'Ver reserva de transporte');
        link.href=b.source==='shop'?'/conecta/?'+new URLSearchParams({slug:b.reference}):b.source==='package'?'/conecta/?'+new URLSearchParams({sale:b.id})
          :'/standard/?'+new URLSearchParams(b.source==='custom'?{private:'1',request:b.reference}:{ticket:b.reference});
        article.append(el('h3',b.title),el('p',(states[b.state]||b.state)+' · '+schedule(b.service_at||b.added.replace(' ','T')+'Z')+' · '+money(b.amount)),link);
        list.append(article);
        continue;
      }
      article.append(el('h3',b.establishment+' · '+b.service),el('p',states[b.state]+' · '+schedule(b.starts_at)+' · '+money(b.total_cents)));
      if(['room','tour','entry'].includes(b.service_kind)){
        const participants=JSON.parse(b.participants||'[]');
        if(participants.length)article.append(el('p',participants.join(', ')));
        if(b.state==='confirmed'&&(itinerary||b.channel==='counter')){
          const code='RUTASEC-CONECTA:'+b.id,panel=el('details'),qr=el('div');
          panel.append(el('summary','Pase de entrada'),qr,el('p',code));
          if(window.QRCode)new window.QRCode(qr,{text:code,width:144,height:144});
          article.append(panel);
        }
      }
      const admits=['tour','entry'].includes(b.service_kind);
      const actions=b.state==='confirmed'?(path==='agenda'&&!admits?[['checked_in','Registrar entrada'],['cancelled','Cancelar']]:[['cancelled','Cancelar']]):b.state==='checked_in'&&path==='agenda'&&b.service_kind!=='table'?[['completed','Registrar salida']]:[];
      for(const [state,label] of actions)article.append(button(label,async()=>{
        await api('transition',{id:b.id,state,requestId:crypto.randomUUID()});
        await refresh();
      }));
      if(path==='itinerary'&&b.state==='confirmed'&&!b.is_package_component&&b.starts_at){
        const move=el('details'),room=b.service_kind==='room';
        move.append(el('summary','Cambiar fecha'));
        if(room)move.append(el('p',b.slot_count+' noches · '+money(b.total_cents)));
        move.addEventListener('toggle',async()=>{
          if(!move.open||move.querySelector('form, [data-no-dates]'))return;
          try{
            const data=await api('services?'+new URLSearchParams({entity:b.entity_id}));
            const dates=data.slots.filter(slot=>slot.service_id===b.service_id&&slot.available>=b.quantity&&slot.starts_at!==b.starts_at);
            if(!dates.length){
              const empty=el('p','Por ahora no hay fechas alternativas con cupo.');
              empty.dataset.noDates='';move.append(empty);return;
            }
            if(move.querySelector('form'))return;
            form(move,[['start',room?'Nueva entrada':'Nuevo turno',dates.map(slot=>[slot.starts_at,schedule(slot.starts_at)])]],
              'Confirmar cambio de fecha',async selection=>{
              await api('reschedule',{...selection,id:b.id,revision:b.schedule_revision});
              await refresh();
              status.textContent='Reserva actualizada. Conservas el mismo pase y el mismo total.';
            });
          }catch(error){status.textContent=error.message;}
        });
        article.append(move);
      }
      if(path==='itinerary'&&b.state==='completed'){
        const review=el('details');
        review.append(el('summary','Escribir reseña'));
        form(review,[['score','Puntuación',[[5,'5'],[4,'4'],[3,'3'],[2,'2'],[1,'1']]],['comment','Comentario','textarea']],
          'Enviar reseña a moderación',async data=>{
          await api('review',{...data,bookingId:b.id,score:Number(data.score)});
          review.replaceChildren(el('p','Reseña enviada a moderación.'));
        });
        article.append(review);
      }
      list.append(article);
    }
    if(next){
      const more=button('Cargar más',()=>refresh(next));more.dataset.more='';list.append(more);
    }
    if(!items.length&&!list.children.length)list.append(el('p','Todavía no hay reservas.'));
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
const orderStates={kitchen:'En cocina',ready:'Lista',served:'Servida',closed:'Cerrada'};
const orderActions={kitchen:['ready','Marcar lista'],ready:['served','Servir'],served:['closed','Cerrar comanda']};
const participantsField=[['participants','Participantes, uno por línea (opcional)','textarea']];
function participantNames(value){return String(value||'').split(/\r?\n/).map(name=>name.trim()).filter(Boolean);}

function serviceBoard(parent,entity){
  const panel=el('details'),body=el('section'),restaurant=entity.kind==='restaurant';
  const entityQuery='?'+new URLSearchParams({entity:entity.id});
  panel.append(el('summary',restaurant?'Comandas y servicio':entity.kind==='hotel'?'Recepción y pase de hospedaje':'Operación de actividades'),
    button('Actualizar operación',()=>refresh()));
  let scanner;
  if(!restaurant){
    const admission=el('section');
    const validate=async (pass,requestId=crypto.randomUUID())=>{
      await api('admit',{pass,requestId,entityId:entity.id});
      status.textContent='Entrada registrada.';
      await refresh();
    };
    form(admission,[['pass','Código del pase']],'Validar entrada',data=>validate(data.pass,data.requestId));
    const video=el('video'),cameraStatus=el('p'),stop=el('button','Cerrar cámara');
    video.hidden=true;
    stop.type='button';
    stop.hidden=true;
    const start=el('button','Escanear pase');
    start.type='button';
    // The scanner controls the start button while the camera is active.
    start.onclick=async()=>{
      start.disabled=true;
      try{
        const {cameraScanner}=await import('../standard/scanner.mjs');
        if(!panel.open){start.disabled=false;return;}
        scanner??=cameraScanner({video,state:cameraStatus,startButton:start,stopButton:stop,onCode:async code=>{
          try{await validate(code);cameraStatus.textContent='Entrada registrada.';}
          catch(error){cameraStatus.textContent=error.message;}
        }});
        await scanner.start();
      }catch(error){cameraStatus.textContent=error.message;start.disabled=false;}
    };
    admission.append(start,stop,video,cameraStatus);
    panel.append(admission);
  }
  panel.append(body);
  async function refresh(){
    const agenda=await api('agenda'+entityQuery);
    body.replaceChildren();
    if(!restaurant){
      if(entity.kind==='agency'){
        const [{items:departures},{items:resources}]=await Promise.all([api('tour-departures'+entityQuery),api('resources'+entityQuery)]);
        const guides=resources.filter(r=>r.kind==='guide').map(r=>[r.id,r.label]);
        for(const dep of departures){
          const card=el('article');
          card.append(el('h3',dep.name),el('p',schedule(dep.starts_at)+' · '+dep.reserved+' de '+dep.capacity+' plazas'));
          if(dep.guide)card.append(el('p','Guía · '+dep.guide));
          if(guides.length)form(card,[['guideId','Guía',guides,dep.guide_id||undefined]],dep.guide?'Cambiar guía':'Asignar guía',async data=>{
            await api('tour-guide',{...data,serviceId:dep.service_id,startsAt:dep.starts_at,expectedGuideId:dep.guide_id});
            await refresh();
          });
          for(const booking of agenda.items.filter(b=>b.service_id===dep.service_id&&b.starts_at===dep.starts_at&&b.state!=='cancelled')){
            const participants=JSON.parse(booking.participants||'[]');
            card.append(el('p',booking.quantity+' participantes · '+states[booking.state]+(participants.length?' · '+participants.join(', '):'')));
          }
          body.append(card);
        }
        if(!departures.length)body.append(el('p','Todavía no hay salidas.'));
      }
      return;
    }
    const [{items:orders},{items:resources}]=await Promise.all([api('orders'+entityQuery),api('resources'+entityQuery)]);
    const served=new Set(orders.map(o=>o.booking_id)),busy=new Set(orders.filter(o=>o.state!=='closed').map(o=>o.table_id));
    const tables=resources.filter(r=>r.kind==='table'&&!busy.has(r.id)).map(r=>[r.id,r.label]);
    const menu=resources.filter(r=>r.kind==='menu_item');
    const bookings=agenda.items.filter(b=>!served.has(b.id)&&['confirmed','checked_in'].includes(b.state))
      .map(b=>[b.id,b.service+' · '+schedule(b.starts_at)+' · '+b.quantity+' plazas']);
    if(tables.length&&menu.length&&bookings.length){
      body.append(el('h3','Nueva comanda'));
      form(body,[['bookingId','Reserva',bookings],['tableId','Mesa',tables],...menu.map(item=>['dish-'+item.id,item.label+' · '+money(item.price_cents),'input','0'])],
        'Enviar a cocina',async data=>{
          const items=menu.map(item=>({id:item.id,quantity:Number(data['dish-'+item.id])})).filter(item=>item.quantity!==0);
          await api('order',{bookingId:data.bookingId,tableId:data.tableId,items,requestId:data.requestId});
          await refresh();
        });
    }else if(!orders.length)body.append(el('p','Registra una mesa, un plato y una reserva para abrir una comanda.'));
    for(const order of orders){
      const card=el('article'),lines=el('ul');
      card.append(el('h3',order.table_label),el('p',orderStates[order.state]),lines,el('p','Total de la comanda · '+money(order.total_cents)));
      for(const line of order.lines)lines.append(el('li',line.quantity+' × '+line.label));
      if(orderActions[order.state]){
        const [state,label]=orderActions[order.state];
        const requestId=crypto.randomUUID();
        card.append(button(label,async()=>{
          await api('order-status',{id:order.id,state,revision:order.revision,requestId});
          await refresh();
        }));
      }
      body.append(card);
    }
  }
  panel.addEventListener('toggle',()=>{
    if(panel.open)refresh().catch(error=>body.replaceChildren(el('p',error.message)));
    else scanner?.stop();
  });
  parent.append(panel);
}
function businessSummary(parent,entity,profile){
  if(!profile?.profile)return;
  const view=el('details'),content=el('div');
  view.append(el('summary','Ventas de mi empresa'),content);
  view.addEventListener('toggle',async()=>{
    if(!view.open)return;
    try{
      const metrics=await api('business-metrics?'+new URLSearchParams({entity:entity.id}));
      content.replaceChildren(el('p',metrics.transactions+' operaciones · '+metrics.counter+' ventas de mostrador en los últimos 30 días'),
        el('p','Importe simulado vigente · '+money(metrics.activeCents)));
      if(metrics.staff.length){
        const teamList=el('ul');
        metrics.staff.forEach(person=>teamList.append(el('li',person.full_name+' · '+person.job_title)));
        content.append(el('h3','Personal activo'),teamList);
      }
      if(profile.profile.operator_id){
        const team=el('a','Gestionar equipo y permisos');
        team.href='/pilot/?'+new URLSearchParams({operator:profile.profile.operator_id,panel:'team'});
        content.append(team);
      }
    }catch(error){content.replaceChildren(el('p',error.message));}
  });
  parent.append(view);
}

function shopWorkspace(parent,entity,managed,canOperate=managed){
  const panel=el('details'),body=el('section');
  panel.append(el('summary',central?'Catálogo del comercio':'Productos y pedidos'),body);
  const entityQuery='?'+new URLSearchParams({entity:entity.id});
  async function refresh(){
    const {items}=await api((managed?'products-admin':'products')+entityQuery);
    body.replaceChildren();
    function edit(parent,item={}){
      form(parent,[['name','Producto','input',item.name],['priceCents','Precio en centavos','input',item.price_cents,'number'],
        ['available','Existencias','input',item.available,'number'],['active','Venta disponible',[['yes','Sí'],['no','No']],item.active===0?'no':'yes']],
        item.id?'Actualizar producto':'Agregar producto',async data=>{
          await api('product',{...data,entityId:entity.id,id:item.id,revision:item.revision,available:Number(data.available),
            priceCents:Number(data.priceCents),active:data.active==='yes'});
          await refresh();
        });
    }
    if(managed){const create=el('details');create.append(el('summary','Nuevo producto'));edit(create);body.append(create);}
    for(const item of items){
      const card=el('article');
      card.append(el('h3',item.name),el('p',money(item.price_cents)+' · '+item.available+' disponibles'));
      if(managed)edit(card,item);
      if(!central&&item.active&&item.available){
        const buy=channel=>async data=>{
          await api('product-buy',{...data,productId:item.id,quantity:Number(data.quantity),channel,quotedPriceCents:item.price_cents});
          await refresh();status.textContent='Pedido registrado con pago simulado. Retiro en el establecimiento.';
        };
        form(card,[['quantity','Unidades','input','1','number']],'Reservar para retiro',buy('marketplace'));
        if(canOperate)form(card,[['quantity','Unidades de mostrador','input','1','number']],'Registrar venta directa',buy('counter'));
      }
      body.append(card);
    }
    if(!central){
      const orderList=await api('product-sales'+(canOperate?entityQuery:'')).catch(()=>null);
      if(!orderList)return;
      const orders=orderList.items.filter(row=>row.entity_id===entity.id);
      if(orders.length)body.append(el('h3',canOperate?'Pedidos del comercio':'Mis pedidos'));
      for(const sale of orders){
        const row=el('p',sale.label+' · '+sale.quantity+' · '+states[sale.state]);
        if(canOperate&&sale.state==='confirmed')row.append(button('Marcar entregado',async()=>{
          await api('product-fulfill',{id:sale.id,requestId:crypto.randomUUID()});await refresh();
        }));
        if(sale.state==='confirmed')row.append(button('Cancelar pedido',async()=>{
          await api('product-cancel',{id:sale.id,requestId:crypto.randomUUID()});await refresh();
        }));
        body.append(row);
      }
    }
  }
  panel.addEventListener('toggle',()=>{if(panel.open)refresh().catch(error=>body.replaceChildren(el('p',error.message)));});
  parent.append(panel);
}
async function services(parent,entity,managed,canOperate=managed){
  const {items,slots}=await api('services?'+new URLSearchParams({entity:entity.id}));
  if(canOperate&&['restaurant','agency'].includes(entity.kind))await resourceList(parent,entity,managed);
  if(!central&&entity.kind==='restaurant'){
    const {items:menu}=await api('menu?'+new URLSearchParams({entity:entity.id}));
    if(menu.length){
      const section=el('section'),list=el('ul');
      list.append(...menu.map(item=>el('li',item.label+' · '+money(item.price_cents))));
      section.append(el('h2','Menú'),list);
      parent.append(section);
    }
  }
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
      for (const slot of serviceSlots.slice(0,8))inventory.append(el('li',schedule(slot.starts_at)+' · '+(slot.available===0?'Agotado':slot.available+' disponibles')+' · '+slot.reserved+' de '+slot.capacity+' reservados'));
      card.append(inventory);
    }
    if(dates.length)card.append(el('p','Próxima disponibilidad: '+dates.slice(0,4).map(slot=>schedule(slot.starts_at)+' ('+slot.available+')').join(', ')));
    if(managed){
      form(card,[...dateFields(item.kind),['capacity','Capacidad por noche o turno']],'Guardar disponibilidad',async data=>{
        if(!data.start)throw Error('Elige la fecha de disponibilidad.');
        const start=item.kind==='room'?data.start:new Date(data.start+'-05:00').toISOString();
        await api('slot',{...data,start,serviceId:item.id,capacity:Number(data.capacity)});
        await render();
      });
    }
    if(dates.length){
      const available=dates.map(slot=>[slot.starts_at,schedule(slot.starts_at)+' · '+slot.available+' disponibles']);
      const when=[['start',item.kind==='room'?'Entrada':'Horario',available],...(item.kind==='room'?[['end','Salida (AAAA-MM-DD)']]:[])];
      const fields=[...when,['quantity',item.kind==='room'?'Habitaciones':'Plazas','input','1'],...(['tour','entry'].includes(item.kind)?participantsField:[])];
      const submit=channel=>async data=>{
        const length=item.kind==='room'?(Date.parse(data.end)-Date.parse(data.start))/86400000:1;
        if(!Number.isInteger(length)||length<1||length>30)throw Error('Revisa la duración de la reserva.');
        const request={...data,participants:participantNames(data.participants),serviceId:item.id,quantity:Number(data.quantity)};
        let totalCents=length*item.price_cents*request.quantity;
        if(request.coupon?.trim()){
          ({totalCents}=await api('quote-service',request));
          if(!confirm('Total con cupón · '+money(totalCents)+'. ¿Confirmar la reserva simulada?'))return;
        }
        await api(channel,{...request,totalCents});
        await render();
        status.textContent=channel==='booking'?'Reserva confirmada. Puedes verla en Mis reservas.':'Venta simulada registrada en la agenda.';
      };
      if(!central)form(card,[...fields,['coupon','Cupón opcional']],'Confirmar reserva con pago simulado',submit('booking'));
      if(!central&&canOperate){
        const desk=el('details');
        desk.append(el('summary','Venta de mostrador'));
        form(desk,[...fields,...(item.kind==='room'?[['participants','Huésped principal']]:[])],'Registrar venta simulada',submit('counter-booking'));
        card.append(desk);
      }
    }
    section.append(card);
  }
  parent.append(section);
}
function businessPanel(parent) {
  const panel=el('details'),content=el('div');
  panel.append(el('summary','Mis empresas'),content);
  async function refresh(){
    content.replaceChildren();
    let businesses;
    try{businesses=await api('businesses');}
    catch{
      const link=el('a','Entrar para gestionar mi empresa');
      link.href='/account/?'+new URLSearchParams({returnTo:'/conecta/'});
      content.append(link);return;
    }
    for(const item of businesses.items){
      const card=el('article');
      card.append(el('h3',item.name),el('p',types[item.kind]+' · '+({published:'Publicada',draft:'Pendiente de publicación',archived:'Archivada'})[item.state]));
      if(item.state==='published'){
        const link=el('a','Administrar ficha');
        link.href=placeURL(item);card.append(link);
      }else if(item.state==='draft'){
        form(card,titleFields(item),'Guardar borrador',async data=>{
          await api('profile',{...data,id:item.id,revision:item.revision});await refresh();
        });
      }
      if(item.kind==='carrier'){
        const link=el('a','Operación de transporte');
        link.href='/pilot/?'+new URLSearchParams({operator:item.operator_id});card.append(link);
      }
      content.append(card);
    }
    const {items:cities}=await api('directory?kind=city');
    const activity=Object.entries(types).filter(([id])=>!['city','gad'].includes(id));
    form(content,[['kind','¿Qué actividad tiene tu empresa?',activity],['cityId','Ciudad',[['','Seleccionar después'],...cities.map(city=>[city.id,city.name])]],
      ['slug','Identificador público'],...titleFields()],'Enviar ficha de empresa a revisión',async data=>{
      await api('onboard',data);await refresh();status.textContent='Ficha enviada a revisión.';
    });
  }
  panel.addEventListener('toggle',()=>{if(panel.open)refresh().catch(error=>content.replaceChildren(el('p',error.message)));});
  parent.append(panel);
}
const circuits=[
  ['Ruta de las Cascadas',['banos','rio-verde','rio-negro','puyo']],
  ['Ruta Spondylus',['salinas','montanita','puerto-lopez','manta']],
  ['Ruta de los Volcanes',['quito','latacunga','ambato','riobamba','cuenca']],
  ['Amazonía desde Cuenca',['cuenca','sucua','macas','puyo','tena']]
];
async function circuitGuide(parent){
  const details=el('details'),list=el('ol'),selector=el('select');
  details.append(el('summary','Recorridos recomendados'),selector,list);
  selector.setAttribute('aria-label','Circuito');
  for(const [index,[title]] of circuits.entries())selector.add(new Option(title,String(index)));
  let generation=0;
  async function show(){
    const attempt=++generation, stages=circuits[Number(selector.value)][1];
    const items=await Promise.all(stages.map(async slug=>{
      const entry=await api('directory?'+new URLSearchParams({slug})).catch(()=>null);
      if(!entry)return null;
      const link=el('a',entry.entity.name);link.href=placeURL(entry.entity);
      const row=el('li');row.append(link);
      return row;
    }));
    if(attempt!==generation)return;
    list.replaceChildren(...items.filter(Boolean));
    if(!list.children.length)list.append(el('li','Todavía no hay fichas publicadas para este recorrido.'));
  }
  selector.onchange=show;
  details.addEventListener('toggle',()=>{if(details.open)show();});
  parent.append(details);
}
function packagePanel(parent,agency,manage){
  const panel=el('details'),body=el('section');
  const targeted=agency?null:query.get('package');
  const focusedSale=agency?null:query.get('sale');
  panel.open=!!(targeted||focusedSale);
  panel.append(el('summary',agency?'Paquetes de la agencia':'Planifica tu ruta y encuentra paquetes'),body);
  async function refresh(){
    const query=agency?'?'+new URLSearchParams({agency:agency.id}):'';
    const publicQuery=targeted?'?'+new URLSearchParams({package:targeted}):query;
    const [{items:published},{items:slots},catalog,mine]=await Promise.all([
      api('packages'+publicQuery),api('package-services'),fetch('/standard-api/api/catalog').then(res=>res.ok?res.json():{}).catch(()=>({})),
      (!agency||manage)?api('my-packages'+query).catch(()=>null):null
    ]);
    const trips=catalog.departures||[], choices=[
      ...slots.map(slot=>[JSON.stringify(slot),slot.provider+' · '+slot.name+' · '+schedule(slot.start)]),
      ...trips.map(trip=>[JSON.stringify({departureId:trip.id,quotedPriceCents:trip.priceCents}),
        trip.origin+' → '+trip.destination+' · '+schedule(trip.departAt)])
    ];
    body.replaceChildren();
    const title=line=>{
      if(line.departureId){
        const trip=trips.find(item=>item.id===line.departureId);
        return trip?trip.origin+' → '+trip.destination+' · '+schedule(trip.departAt):'Trayecto de transporte';
      }
      const slot=slots.find(item=>item.serviceId===line.serviceId&&item.start===line.start);
      return (slot?slot.provider+' · '+slot.name:'Servicio reservado por fecha')+' · '+schedule(line.start);
    };
    function checkout(place,pack){
      const lines=JSON.parse(pack.components), summary=el('ol');
      lines.forEach(line=>summary.append(el('li',title(line))));
      place.append(summary);
      const tripFields=lines.flatMap((line,index)=>line.departureId?[
        ['seats-'+index,'Asientos del trayecto '+(index+1)+' (separados por comas)'],
        ['names-'+index,'Pasajeros del trayecto '+(index+1)+' (uno por línea)','textarea']
      ]:[]);
      const tourism=lines.flatMap((line,index)=>{
        const service=slots.find(item=>item.serviceId===line.serviceId);
        return ['tour','entry'].includes(service?.kind)?[['group-'+index,'Participantes de la etapa '+(index+1),'textarea']]:[];
      });
      const quantity=pack.agency||pack.agency_id?[['quantity','Viajeros','input','1','number']]:[];
      form(place,[...quantity,...tourism,...tripFields,...(tripFields.length?[['phone','Teléfono de la reserva','input',undefined,'tel']]:[])],'Revisar importe',async data=>{
        const transport={},participants={};
        lines.forEach((line,index)=>{
          if(line.departureId)transport[index]={seatNumbers:data['seats-'+index].split(',').map(value=>Number(value.trim())),
            passengers:participantNames(data['names-'+index]),contactPhone:data.phone};
          if(data['group-'+index])participants[index]=participantNames(data['group-'+index]);
        });
        const request={id:pack.id,revision:pack.revision,quantity:Number(data.quantity||1),transport,participants,requestId:data.requestId};
        const quote=await api('quote-package',request);
        place.querySelector('[data-quote]')?.remove();
        const confirmation=el('section');
        confirmation.dataset.quote='';
        confirmation.append(el('p','Total · '+money(quote.priceCents)),
          button('Confirmar paquete con pago simulado',async()=>{
            await api('buy-package',{...request,quotedPriceCents:quote.priceCents});
            await refresh();
            status.textContent='Paquete confirmado. Los boletos y reservas están en Mi itinerario.';
          }));
        place.append(confirmation);
      });
    }
    function editorFor(pack){
      const editor=el('details');
      editor.append(el('summary',pack?'Editar '+pack.name:agency?'Diseñar paquete comercial':'Armar itinerario personal'));
      const components=el('section'), selected=[];
      function addLine(value,term){
        const card=el('article'),select=el('select'),nights=el('input'),cost=el('input'),agreement=el('input');
        select.setAttribute('aria-label','Servicio o trayecto');
        select.add(new Option('Selecciona un servicio o trayecto',''));
        choices.forEach(([id,label])=>select.add(new Option(label,id)));
        if(value){
          const choice=choices.find(([id])=>{
            const option=JSON.parse(id);
            return value.departureId?option.departureId===value.departureId:option.serviceId===value.serviceId&&option.start===value.start;
          });
          if(!choice)select.add(new Option(title(value),JSON.stringify({...value,kind:value.end?'room':''})));
          select.value=choice?.[0]||JSON.stringify({...value,kind:value.end?'room':''});
        }
        nights.type='number';nights.value=value?.end?String((Date.parse(value.end)-Date.parse(value.start))/86400000):'1';
        nights.min='1';nights.max='15';
        const label=el('label','Noches');label.append(nights);
        select.onchange=()=>{label.hidden=JSON.parse(select.value||'null')?.kind!=='room';};
        select.onchange();
        const line={select,nights,cost,agreement};
        selected.push(line);
        card.append(select,label);
        if(agency){
          const costLabel=el('label','Coste acordado por viajero en centavos'),reference=el('label','Convenio con el proveedor');
          cost.type='number';cost.min='0';cost.value=term?.costCents??0;agreement.value=term?.agreement??'';
          costLabel.append(cost);reference.append(agreement);card.append(costLabel,reference);
        }
        card.append(button('Quitar etapa',async()=>{selected.splice(selected.indexOf(line),1);card.remove();}));
        components.append(card);
      }
      editor.append(components,button('Agregar etapa',async()=>{if(selected.length<24)addLine();}));
      if(pack){
        const terms=JSON.parse(pack.terms);
        JSON.parse(pack.components).forEach((line,index)=>addLine(line,terms[index]));
      }else addLine();
      const commercial=agency?[
        ['priceCents','Precio por viajero en centavos','input',String(pack?.price_cents??0),'number'],
        ['capacity','Cupos','input',String(pack?.capacity??1),'number'],
        ['state','Publicación',[['draft','Borrador'],['published','Publicado']],pack?.state||'draft']
      ]:[];
      form(editor,[['name','Nombre','input',pack?.name],...commercial],'Guardar',async data=>{
        const components=selected.map(line=>{
          const item=JSON.parse(line.select.value||'null');
          if(!item)throw Error('Selecciona el servicio o elimina esa etapa.');
          if(item.departureId)return item;
          const end=item.kind==='room'?new Date(Date.parse(item.start)+Number(line.nights.value)*86400000).toISOString().slice(0,10):null;
          return {serviceId:item.serviceId,start:item.start,end,units:item.units};
        });
        await api('save-package',{...data,id:pack?.id,revision:pack?.revision,components,agencyId:agency?.id,
          terms:agency?selected.map(line=>({costCents:Number(line.cost.value),agreement:line.agreement.value})):undefined,
          capacity:Number(data.capacity||1),priceCents:Number(data.priceCents||0)});
        await refresh();
      });
      return editor;
    }
    if(mine){
      body.append(editorFor());
      for(const pack of mine.items){
        const article=el('article');article.append(el('h3',pack.name));
        article.append(editorFor(pack));
        if(agency){
          const costs=JSON.parse(pack.terms).reduce((sum,term)=>sum+term.costCents,0);
          article.append(el('p',(pack.state==='published'?'Publicado':'Borrador')+' · '+pack.reserved+' / '+pack.capacity+
            ' cupos vendidos · Coste '+money(costs)+' · Margen por viajero '+money(pack.price_cents-costs)));
        }else checkout(article,pack);
        body.append(article);
      }
      for(const sale of mine.sales.filter(item=>!focusedSale||item.id===focusedSale)){
        const receipt=el('article'),items=JSON.parse(sale.items);
        const label=sale.state==='cancelled'?'Cancelado':items.some(i=>i.state==='cancelled')?'Reserva con cambios':'Confirmado';
        receipt.append(el('h3',sale.title),el('p',label+' · '+money(sale.price_cents)));
        for(const component of items){
          if(component.ticketId){
            const link=el('a','Ver boleto de transporte');
            link.href='/standard/?'+new URLSearchParams({ticket:component.ticketId});
            const row=el('p');row.append(link);receipt.append(row);
          }
        }
        const alternatives=(sale.agency_id?published.filter(p=>p.agencyId===sale.agency_id&&p.price_cents*sale.quantity===sale.price_cents&&p.available>=sale.quantity):mine.items)
          .filter(p=>p.id!==sale.package_id);
        if(sale.state==='confirmed'&&alternatives.length){
          const move=el('details');move.append(el('summary','Cambiar fecha del paquete'));
          form(move,[['targetId','Otra salida',alternatives.map(p=>[p.id,p.name])]],'Trasladar todas las reservas',async data=>{
            await api('reschedule-package',{...data,id:sale.id,revision:sale.revision});
            await refresh();status.textContent='Paquete reprogramado. Los boletos de los trayectos que cambiaron se volvieron a emitir.';
          });
          receipt.append(move);
        }
        if(sale.state==='confirmed')receipt.append(button('Cancelar paquete',async()=>{
          if(!confirm('¿Liberar todos los cupos y cancelar los componentes del paquete?'))return;
          await api('cancel-package',{id:sale.id,requestId:crypto.randomUUID()});await refresh();
        }));
        body.append(receipt);
      }
    }
    if(targeted&&!published.length)body.append(el('p','Este paquete ya no está publicado.'));
    for(const pack of published){
      const article=el('article');
      article.append(el('h3',pack.name),el('p',(pack.operated_by_conecta?'Operado por CONECTA':pack.agency)+' · '+money(pack.price_cents)+' por viajero · '+pack.available+' cupos'));
      if(pack.available>0)checkout(article,pack);
      body.append(article);
    }
  }
  panel.addEventListener('toggle',()=>{if(panel.open)refresh().catch(error=>body.replaceChildren(el('p',error.message)));});
  parent.append(panel);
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
    importBox.append(el('summary','Importar fichas CSV o JSON'),el('p','Campos requeridos: kind, slug, name. Puedes mapear los nombres de las columnas del CSV.'));
    form(importBox,[['items','Lote CSV o JSON','textarea'],['mapping','Mapeo CSV opcional, p. ej. {"name":"nombre"}'],
      ['action','Acción',[['preview','Revisar lote'],['save','Importar borradores']]]],'Procesar lote',async data=>{
      const result=await api('import',{items:importItems(data.items,data.mapping),preview:data.action==='preview',requestId:data.requestId});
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
    moderation(root);
    homeAds(root);
  }
  if(!central){await bookingList(root,'itinerary');if(!slug){await promotions(root);circuitGuide(root);packagePanel(root);businessPanel(root);}}
  if(!central && slug) {
    const {entity,related}=await api('directory?'+new URLSearchParams({slug}));
    const back=el('a','Volver al directorio');back.href='./';root.append(back);
    const card=itemCard(entity,root);
    if(entity.kind==='city') {
      const travel=el('a','Buscar transporte a '+entity.name);travel.href='/standard/?'+new URLSearchParams({destination:entity.name});card.append(travel);
    }
    if(related.length){
      root.append(el('h2','Fichas relacionadas'));
      if(entity.kind==='city')comparePlaces(root,related);
      for(const kind of Object.keys(types)){
        const matches=related.filter(e=>e.kind===kind);
        if(!matches.length)continue;
        const group=el('section');group.className='directory-grid';
        matches.forEach(e=>itemCard(e,group));
        root.append(group);
      }
    }
    if(entity.kind==='gad')gadPanel(root,entity,await api('profile?'+new URLSearchParams({slug})).catch(()=>null));
    if(entity.kind==='city'){placeMap(root,entity,related);await promotions(root,entity);}
    if(!['city','gad'].includes(entity.kind)) {
      await reviews(root,entity);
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
      if(profile?.serviceAccess&&['hotel','restaurant','agency','attraction'].includes(entity.kind))serviceBoard(root,entity);
      if(entity.kind==='shop')shopWorkspace(root,entity,!!profile?.profile,!!profile?.serviceAccess);
      else await services(root,entity,!!profile?.profile,!!profile?.serviceAccess);
      businessSummary(root,entity,profile);
      if(profile?.profile&&['hotel','restaurant','agency','attraction'].includes(entity.kind))couponPanel(root,entity);
      if(profile?.serviceAccess)await bookingList(root,'agenda',entity);
      if(entity.kind==='agency')packagePanel(root,entity,!!profile?.profile);
    }
    return;
  }
  const container=el('section');
  if(!central){
    const filters=el('nav'),select=el('select');
    filters.setAttribute('aria-label','Categorías del directorio');
    select.setAttribute('aria-label','Tipo de ficha');
    select.add(new Option('Todas las fichas',''));
    for(const [id,label] of Object.entries(types))select.add(new Option(label,id));
    select.value=query.get('kind')||'';
    select.onchange=()=>{container.replaceChildren();listing(container,'',select.value).catch(err=>{status.textContent=err.message;});};
    filters.append(select);
    root.append(filters);
    container.className='directory-grid';
    root.append(container);
    await listing(container,'',select.value);
  }else{
    root.append(container);
    await listing(container);
  }
}
render().catch(error=>status.textContent=error.message);
