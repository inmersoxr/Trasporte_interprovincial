// Explicit Cloudflare development fixtures. Identity and inventory use the normal domain tables.
const source='Piloto ficticio CONECTA';
const actor='897d52b2-32d5-4d24-a038-000000000001';
const assets='/assets/conecta/';
const expansion=[
  ['cuenca','Cuenca',[-2.9001,-79.0059],'cuenca-cinematic','Macas',250,1600,'Paseo por el Barranco',
    'Posada Río Tinto','Cazuelas del Barranco','Rutas del Tomebamba','Huerto de las Terrazas','Taller Nube de Paja'],
  ['guayaquil','Guayaquil',[-2.1894,-79.8891],'guayaquil-cinematic','Cuenca',250,1750,'Caminata de río y arquitectura',
    'Hostal Portal del Guayas','Cuchara del Manglar','Circuitos de la Ría','Mirador del Estuario','Oficios del Puerto'],
  ['quito','Quito',[-0.1807,-78.4678],'quito-cinematic','Baños de Agua Santa',225,1500,'Patios y volcanes de Quito',
    'Posada Lomas del Centro','Fogón de la Loma','Senderos del Pichincha','Galería Patio de Luz','Papel y Montaña'],
  ['puyo','Puyo',[-1.4923,-78.0036],'road-cinematic','Baños de Agua Santa',120,850,'Bosque y río del Pastaza',
    'Refugio Sendero Verde','Mesa de la Chonta','Rumbos de la Niebla','Jardín de la Lluvia','Fibras del Pastaza'],
  ['macas','Macas',[-2.3075,-78.1114],'road-cinematic','Puyo',195,1350,'Orquídeas y miradores del Upano',
    'Alojamiento Cauce del Upano','Sabores de la Selva Alta','Caminos del Upano','Sendero Dos Cordilleras','Tejidos de la Ribera']
];
function regionalPilot([key,city,coords,photo,origin,duration,transport,tour,hotel,kitchen,agency,attraction,shop]){
  const image='/assets/'+photo+'.webp';
  return {key,city,coords,image,origin,duration,transport,
    description:'Transporte, gastronomía y recorridos locales en '+city+'.',
    campaign:'Descubre '+city,package:'Escapada a '+city,
    places:[
      ['carrier',key+'-conexion','Conexión '+city+' · Demo','Traslado compartido desde '+origin+'.','/assets/minivan.webp'],
      ['hotel',key+'-posada-demo',hotel,'Posada ficticia con desayuno, habitaciones dobles y recepción.',assets+'hotel.webp','room','Habitación doble',4400,4],
      ['restaurant',key+'-cocina-demo',kitchen,'Restaurante ficticio con menú local y reserva por turnos.',assets+'restaurant.webp','table','Almuerzo regional',1250,12],
      ['agency',key+'-rutas-demo',agency,'Agencia ficticia con guía local y salidas de grupo.',image,'tour',tour,2350,10],
      ['attraction',key+'-visita-demo',attraction,'Atractivo ficticio con entrada programada.',image,'entry','Visita por horario',550,14],
      ['shop',key+'-taller-demo',shop,'Tienda ficticia de artesanías y recuerdos con retiro presencial.',image],
      ['gad','gad-'+key+'-demo','GAD '+city+' · demostración','Perfil territorial ficticio con campañas e indicadores.',image]
    ]};
}
const territories=[
  {key:'banos',city:'Baños de Agua Santa',image:assets+'banos.webp',coords:[-1.3964,-78.4245],
    description:'Cascadas, termas y senderos del corredor del Pastaza.',origin:'Cuenca',duration:330,transport:1850,
    campaign:'Escápate a Baños',package:'Fin de semana entre cascadas',
    places:[
      ['carrier','termal-nexo','Termal Nexo','Traslados compartidos entre Cuenca y Baños, con asientos numerados.','/assets/sprinter.webp'],
      ['hotel','casa-helechos','Casa Helechos','Posada de montaña con jardín, desayuno y recepción. Fotografía ilustrativa generada.',assets+'casa-helechos.webp','room','Habitación doble',4200,4],
      ['restaurant','fogones-bruma','Fogones de la Bruma','Cocina de montaña, almuerzos por turno y carta de platos andinos.',assets+'restaurant.webp','table','Almuerzo andino',1100,12],
      ['agency','circuitos-bruma','CONECTA Viajes · Circuitos de la Bruma','Excursiones guiadas por la Ruta de las Cascadas.',assets+'banos.webp','tour','Cascadas con guía',2000,10],
      ['attraction','sendero-luciernagas','Sendero de las Luciérnagas','Caminata de baja dificultad con ingreso por horario.',assets+'banos.webp','entry','Ingreso al sendero',600,14],
      ['shop','taller-escarpados','Taller de los Escarpados','Comercio ficticio de artesanía y tejidos de montaña.','/assets/road-cinematic.webp'],
      ['gad','gad-banos-demo','GAD Baños · demostración','Administración territorial ficticia para probar campañas e indicadores.',assets+'banos.webp']
    ]},
  {key:'manta',city:'Manta',image:'/assets/manta-cinematic.webp',coords:[-0.9677,-80.7089],
    description:'Playas, gastronomía manabita y experiencias del Pacífico.',origin:'Guayaquil',duration:240,transport:1450,
    campaign:'Descubre la costa de Manta',package:'Costa manabita en dos días',
    places:[
      ['carrier','mar-abierto-expreso','Mar Abierto Expreso','Transporte compartido entre Guayaquil y Manta con asientos numerados.','/assets/minivan.webp'],
      ['hotel','casa-marea','Casa Marea','Hotel ficticio de costa con recepción, terraza y habitaciones dobles. Fotografía ilustrativa generada.',assets+'casa-marea.webp','room','Habitación doble con terraza',5100,4],
      ['restaurant','cuchara-del-estero','Cuchara del Estero','Cocina manabita, almuerzo con reserva y menú de temporada.',assets+'restaurant.webp','table','Mesa para almuerzo manabita',1350,12],
      ['agency','travesias-sal','Travesías de Sal','Operadora ficticia de paseos costeros y rutas culturales.','/assets/manta-cinematic.webp','tour','Tour costa y cultura',2500,10],
      ['attraction','mirador-marea','Mirador de la Marea','Visita panorámica con horario de ingreso.', '/assets/manta-cinematic.webp','entry','Entrada al mirador',450,14],
      ['shop','tramas-del-puerto','Tramas del Puerto','Comercio ficticio de bolsos tejidos y recuerdos costeros.','/assets/manta-cinematic.webp'],
      ['gad','gad-manta-demo','GAD Manta · demostración','Administración territorial ficticia para probar campañas e indicadores.','/assets/manta-cinematic.webp']
    ]},
  ...expansion.map(regionalPilot)
];
const routeCities=[
  ['cuenca','Cuenca','cuenca-cinematic',[-2.9001,-79.0059]],['quito','Quito','quito-cinematic',[-0.1807,-78.4678]],
  ['salinas','Salinas',null,[-2.2147,-80.9698]],['montanita','Montañita',null,[-1.8276,-80.7534]],
  ['puerto-lopez','Puerto López',null,[-1.5572,-80.8098]],['latacunga','Latacunga',null,[-0.9346,-78.6156]],
  ['ambato','Ambato',null,[-1.2417,-78.6197]],['riobamba','Riobamba',null,[-1.6636,-78.6546]],
  ['rio-verde','Río Verde',null,[-1.4043,-78.3015]],['rio-negro','Río Negro',null,[-1.4167,-78.2097]],
  ['sucua','Sucúa',null,[-2.4553,-78.1666]],['macas','Macas',null,[-2.3075,-78.1114]],
  ['puyo','Puyo',null,[-1.4923,-78.0036]],['tena','Tena',null,[-0.9938,-77.8135]],
  ['guayaquil','Guayaquil','guayaquil-cinematic',[-2.1894,-79.8891]]
];
const territoryNumber={banos:1,manta:2,cuenca:3,guayaquil:4,quito:5,puyo:6,macas:7};
export const demoTerritories=Object.keys(territoryNumber);
function identifier(key,slot){
  return '897d52b2-32d5-4d24-a038-'+String(territoryNumber[key]*10000000000+slot).padStart(12,'0');
}

