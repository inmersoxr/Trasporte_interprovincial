import test from 'node:test';
import assert from 'node:assert/strict';
import { runtime } from './runtime.mjs';
import { verifiedActor } from './verified-actor.mjs';
import { entityClient, publishEntityContext, publishEntityOperations } from '../standard-entity.mjs';
test('Central publishes unclaimed directory, checks relation and grants an approved claim to its company',async()=>{
  const env=await runtime({developmentAuth:false});
  try {
    const admin=await verifiedActor(env,'conecta-admin');
    const owner=await verifiedActor(env,'conecta-owner');
    const outsider=await verifiedActor(env,'conecta-outsider');
    const {id:adminId}=(await admin.call('/me')).data;
    await env.db.prepare("INSERT INTO platform_admins(user_id,role) VALUES(?,'owner')").bind(adminId).run();
    const central=(path,body)=>admin.call('/platform/conecta/'+path,body);
    const city=(await central('entity',{kind:'city',name:'Baños',slug:'banos'})).data.id;
    const hotel=(await central('entity',{kind:'hotel',name:'Mirador Demo',slug:'mirador-demo'})).data.id;
    assert.ok(city && hotel);
    assert.equal((await env.call('/conecta/directory?slug=mirador-demo')).status,404);
    const preview=await central('import',{preview:true,items:[{kind:'city',name:'Baños',slug:'banos'}]});
    assert.deepEqual(preview.data.duplicates,['banos']);
    assert.equal((await central('import',{items:[{kind:'city',name:'Otra ciudad',slug:'otra-ciudad'},{kind:'city',name:'Baños',slug:'banos'}]})).status,409);
    assert.equal(await env.db.prepare("SELECT id FROM conecta_entities WHERE slug='otra-ciudad'").first(),null);
    for(const [id,name] of [[city,'Baños'],[hotel,'Mirador Demo']])
      assert.equal((await central('entity',{id,name,revision:1,state:'published'})).status,200);
    assert.equal((await central('relation',{id:hotel,targetId:city,kind:'located_in'})).status,200);
    assert.equal((await env.call('/conecta/directory?slug=banos')).data.related[0].id,hotel);
    const restaurant=(await central('entity',{kind:'restaurant',name:'Mesa Demo',slug:'mesa-demo'})).data.id;
    const table={entityId:restaurant,kind:'table',label:'Mesa 1'};
    assert.equal((await outsider.call('/conecta/resources',table)).status,403);
    assert.equal((await central('resources',table)).status,200);
    assert.equal((await central('resources',table)).status,409);
    assert.equal((await central('resources',{...table,kind:'guide'})).status,400);
    assert.equal((await central('resources',{...table,kind:'menu_item',label:'Menú del día',priceCents:850})).status,200);
    assert.equal((await central('resources?entity='+restaurant)).data.items.length,2);
    assert.deepEqual((await outsider.call('/conecta/resources?entity='+restaurant)).data.items,[]);
    const company=await owner.call('/operators',{name:'Mirador'});
    assert.ok(company.data.id,JSON.stringify(company));
    const operatorId=company.data.id;
    assert.equal((await outsider.call('/conecta/claim',{id:hotel,operatorId,evidence:'Prueba'})).status,403);
    assert.equal((await owner.call('/conecta/profile',{id:hotel,name:'Nueva ficha',revision:2})).status,403);
    const claim=await owner.call('/conecta/claim',{id:hotel,operatorId,evidence:'Acreditación de prueba'});
    assert.ok(claim.data.id,JSON.stringify(claim));
    assert.equal((await central('review',{id:claim.data.id,state:'approved'})).status,200);
    const {profile}=(await owner.call('/conecta/profile?slug=mirador-demo')).data;
    assert.equal((await owner.call('/conecta/profile',{id:hotel,name:'Mirador actualizado',revision:profile.revision})).status,200);
    assert.equal((await owner.call('/conecta/profile',{id:hotel,name:'Edición antigua',revision:profile.revision})).status,409);
    assert.equal((await env.call('/conecta/directory?slug=mirador-demo')).data.entity.name,'Mirador actualizado');
    const service=await owner.call('/conecta/service',{entityId:hotel,name:'Habitación doble',priceCents:4500});
    assert.ok(service.data.id,JSON.stringify(service));
    const dates={serviceId:service.data.id,start:'2090-01-01',end:'2090-01-04'};
    assert.equal((await owner.call('/conecta/slot',{...dates,capacity:1})).status,200);
    const reservation={...dates,quantity:1,totalCents:13500};
    const results=await Promise.all([outsider.call('/conecta/booking',reservation),admin.call('/conecta/booking',reservation)]);
    assert.deepEqual(results.map(r=>r.status).sort(),[200,409]);
    const inventory=()=>central('services?entity='+hotel);
    const soldOut=(await inventory()).data.slots;
    assert.equal(soldOut.length,3);
    assert.ok(soldOut.every(slot=>slot.available===0&&slot.reserved===1));
    assert.ok((await env.call('/conecta/services?entity='+hotel)).data.slots.every(slot=>slot.available===0));

    const winner=results[0].status===200?outsider:admin;
    const loser=winner===admin?outsider:admin;
    const bookingId=results.find(r=>r.status===200).data.id;
    assert.equal((await winner.call('/conecta/itinerary')).data.items[0].id,bookingId);
    assert.equal((await owner.call('/conecta/agenda')).data.items[0].id,bookingId);
    assert.equal((await loser.call('/conecta/transition',{id:bookingId,state:'cancelled'})).status,403);
    assert.equal((await winner.call('/conecta/transition',{id:bookingId,state:'cancelled'})).status,200);
    assert.ok((await inventory()).data.slots.every(slot=>slot.available===1&&slot.reserved===0));    const replacement=await loser.call('/conecta/booking',reservation);
    assert.equal(replacement.status,200);
    const employee=await verifiedActor(env,'conecta-reception');
    const {id:employeeId}=(await employee.call('/me')).data;
    await env.db.prepare("INSERT INTO memberships(user_id,operator_id,role) VALUES(?,?,'driver')").bind(employeeId,operatorId).run();
    await env.db.prepare('INSERT INTO organization_membership_settings(user_id,operator_id,revision,updated_by,updated_at) VALUES(?,?,1,?,?)').bind(employeeId,operatorId,adminId,Date.now()).run();
    await env.db.prepare("INSERT INTO organization_member_roles(user_id,operator_id,role) VALUES(?,?,'tour_guide')").bind(employeeId,operatorId).run();
    assert.equal((await employee.call('/conecta/transition',{id:replacement.data.id,state:'checked_in'})).status,403);
    await env.db.prepare("UPDATE organization_member_roles SET role='lodging_reception' WHERE user_id=? AND operator_id=?").bind(employeeId,operatorId).run();
    assert.ok((await employee.call('/conecta/agenda')).data.items.some(item=>item.id===replacement.data.id));
    const room=await owner.call('/conecta/room',{serviceId:service.data.id,label:'101'});
    assert.equal(room.status,200,JSON.stringify(room));
    assert.equal((await employee.call('/conecta/transition',{id:replacement.data.id,state:'checked_in'})).status,200);
    assert.equal((await employee.call('/conecta/service',{entityId:hotel,name:'Cambio',priceCents:10})).status,403);
    assert.equal((await owner.call('/conecta/transition',{id:replacement.data.id,state:'completed'})).status,200);
    const rooms=()=>employee.call('/conecta/rooms?entity='+hotel);
    assert.equal((await rooms()).data.items[0].state,'cleaning');
    assert.equal((await employee.call('/conecta/room-ready',{id:room.data.id})).status,200);
    assert.equal((await rooms()).data.items[0].state,'ready');
  } finally {await env.mf.dispose();}
});

