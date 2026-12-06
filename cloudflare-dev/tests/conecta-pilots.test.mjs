import test from 'node:test';
import assert from 'node:assert/strict';
import {runtime} from './runtime.mjs';
import {verifiedActor} from './verified-actor.mjs';
import {publishConectaDemo} from '../standard-conecta-demo.mjs';
import {PAGES_ORIGIN,requireOrigin} from '../identity.mjs';

test('Explicit demo activation produces bookable pilot catalogs and a failed date change leaves the original rooms intact',async()=>{
  const r=await runtime({developmentAuth:false,pilot:true});
  try{
    const enabled={DB:r.db,CONECTA_DEMO_CATALOG:'true'};
    assert.deepEqual(await publishConectaDemo({DB:r.db}),{enabled:false});
    await publishConectaDemo(enabled);
    await publishConectaDemo(enabled);
    const published=(await r.call('/conecta/directory?kind=city')).data.items;
    assert.ok(['cuenca','macas','puyo','tena'].every(slug=>published.some(item=>item.slug===slug)));
    const pilotSlugs=['banos','cuenca','guayaquil','macas','manta','puyo','quito'];
    const cities=published.filter(item=>pilotSlugs.includes(item.slug));
    assert.deepEqual(cities.map(city=>city.slug),pilotSlugs);
    assert.equal((await r.call('/conecta/campaigns')).data.items.length,7);
    const packages=(await r.call('/conecta/packages')).data.items;
    assert.ok(packages.some(item=>item.name.startsWith('Fin de semana')&&item.operated_by_conecta===1));
    assert.ok(packages.some(item=>item.name.startsWith('Costa manabita')));
    const catalog=await r.call('/catalog');
    assert.equal(catalog.status,200,JSON.stringify(catalog));
    assert.deepEqual([...new Set(catalog.data.departures.map(item=>item.destination))].sort(),['Baños de Agua Santa','Cuenca','Guayaquil','Macas','Manta','Puyo','Quito']);
    for(const city of cities){
      const {related}=(await r.call('/conecta/directory?slug='+city.slug)).data;
      assert.equal(related.length,7);
      for(const place of related){
        assert.equal(place.demo,1);
        assert.match(JSON.parse(place.attributes).photo,/^\/assets\//);
      }
      const restaurant=related.find(place=>place.kind==='restaurant');
      assert.equal((await r.call('/conecta/menu?entity='+restaurant.id)).data.items.length,3);
    }
    const [traveler,other,admin]=await Promise.all(['traveler','other','admin'].map(name=>verifiedActor(r,'fixture-'+name)));
    const central=(path,body)=>admin.call('/platform/conecta/'+path,body);
    await r.db.prepare("INSERT INTO platform_admins(user_id,role) VALUES(?,'owner')").bind((await admin.call('/me')).data.id).run();
    const hotel=(await r.call('/conecta/directory?slug=casa-helechos')).data.entity;
    assert.equal((await other.call('/platform/conecta/demo-manage',{id:hotel.id})).status,403);
    assert.equal((await central('demo-manage',{id:hotel.id})).status,200);
    const {items,slots}=(await r.call('/conecta/services?entity='+hotel.id)).data;
    const serviceId=items[0].id, starts=i=>slots[i].starts_at;
    const payload={serviceId,start:starts(0),end:starts(2),quantity:1,totalCents:8400};
    const booking=await traveler.call('/conecta/booking',payload);
    assert.equal(booking.status,200,JSON.stringify(booking));
    const id=booking.data.id;
    const move={id,start:starts(1),revision:1,requestId:crypto.randomUUID()};
    assert.equal((await other.call('/conecta/reschedule',move)).status,404);
    const block=await other.call('/conecta/booking',{...payload,start:starts(2),end:starts(3),quantity:4,totalCents:16800});
    assert.equal(block.status,200,JSON.stringify(block));
    assert.equal((await traveler.call('/conecta/reschedule',move)).status,409);
    const get=()=>traveler.call('/conecta/itinerary');
    assert.equal((await get()).data.items[0].starts_at,starts(0));
    assert.equal((await other.call('/conecta/transition',{id:block.data.id,state:'cancelled'})).status,200);
    assert.equal((await traveler.call('/conecta/reschedule',move)).status,200);
    assert.equal((await traveler.call('/conecta/reschedule',move)).data.id,id);
    assert.equal((await traveler.call('/conecta/reschedule',{id,start:starts(3),revision:1})).status,409);
    const current=(await get()).data.items[0];
    assert.deepEqual([current.id,current.starts_at,current.total_cents,current.slot_count,current.schedule_revision],[id,starts(1),8400,2,2]);
    assert.deepEqual((await central('services?entity='+hotel.id)).data.slots.slice(0,3).map(slot=>slot.reserved),[0,1,1]);
    assert.ok((await admin.call('/conecta/agenda?entity='+hotel.id)).data.items.some(item=>item.id===id&&item.starts_at===starts(1)));
    assert.doesNotThrow(()=>requireOrigin(new Request(PAGES_ORIGIN+'/api/conecta/reschedule',{headers:{Origin:PAGES_ORIGIN}}),Error));
  }finally{await r.mf.dispose();}
});
