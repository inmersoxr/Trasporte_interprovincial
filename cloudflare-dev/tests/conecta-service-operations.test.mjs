import test from 'node:test';
import assert from 'node:assert/strict';
import { runtime } from './runtime.mjs';
import { verifiedActor } from './verified-actor.mjs';
import { entityClient, publishEntityOperations } from '../standard-entity.mjs';
import { APP_ORIGIN } from '../identity.mjs';

test('Conecta shares restaurant, tour and admission operations with the private Entity outbox',async()=>{
  const r=await runtime({developmentAuth:false});
  try {
    const [admin,owner,buyer,outsider]=await Promise.all(['admin','owner','buyer','outsider'].map(name=>verifiedActor(r,'service-ops-'+name)));
    const adminId=(await admin.call('/me')).data.id;
    await r.db.prepare("INSERT INTO platform_admins(user_id,role) VALUES(?,'owner')").bind(adminId).run();
    const central=(path,body)=>admin.call('/platform/conecta/'+path,body);
    const business=(path,body)=>owner.call('/conecta/'+path,body);
    const {id:operatorId}=(await owner.call('/operators',{name:'Operadora sintética de turismo'})).data;
    const start=new Date(Date.now()+3600000).toISOString();
    const createPlace=async(kind)=>{
      const draft=await central('entity',{kind,name:'Prueba '+kind,slug:kind+'-operativo'});
      assert.equal(draft.status,200,JSON.stringify(draft));
      const id=draft.data.id;
      assert.equal((await central('entity',{id,name:'Prueba '+kind,revision:1,state:'published'})).status,200);
      const claim=await business('claim',{id,operatorId,evidence:'Fixture de aceptación'});
      assert.equal(claim.status,200,JSON.stringify(claim));
      assert.equal((await central('review',{id:claim.data.id,state:'approved'})).status,200);
      const service=await business('service',{entityId:id,name:'Servicio '+kind,priceCents:1000});
      assert.equal(service.status,200,JSON.stringify(service));
      const offer={serviceId:service.data.id,start};
      assert.equal((await business('slot',{...offer,capacity:1})).status,200);
      return {id,offer};
    };
    const resource=async(entityId,kind,label,priceCents)=>{
      const result=await business('resources',{entityId,kind,label,priceCents});
      assert.equal(result.status,200,JSON.stringify(result));
      return result.data.id;
    };
    const restaurant=await createPlace('restaurant');
    const table=await resource(restaurant.id,'table','Mesa 1');
    const dish=await resource(restaurant.id,'menu_item','Plato del día',750);
    assert.deepEqual((await r.call('/conecta/menu?entity='+restaurant.id)).data.items.map(item=>item.id),[dish]);
    const reserve={...restaurant.offer,totalCents:1000,quantity:1};
    assert.equal((await outsider.call('/conecta/counter-booking',reserve)).status,403);
    const race=await Promise.all([buyer.call('/conecta/booking',reserve),business('counter-booking',reserve)]);
    assert.deepEqual(race.map(result=>result.status).sort(),[200,409]);
    const booked=race.find(result=>result.status===200).data.id;
    assert.equal((await central('services?entity='+restaurant.id)).data.slots[0].available,0);
    assert.equal((await business('itinerary')).data.items.length,0);
    const command={bookingId:booked,tableId:table,items:[{id:dish,quantity:2}],requestId:crypto.randomUUID()};
    assert.equal((await outsider.call('/conecta/order',command)).status,403);
    const order=await business('order',command);
    assert.equal(order.status,200,JSON.stringify(order));
    assert.equal((await business('order',command)).data.id,order.data.id);
    assert.equal((await business('order',{...command,requestId:crypto.randomUUID()})).status,409);
    assert.equal((await business('transition',{id:booked,state:'completed'})).status,409);
    const query='orders?entity='+restaurant.id;
    assert.equal((await outsider.call('/conecta/'+query)).status,403);
    const snapshot=(await business(query)).data.items[0];
    assert.equal(snapshot.total_cents,1500);
    assert.equal(snapshot.lines[0].quantity,2);
    assert.equal((await business('order-status',{id:order.data.id,state:'served',revision:1})).status,409);
    for(const [i,state] of ['ready','served','closed'].entries()){
      assert.equal((await business('order-status',{id:order.data.id,state,revision:i+1})).status,200);
    }
    assert.equal((await business(query)).data.items[0].state,'closed');
    assert.equal((await business('agenda?entity='+restaurant.id)).data.items[0].state,'completed');

    const agency=await createPlace('agency');
    const guide=await resource(agency.id,'guide','Guía sintético');
    const assign={serviceId:agency.offer.serviceId,startsAt:start,guideId:guide};
    assert.equal((await outsider.call('/conecta/tour-guide',assign)).status,403);
    assert.equal((await business('tour-guide',{...assign,guideId:table})).status,409);
    assert.equal((await business('tour-guide',assign)).status,200);
    assert.equal((await business('tour-departures?entity='+agency.id)).data.items[0].guide_id,guide);
    const replacement=await resource(agency.id,'guide','Guía de reemplazo');
    assert.equal((await business('tour-guide',{...assign,guideId:replacement})).status,409);
    assert.equal((await business('tour-guide',{...assign,expectedGuideId:guide,guideId:replacement})).status,200);
    assert.equal((await business('tour-departures?entity='+agency.id)).data.items[0].guide_id,replacement);
    const tour=await buyer.call('/conecta/booking',{...agency.offer,totalCents:1000,quantity:1,participants:['Participante de prueba']});
    assert.equal(tour.status,200,JSON.stringify(tour));
    assert.deepEqual(JSON.parse((await business('agenda?entity='+agency.id)).data.items[0].participants),['Participante de prueba']);
    const attraction=await createPlace('attraction');
    const entry=await business('counter-booking',{...attraction.offer,totalCents:1000,quantity:1});
    assert.equal(entry.status,200,JSON.stringify(entry));
    const passes=[[agency,tour],[attraction,entry]];
    for(const [place,result] of passes){
      const data={pass:'RUTASEC-CONECTA:'+result.data.id,entityId:place.id};
      assert.equal((await outsider.call('/conecta/admit',data)).status,403);
      assert.equal((await business('admit',{...data,entityId:restaurant.id})).status,403);
      assert.equal((await business('admit',data)).status,200);
      assert.equal((await business('admit',data)).status,409);
    }

    const outbox=(await r.db.prepare('SELECT payload FROM entity_operations_outbox ORDER BY seq').all()).results.map(row=>JSON.parse(row.payload));
    const links=outbox.flatMap(batch=>batch.relations||[]);
    for(const kind of ['serves_booking','serves_table','includes_menu_item','guided_by'])assert.ok(links.some(edge=>edge.type===kind));
    assert.ok(links.some(edge=>edge.type==='guided_by'&&edge.target.key===guide&&edge.valid_to));
    const orderStates=outbox.flatMap(batch=>batch.entities||[]).filter(entity=>entity.key===order.data.id).map(entity=>entity.state.status);
    assert.deepEqual(orderStates,['kitchen','ready','served','closed']);
    assert.doesNotMatch(JSON.stringify(outbox),/Participante de prueba|Plato del día/);

    if(process.env.CONECTA_B2_BROWSER==='true')await verifyBrowser(r,owner,'restaurant-operativo');

    if(process.env.ENTITY_TEST_SERVICE_OPS==='true'){
      const env={...process.env,DB:r.db};
      let entityOrderId,entityDepartureId;
      const transport=async(url,request)=>{
        const response=await fetch(url,request);
        if(request.body&&response.ok){
          const batch=JSON.parse(request.body);
          const result=await response.clone().json();
          for(const [i,entity] of (batch.entities||[]).entries()){
            if(entity.namespace==='conecta:order'&&entity.key===order.data.id)entityOrderId=result.entities[i];
            if(entity.namespace==='conecta:slot'&&entity.key===agency.offer.serviceId+'/'+start)entityDepartureId=result.entities[i];
          }
        }
        return response;
      };
      for(let i=0;i<35;i++){
        await publishEntityOperations(env,transport);
        const {pending,done} = await r.db.prepare(`SELECT (SELECT count(*) FROM entity_operations_outbox) pending,done
          FROM entity_operations_initial_load WHERE singleton=1`).first();
        if(!pending&&done)break;
      }
      assert.equal((await r.db.prepare('SELECT count(*) n FROM entity_operations_outbox').first()).n,0);
      assert.ok(entityOrderId&&entityDepartureId);
      const client=entityClient({...env,ENTITY_API_TOKEN:env.ENTITY_OPERATIONS_API_TOKEN});
      const orderGraph=await client.graph(entityOrderId);
      for(const kind of ['serves_booking','serves_table','includes_menu_item'])assert.ok(orderGraph.edges.some(edge=>edge.type===kind));
      const departureGraph=await client.graph(entityDepartureId);
      assert.equal(departureGraph.edges.filter(edge=>edge.type==='guided_by').length,1);
    }
  }finally{await r.mf.dispose();}
});