test('Two territories share ticket destination, lodging inventory and reception across accounts',async()=>{
  const r=await runtime({developmentAuth:false,pilot:true});
  try {
    const [admin,owner,traveler,second]=await Promise.all(['admin','owner','traveler','second'].map(name=>verifiedActor(r,'entity-journey-'+name)));
    const adminId=(await admin.call('/me')).data.id;
    await r.db.prepare("INSERT INTO platform_admins(user_id,role) VALUES(?,'owner')").bind(adminId).run();
    const operatorId=(await owner.call('/operators',{name:'Operadora de aceptación'})).data.id;
    const pilot=(path,body)=>owner.call('/pilot/'+path,{operatorId,...body});
    const central=(path,body)=>admin.call('/platform/conecta/'+path,body);
    assert.equal((await pilot('prepare',{city:'Cuenca',acknowledge:true})).status,200);
    for(const [index,[city,slug]] of [['Baños de Agua Santa','banos'],['Manta','manta']].entries()){
      const create=async(kind,name,key)=>{
        const draft=await central('entity',{kind,name,slug:key});
        assert.equal(draft.status,200,JSON.stringify(draft));
        const published=await central('entity',{id:draft.data.id,name,revision:1,state:'published'});
        assert.equal(published.status,200,JSON.stringify(published));
        return draft.data.id;
      };
      const cityId=await create('city',city,slug);
      const hotel=await create('hotel','Hotel piloto de '+city,'hotel-'+slug);
      assert.equal((await central('relation',{id:hotel,targetId:cityId,kind:'located_in'})).status,200);
      const claim=await owner.call('/conecta/claim',{id:hotel,operatorId,evidence:'Fixture de aceptación'});
      assert.equal((await central('review',{id:claim.data.id,state:'approved'})).status,200);
      const vehicle=await pilot('vehicle',{type:'bus',capacity:12,model:'Bus '+city});
      assert.equal(vehicle.status,200,JSON.stringify(vehicle));
      const departureDate=new Date(Date.now()-18000000+(index+1)*86400000);
      const trip=await pilot('publish',{vehicleId:vehicle.data.id,origin:'Cuenca',destination:city,
        priceCents:1200,durationMinutes:120,departLocal:departureDate.toISOString().slice(0,16),pickup:'Punto de salida',dropoff:'Punto de llegada'});
      assert.equal(trip.status,200,JSON.stringify(trip));
      const ticket=await traveler.call('/bookings',{departureId:trip.data.departureId,seatNumbers:[1],quotedPriceCents:1200,
        passengers:['Pasajero sintético'],contactPhone:'+593991234567'});
      assert.equal(ticket.status,200,JSON.stringify(ticket));
      assert.deepEqual(ticket.data.booking.destinationPlace,{name:city,slug});
      assert.ok((await r.call('/conecta/directory?slug='+slug)).data.related.some(item=>item.id===hotel));
      const service=(await owner.call('/conecta/service',{entityId:hotel,name:'Habitación piloto',priceCents:2000})).data.id;
      const room=(await owner.call('/conecta/room',{serviceId:service,label:'101'})).data.id;
      const start=departureDate.toISOString().slice(0,10),end=new Date(Date.parse(start)+86400000).toISOString().slice(0,10);
      assert.equal((await owner.call('/conecta/slot',{serviceId:service,start,end,capacity:1})).status,200);
      const reserve={serviceId:service,start,end,quantity:1,totalCents:2000};
      const outcomes=await Promise.all([traveler.call('/conecta/booking',reserve),second.call('/conecta/booking',reserve)]);
      assert.deepEqual(outcomes.map(result=>result.status).sort(),[200,409]);
      const booked=outcomes.find(result=>result.status===200).data.id;
      assert.equal((await central('services?entity='+hotel)).data.slots[0].available,0);
      assert.ok((await owner.call('/conecta/agenda')).data.items.some(item=>item.id===booked));
      assert.equal((await owner.call('/conecta/transition',{id:booked,state:'checked_in'})).status,200);
      assert.equal((await owner.call('/conecta/transition',{id:booked,state:'completed'})).status,200);
      assert.equal((await owner.call('/conecta/room-ready',{id:room})).status,200);
      if(index===1){
        const components=[];
        for(const [kind,name] of [['restaurant','Brisa de Manabí Demo'],['agency','Pacífico Rutas Demo'],['attraction','Mirador de la Costa Demo']]){
          const place=await create(kind,name,kind+'-manta');
          assert.equal((await central('relation',{id:place,targetId:cityId,kind:'located_in'})).status,200);
          const claim=await owner.call('/conecta/claim',{id:place,operatorId,evidence:'Fixture Manta'});
          assert.equal((await central('review',{id:claim.data.id,state:'approved'})).status,200);
          const product=await owner.call('/conecta/service',{entityId:place,name,priceCents:1000});
          assert.equal(product.status,200,JSON.stringify(product));
          const startsAt=new Date(Date.now()+4*86400000+components.length*3600000).toISOString();
          assert.equal((await owner.call('/conecta/slot',{serviceId:product.data.id,start:startsAt,capacity:2})).status,200);
          components.push({serviceId:product.data.id,start:startsAt});
        }
        const listed=(await r.call('/conecta/directory?slug=manta')).data.related;
        for(const kind of ['hotel','restaurant','agency','attraction'])assert.ok(listed.some(item=>item.kind===kind));
        const draft=await second.call('/conecta/save-package',{name:'Recorrido de Manta',components});
        assert.equal(draft.status,200,JSON.stringify(draft));
        const packageReceipt=await second.call('/conecta/buy-package',{id:draft.data.id,revision:1,quantity:1,quotedPriceCents:3000,
          participants:{1:['Participante demo'],2:['Participante demo']}});
        assert.equal(packageReceipt.status,200,JSON.stringify(packageReceipt));
        const agenda=(await owner.call('/conecta/agenda')).data.items;
        for(const service of components)assert.ok(agenda.some(item=>item.service_id===service.serviceId));
      }
    }
    if(process.env.ENTITY_TEST_JOURNEY==='true'){
      const env={...process.env,DB:r.db};
      for(let pass=0;pass<30;pass++){
        await publishEntityContext(env);
        await publishEntityOperations(env);
        const progress=await r.db.prepare(`SELECT done,
          (SELECT count(*) FROM entity_outbox)+(SELECT count(*) FROM entity_operations_outbox) pending
          FROM entity_operations_initial_load WHERE singleton=1`).first();
        if(progress.done&&!progress.pending)break;
      }
      assert.equal((await r.db.prepare('SELECT count(*) n FROM entity_operations_outbox').first()).n,0);
      for(const slug of ['banos','manta']){
        const city=await r.db.prepare(`SELECT m.entity_id FROM entity_directory_ids m
          JOIN conecta_entities e ON e.id=m.place_id WHERE e.slug=?`).bind(slug).first();
        const graph=await entityClient(env).graph(city.entity_id);
        assert.ok(graph.edges.some(edge=>edge.type==='located_in'&&edge.target_id===city.entity_id));
      }
    }
  }finally{await r.mf.dispose();}
});