export async function publishConectaDemo(env,now=new Date(),keys=demoTerritories){
  if(env.CONECTA_DEMO_CATALOG!=='true')return {enabled:false};
  const db=env.DB,st=(sql,...values)=>db.prepare(sql).bind(...values);
  const today=new Date(now.getTime()-5*3600000).toISOString().slice(0,10);
  const days=Array.from({length:21},(_,i)=>new Date(Date.parse(today)+(i+1)*86400000).toISOString().slice(0,10));
  const batch=(ops)=>db.batch(ops);
  await st("INSERT OR IGNORE INTO users(id,display_name,status) VALUES(?,'Publicación ficticia CONECTA','suspended')",actor).run();
  await batch(routeCities.map(([slug,name,asset,coords],i)=>st(
    `INSERT OR IGNORE INTO conecta_entities(id,slug,kind,name,description,source,attributes,state,demo)
      VALUES(?,?,'city',?,?,?,?,'published',1)`,
    '897d52b2-32d5-4d24-a039-'+String(i+1).padStart(12,'0'),slug,name,
    'Ficha territorial para explorar las etapas de los recorridos de CONECTA.',source,
    JSON.stringify({coords,...(asset?{photo:'/assets/'+asset+'.webp'}:{})}))));
  for(const territory of territories.filter(item=>keys.includes(item.key))){
    const id=slot=>identifier(territory.key,slot);
    const city=id(1),carrier=id(110),branch=id(200),vehicle=id(201),driver=id(202),route=id(203);
    const dayNumber=date=>Math.floor(Date.parse(date)/86400000);
    const eventId=(date,category)=>id(category*1000000+dayNumber(date));
    const createPlace=(placeId,slug,kind,name,description,photo,coords,operator=null,transport=null,own=0)=>st(
      `INSERT OR IGNORE INTO conecta_entities(id,slug,kind,name,description,source,attributes,state,demo,operator_id,transport_operator_id,operated_by_conecta)
       VALUES(?,?,?,?,?,?,?,'published',1,?,?,?)`,placeId,slug,kind,name,description,source,JSON.stringify({photo,coords}),operator,transport,own);
    const createOperator=(operator,name)=>st("INSERT OR IGNORE INTO operators(id,legal_name,display_name,status,data_scope) VALUES(?,?,?,'approved','alpha')",operator,name,name);
    const link=(origin,target)=>st(
      "INSERT OR IGNORE INTO conecta_relations(source_id,target_id,kind) SELECT ?,id,'located_in' FROM conecta_entities WHERE slug=? AND EXISTS(SELECT 1 FROM conecta_entities WHERE id=?)",
      origin,target,origin);
    const places=[createPlace(city,territory.key,'city',territory.city,territory.description,territory.image,territory.coords)];
    const inventory=[];
    for(const [index,[kind,slug,name,description,photo,serviceKind,serviceName,price,capacity]] of territory.places.entries()){
      const place=id(10+index),operator=id(110+index),service=id(30+index);
      places.push(createOperator(operator,name),createPlace(place,slug,kind,name,description,photo,territory.coords,operator,kind==='carrier'?operator:null,territory.key==='banos'&&kind==='agency'?1:0),link(place,territory.key));
      const job={hotel:'Recepción',restaurant:'Cocina',agency:'Guía',attraction:'Admisiones',shop:'Atención de tienda'}[kind];
      if(job)places.push(st(`INSERT OR IGNORE INTO premium_employees(id,operator_id,full_name,job_title,base_pay_cents)
        VALUES(?,?,?,?,0)`,id(500+index),operator,job+' · personal ficticio de '+territory.city,job));
      if(kind==='shop')places.push(st(`INSERT OR IGNORE INTO conecta_products(id,entity_id,name,price_cents,available)
        SELECT ?,id,?,?,? FROM conecta_entities WHERE id=?`,id(351),'Recuerdo artesanal',850,25,place));
      if(!serviceKind)continue;
      places.push(st(`INSERT OR IGNORE INTO conecta_services(id,entity_id,name,kind,price_cents)
        SELECT ?,id,?,?,? FROM conecta_entities WHERE id=?`,service,serviceName,serviceKind,price,place));
      const schedule={room:'',table:'T18:00:00.000Z',tour:'T15:00:00.000Z',entry:'T21:00:00.000Z'}[serviceKind];
      inventory.push(st(`INSERT OR IGNORE INTO conecta_slots(service_id,starts_at,capacity)
        SELECT ?,value,? FROM json_each(?) WHERE EXISTS(SELECT 1 FROM conecta_services WHERE id=?)`,
        service,capacity,JSON.stringify(days.map(date=>date+schedule)),service));
      const appendResource=(serial,type,label,value)=>places.push(st(
        `INSERT OR IGNORE INTO conecta_resources(id,entity_id,kind,label,price_cents)
          SELECT ?,id,?,?,? FROM conecta_entities WHERE id=?`,id(serial),type,label,value,place));
      if(serviceKind==='room'){
        for(let room=1;room<=capacity;room++)places.push(st(
          'INSERT OR IGNORE INTO conecta_rooms(id,service_id,label) SELECT ?,id,? FROM conecta_services WHERE id=?',
          id(310+room),String(100+room),service));
      }
      if(serviceKind==='table'){
        for(let table=1;table<=3;table++)appendResource(320+table,'table','Mesa '+table,null);
        const dishes={
          banos:['Locro de la casa','Trucha con papas','Jugo de mora'],manta:['Viche manabita','Pescado en salsa de maní','Jugo de maracuyá'],
          cuenca:['Mote pillo','Sopa de quinua','Horchata'],guayaquil:['Bolón','Encebollado','Jugo de naranja'],
          quito:['Locro de papa','Fritada','Jugo de taxo'],puyo:['Maito','Ensalada de palmito','Jugo de guayusa'],
          macas:['Ayampaco','Yuca con hierbas','Agua de guayusa']
        }[territory.key];
        dishes.forEach((dish,i)=>appendResource(331+i,'menu_item',dish,[500,980,250][i]));
      }
      if(serviceKind==='tour'){
        appendResource(341,'guide',territory.key==='banos'?'Marina Veloz · guía ficticia':territory.key==='manta'?'Damián Coral · guía ficticio':'Guía ficticio de '+territory.city,null);
        inventory.push(st(`INSERT OR IGNORE INTO conecta_tour_guides(service_id,starts_at,guide_id)
          SELECT a.service_id,a.starts_at,r.id FROM conecta_slots a JOIN conecta_resources r ON r.id=?
          WHERE a.service_id=? AND a.starts_at IN(SELECT value FROM json_each(?))`,
          id(341),service,JSON.stringify(days.map(date=>date+schedule))));
      }
    }
    await batch(places);
    await batch(inventory);
    await batch([
      st('INSERT OR IGNORE INTO premium_branches(id,operator_id,name,city) VALUES(?,?,?,?)',branch,carrier,'Operación ficticia',territory.origin),
      st("INSERT OR IGNORE INTO memberships(user_id,operator_id,role) VALUES(?,?,'owner')",actor,carrier),
      st('INSERT OR IGNORE INTO pilot_operators(operator_id,branch_id,enabled,enabled_by) VALUES(?,?,1,?)',carrier,branch,actor),
      st(`INSERT OR IGNORE INTO vehicles(id,operator_id,type,model,plate,capacity,status,vehicle_class,transport_type)
        VALUES(?,?,'van',?,?,12,'active','van','commercial')`,vehicle,carrier,'Van turística demo · '+territory.city,'CONECTA-DEMO-'+territory.key.toUpperCase()),
      st('INSERT OR IGNORE INTO pilot_vehicles(vehicle_id,operator_id) VALUES(?,?)',vehicle,carrier),
      st(`INSERT OR IGNORE INTO standard_drivers(id,operator_id,full_name,phone,identity_number,license_number,license_category,
        license_expires_on,last_request,fingerprint,last_nonce) VALUES(?,?,?,'',?,?,'D','2099-01-01',?,'demo',?)`,
        driver,carrier,territory.key==='banos'?'Simón Bruma · conductor ficticio':territory.key==='manta'?'Amelia Marea · conductora ficticia':'Conductor ficticio de '+territory.city,
        'DEMO-'+territory.key,'DEMO-D-'+territory.key,driver,driver),
      st(`INSERT OR IGNORE INTO route_offers(id,operator_id,origin,destination,service_type,vehicle_type,price_cents,pickup_point,dropoff_point)
        VALUES(?,?,?,?,'shared','van',?,?,?)`,route,carrier,territory.origin,territory.city,territory.transport,'Terminal · punto de encuentro ficticio','Terminal · llegada ficticia'),
      st('INSERT OR IGNORE INTO standard_route_vehicles(offer_id,vehicle_id,duration_minutes) VALUES(?,?,?)',route,vehicle,territory.duration)
    ]);
    for(const day of days.filter((_,index)=>index%3===0||index===1||index===2)){
      const departure=eventId(day,1),departAt=day+'T12:00:00.000Z',start=Date.parse(departAt),end=start+territory.duration*60000;
      const packageId=eventId(day,2),next=new Date(Date.parse(day)+86400000).toISOString().slice(0,10);
      const components=[
        {departureId:departure,quotedPriceCents:territory.transport},
        {serviceId:id(31),start:day,end:next,units:1},
        {serviceId:id(32),start:day+'T18:00:00.000Z',end:null,units:1},
        {serviceId:id(33),start:next+'T15:00:00.000Z',end:null,units:1},
        {serviceId:id(34),start:next+'T21:00:00.000Z',end:null,units:1}
      ];
      await batch([
        st(`INSERT INTO departures(id,offer_id,vehicle_id,depart_at,driver_override_id)
          SELECT ?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM departures WHERE id=?)`,departure,route,vehicle,departAt,driver,departure),
        st(`INSERT INTO standard_vehicle_slots(id,vehicle_id,starts_at,ends_at,departure_id)
          SELECT ?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM standard_vehicle_slots WHERE departure_id=?)`,departure,vehicle,start,end,departure,departure),
        st(`INSERT OR IGNORE INTO conecta_packages(id,owner_id,agency_id,name,state,price_cents,capacity,components)
          SELECT ?,?,id,?,'published',?,4,? FROM conecta_entities WHERE id=?`,packageId,actor,territory.package+' · '+day,
          (territory.key==='banos'?9900:territory.key==='manta'?10800:11500),JSON.stringify(components),id(13))
      ]);
    }
    // Archive only expired fixture offers. Confirmed sales retain their original records.
    await st(`UPDATE conecta_packages SET state='draft',revision=revision+1 WHERE owner_id=? AND agency_id=? AND state='published'
      AND json_extract(components,'$[1].start')<=?`,actor,id(13),today).run();
    const campaign=id(400);
    await st(`INSERT OR IGNORE INTO conecta_campaigns(id,gad_id,target_id,title,description,starts_on,ends_on)
      SELECT ?,g.id,c.id,?,?,?,'2099-12-31' FROM conecta_entities g JOIN conecta_entities c ON c.slug=? WHERE g.id=?`,
      campaign,territory.campaign,territory.description,today,territory.key,id(16)).run();
    await st("UPDATE conecta_campaigns SET state='published' WHERE id=? AND state='pending'",campaign).run();
  }
  return {enabled:true};
}