async function verifyBrowser(r,actor,slug){
  const {chromium}=await import('playwright');
  const {browserPath}=await import('./browser-path.mjs');
  const {readFile,mkdir}=await import('node:fs/promises');
  const browser=await chromium.launch({executablePath:browserPath,args:['--no-sandbox']});
  try{
    const page=await browser.newPage({viewport:{width:390,height:844}});
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.route(APP_ORIGIN+'/**',async route=>{
      const request=route.request();
      const url=new URL(request.url());
      if(url.pathname.startsWith('/standard-api/')){
        const response=await r.mf.dispatchFetch(APP_ORIGIN+url.pathname.slice('/standard-api'.length)+url.search,{
          method:request.method(),headers:{Cookie:actor.cookie,Origin:APP_ORIGIN,'Content-Type':'application/json'},body:request.postData()||undefined
        });
        return route.fulfill({status:response.status,headers:Object.fromEntries(response.headers),body:Buffer.from(await response.arrayBuffer())});
      }
      const file=url.pathname.endsWith('/')?url.pathname+'index.html':url.pathname;
      const mime=file.endsWith('.css')?'text/css':/\.m?js$/.test(file)?'text/javascript':'text/html';
      try{return await route.fulfill({contentType:mime,body:await readFile(new URL('../out/public'+file,import.meta.url))});}
      catch{return route.fulfill({status:404});}
    });
    await page.goto(APP_ORIGIN+'/conecta/?'+new URLSearchParams({slug}));
    await page.getByRole('heading',{name:'Menú',exact:true}).waitFor();
    await page.getByText('Comandas y servicio',{exact:true}).click();
    const order=page.locator('article').filter({has:page.getByRole('heading',{name:'Mesa 1',exact:true})});
    await order.getByText('Cerrada',{exact:true}).waitFor();
    assert.ok(await order.getByText('2 × Plato del día').isVisible());
    assert.deepEqual(errors,[]);
    const output=new URL('../qa-output/',import.meta.url);
    await mkdir(output,{recursive:true});
    await page.screenshot({path:new URL('conecta-comandas-390.png',output).pathname,fullPage:true});
  }finally{await browser.close();}
}
