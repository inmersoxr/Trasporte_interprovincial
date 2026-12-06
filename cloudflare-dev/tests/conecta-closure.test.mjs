import test from 'node:test';
import assert from 'node:assert/strict';
import {runtime} from './runtime.mjs';
import {verifiedActor} from './verified-actor.mjs';
import {publishConectaDemo,demoTerritories} from '../standard-conecta-demo.mjs';
import {destinationContext} from '../standard-conecta-destinations.mjs';
import {APP_ORIGIN} from '../identity.mjs';
import {rows} from '../standard-api.mjs';
import {entityClient,publishEntityContext,publishEntityOperations} from '../standard-entity.mjs';

test('Seven pilots share inventory, package changes, hotel reception, journey and business data',async()=>{
  const r=await runtime({developmentAuth:false,pilot:true});
  try{
    await publishConectaDemo({DB:r.db,CONECTA_DEMO_CATALOG:'true'});
    const [admin,traveler,other]=await Promise.all(['admin','traveler','other'].map(name=>verifiedActor(r,'closure-'+name)));
    const adminId=(await admin.call('/me')).data.id,travelerId=(await traveler.call('/me')).data.id;
    await r.db.prepare("INSERT INTO platform_admins(user_id,role) VALUES(?,'owner')").bind(adminId).run();
    const central=(path,body)=>admin.call('/platform/conecta/'+path,body);
    const publicApi=(path)=>r.call('/conecta/'+path);
    const sales=(actor)=>actor.call('/conecta/my-packages').then(res=>res.data.sales);
    const get=(sql,...args)=>r.db.prepare(sql).bind(...args).first();
    const ok=async promise=>{const result=await promise;assert.equal(result.status,200,JSON.stringify(result));return result.data;};
    const catalog=(await ok(r.call('/catalog'))).departures;
    const packages=(await ok(publicApi('packages'))).items;
    for(const slug of demoTerritories){
      const {entity:city,related}=await ok(publicApi('directory?slug='+slug));
      assert.equal(related.length,7,slug);
      const carrier=related.find(place=>place.kind==='carrier');
      assert.ok(catalog.some(d=>d.destination===city.name&&d.operatorId===carrier.transport_operator_id),slug);
      assert.equal((await ok(publicApi('campaigns?entity='+city.id))).items[0].slug,slug);
      const shop=related.find(place=>place.kind==='shop');
      assert.ok((await ok(publicApi('products?entity='+shop.id))).items[0].available>0,slug);
      const agency=related.find(place=>place.kind==='agency');
      const offer=packages.find(p=>p.agencyId===agency.id);
      assert.ok(offer,slug);
      await ok(traveler.call('/conecta/quote-package',{id:offer.id,revision:offer.revision,quantity:1,transport:{
        0:{seatNumbers:[1],passengers:['Pasajera de prueba'],contactPhone:'+593990000000'}
      }}));
    }

    const {entity:city,related}=await ok(publicApi('directory?slug=puyo'));
    const hotel=related.find(place=>place.kind==='hotel'),shop=related.find(place=>place.kind==='shop');
    const agency=related.find(place=>place.kind==='agency'),gad=related.find(place=>place.kind==='gad');
    const product=(await ok(publicApi('products?entity='+shop.id))).items[0];
    const {items}=await ok(publicApi('services?entity='+hotel.id));
    const room=items[0];
    for(const place of [hotel,shop,gad])await ok(central('demo-manage',{id:place.id}));
    const today=new Date(Date.now()-18000000).toISOString().slice(0,10);
    const tomorrow=new Date(Date.parse(today)+86400000).toISOString().slice(0,10);
    await ok(central('slot',{serviceId:room.id,start:today,end:tomorrow,capacity:1}));
    const counter={serviceId:room.id,start:today,end:tomorrow,quantity:1,totalCents:room.price_cents,participants:['Huésped de prueba']};
    assert.equal((await other.call('/conecta/counter-booking',counter)).status,403);
    const walkIn=await ok(admin.call('/conecta/counter-booking',counter));
    assert.equal((await traveler.call('/conecta/booking',{...counter,participants:[]})).status,409);
    const pass={pass:'RUTASEC-CONECTA:'+walkIn.id,entityId:hotel.id};
    assert.equal((await traveler.call('/conecta/admit',pass)).status,403);
    assert.equal((await admin.call('/conecta/admit',{...pass,entityId:shop.id})).status,403);
    await ok(admin.call('/conecta/admit',pass));
    assert.equal((await admin.call('/conecta/admit',pass)).status,409);
    await ok(admin.call('/conecta/transition',{id:walkIn.id,state:'completed'}));
    assert.ok(!(await ok(admin.call('/conecta/rooms?entity='+hotel.id))).items.every(r=>r.state==='ready'));
    assert.ok(!(await ok(traveler.call('/conecta/timeline'))).items.some(item=>item.id===walkIn.id));

    const [previous,next]=packages.filter(p=>p.agencyId===agency.id);
    const buy=await ok(traveler.call('/conecta/buy-package',{id:previous.id,revision:previous.revision,quantity:1,quotedPriceCents:previous.price_cents,
      transport:{0:{seatNumbers:[1],passengers:['Pasajera de prueba'],contactPhone:'+593990000000'}}}));
    const sale=(await sales(traveler)).find(x=>x.id===buy.id),oldTicket=JSON.parse(sale.items).find(x=>x.ticketId).ticketId;
    const hotelLine=JSON.parse(next.components).find(x=>x.serviceId===room.id);
    const blocker=await ok(other.call('/conecta/booking',{serviceId:room.id,start:hotelLine.start,end:hotelLine.end,quantity:4,totalCents:room.price_cents*4}));
    const change={id:sale.id,targetId:next.id,revision:1};
    assert.equal((await other.call('/conecta/reschedule-package',change)).status,404);
    assert.equal((await traveler.call('/conecta/reschedule-package',change)).status,409);
    assert.equal((await get('SELECT status FROM bookings WHERE id=?',oldTicket)).status,'confirmed');
    assert.equal((await sales(traveler))[0].package_id,previous.id);
    await ok(other.call('/conecta/transition',{id:blocker.id,state:'cancelled'}));
    const stable={...change,requestId:crypto.randomUUID()};
    assert.equal((await ok(traveler.call('/conecta/reschedule-package',stable))).id,sale.id);
    assert.equal((await ok(traveler.call('/conecta/reschedule-package',stable))).id,sale.id);
    const moved=(await sales(traveler)).find(x=>x.id===sale.id);
    assert.equal(moved.package_id,next.id);
    assert.equal(moved.price_cents,sale.price_cents);
    assert.equal(moved.revision,2);
    const newTicket=JSON.parse(moved.items).find(x=>x.ticketId).ticketId;
    assert.equal((await get('SELECT status FROM bookings WHERE id=?',oldTicket)).status,'cancelled');
    assert.equal((await get('SELECT status FROM bookings WHERE id=?',newTicket)).status,'confirmed');
    assert.equal((await get("SELECT count(*) n FROM entity_operations_outbox WHERE payload LIKE '%books_package%'")).n>=2,true);
    const transportDate=(await get('SELECT service_at FROM bookings WHERE id=?',newTicket)).service_at;
    for(const [expected,journey] of [['before',{}],['during',{status:'running'}],
      ['arrival',{status:'completed',finishedAt:Date.now()-2000}],['after',{status:'completed',finishedAt:Date.now()-2*86400000}]]){
      const destination=await destinationContext(r.db,rows,city.name,transportDate,travelerId,journey);
      assert.equal(destination.destinationStage,expected);
      if(expected==='after')assert.ok(destination.destinationRecommendations.every(item=>item.kind!=='hotel'));
    }
    await ok(traveler.call('/conecta/cancel-package',{id:moved.id}));
    assert.equal((await get('SELECT status FROM bookings WHERE id=?',newTicket)).status,'cancelled');

    const ad=await ok(central('home-ads',{title:'Artesanías del Puyo',actionLabel:'Ver tienda',targetKind:'place',targetValue:shop.slug,
      priority:65,state:'published'})),touch=crypto.randomUUID();
    for(const kind of ['view','click','click']){
      const event=await r.mf.dispatchFetch(APP_ORIGIN+'/api/conecta/home-ad-event',{method:'POST',
        headers:{Origin:APP_ORIGIN,'Content-Type':'application/json'},body:JSON.stringify({id:touch,adId:ad.id,kind})});
      assert.equal(event.status,200);
    }
    const order={productId:product.id,quantity:product.available,quotedPriceCents:product.price_cents,adTouch:touch};
    const attempts=await Promise.all([traveler.call('/conecta/product-buy',order),other.call('/conecta/product-buy',order)]);
    assert.deepEqual(attempts.map(x=>x.status).sort(),[200,409]);
    const winner=attempts[0].status===200?traveler:other,id=attempts.find(x=>x.status===200).data.id;
    assert.equal((await ok(publicApi('products?entity='+shop.id))).items[0].available,0);
    assert.equal((await winner.call('/conecta/product-fulfill',{id})).status,403);
    await ok(admin.call('/conecta/product-fulfill',{id}));
    assert.equal((await winner.call('/conecta/product-cancel',{id})).status,409);
    const metrics=await ok(admin.call('/conecta/business-metrics?entity='+shop.id));
    assert.equal(metrics.activeCents,product.available*product.price_cents);
    assert.equal((await other.call('/conecta/business-metrics?entity='+shop.id)).status,403);
    const activity=(await ok(central('home-ads'))).items.find(x=>x.id===ad.id);
    assert.deepEqual([activity.impressions,activity.clicks,activity.conversions],[1,1,1]);
    assert.equal((await ok(admin.call('/conecta/territory?entity='+gad.id))).transport.productSales,1);

    for(let i=0;i<22;i++)await r.db.prepare('INSERT INTO conecta_bookings(id,service_id,traveler_id,quantity,total_cents) VALUES(?,?,?,1,0)').bind(crypto.randomUUID(),room.id,travelerId).run();
    const page=await ok(traveler.call('/conecta/timeline'));
    assert.equal(page.items.length,20);
    const older=await ok(traveler.call('/conecta/timeline?'+new URLSearchParams({cursor:page.next})));
    const keys=[...page.items,...older.items].map(x=>x.key);
    assert.equal(new Set(keys).size,keys.length);
    assert.ok([...page.items,...older.items].some(x=>x.source==='package'&&x.id===sale.id));
    if(process.env.CONECTA_CLOSURE_BROWSER==='true')await checkBrowser(r,traveler);
    if(process.env.CONECTA_CLOSURE_ENTITY==='true')await checkEntity(r,{sale,previous,next,oldTicket,newTicket,product});
  }finally{await r.mf.dispose();}
});

async function checkBrowser(r,traveler){
  const {chromium}=await import('playwright');
  const {browserPath}=await import('./browser-path.mjs');
  const {readFile,mkdir}=await import('node:fs/promises');
  const browser=await chromium.launch({executablePath:browserPath,args:['--no-sandbox']});
  try{
    const page=await browser.newPage(),errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.route('**/*',async route=>{
      const req=route.request(),url=new URL(req.url());
      if(url.origin!==APP_ORIGIN)return route.abort();
      const prefix='/standard-api/';
      if(url.pathname.startsWith(prefix)){
        const res=await r.mf.dispatchFetch(APP_ORIGIN+url.pathname.slice(prefix.length-1)+url.search,{
          method:req.method(),headers:{Cookie:traveler.cookie,Origin:APP_ORIGIN,'Content-Type':'application/json'},
          body:req.postData()||undefined
        });
        return route.fulfill({status:res.status,headers:Object.fromEntries(res.headers),body:Buffer.from(await res.arrayBuffer())});
      }
      const file=url.pathname.endsWith('/')?url.pathname+'index.html':url.pathname;
      const types={webp:'image/webp',png:'image/png',mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html'};
      try{return route.fulfill({contentType:types[file.split('.').at(-1)],body:await readFile(new URL('../out/public'+file,import.meta.url))});}
      catch{return route.fulfill({status:404});}
    });
    const output=new URL('../qa-output/',import.meta.url);
    await mkdir(output,{recursive:true});
    for(const width of [390,1280]){
      await page.setViewportSize({width,height:844});
      for(const slug of demoTerritories){
        const {data:{entity,related}}=await r.call('/conecta/directory?slug='+slug);
        const hotel=related.find(place=>place.kind==='hotel');
        await page.goto(APP_ORIGIN+'/conecta/?slug='+slug);
        await page.getByRole('heading',{name:'Fichas relacionadas',exact:true}).waitFor();
        await page.getByRole('link',{name:'Buscar transporte a '+entity.name,exact:true}).waitFor();
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),slug);
        if(slug==='puyo')await page.screenshot({path:new URL('conecta-destino-puyo-'+width+'.png',output).pathname});
        await page.getByRole('heading',{name:hotel.name,exact:true}).getByRole('link').click();
        await page.getByRole('heading',{name:'Servicios',exact:true}).waitFor();
        assert.equal(new URL(page.url()).searchParams.get('slug'),hotel.slug);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),hotel.slug);
      }
    }
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
}

async function checkEntity(r,{sale,previous,next,oldTicket,newTicket,product}){
  const env={...process.env,DB:r.db};
  const count=async table=>(await r.db.prepare('SELECT count(*) n FROM '+table).first()).n;
  for(let i=0;i<100&&await count('entity_outbox');i++)await publishEntityContext(env);
  assert.equal(await count('entity_outbox'),0);
  const client=entityClient(env);
  for(const slug of demoTerritories){
    const city=await r.db.prepare('SELECT d.entity_id FROM entity_directory_ids d JOIN conecta_entities e ON e.id=d.place_id WHERE e.slug=?')
      .bind(slug).first();
    const graph=await client.graph(city.entity_id);
    assert.equal(graph.edges.filter(edge=>edge.type==='located_in'&&edge.target_id===city.entity_id).length,7,slug);
  }
  const linked=new Map(),expiry=[];
  for(let i=0;i<700;i++){
    const {done}=await r.db.prepare('SELECT done FROM entity_operations_initial_load WHERE singleton=1').first();
    if(done&&!(await count('entity_operations_outbox')))break;
    await publishEntityOperations(env,async(url,request)=>{
      const response=await fetch(url,request);
      const data=request.body?JSON.parse(request.body):{};
      if(!response.ok)throw Error('Entity rejected operation at sequence '+data.provenance?.sequence+
        ' ('+response.status+'): '+JSON.stringify((await response.clone().json()).detail));
      if(data.entities){
        const stored=(await response.clone().json()).entities;
        data.entities.forEach((e,i)=>linked.set(e.key,stored[i]));
      }
      for(const relation of data.relations||[])if(relation.attributes?.ended_at)expiry.push(Date.parse(relation.valid_to));
      return response;
    });
  }
  assert.equal(await count('entity_operations_outbox'),0);
  assert.equal((await r.db.prepare('SELECT done FROM entity_operations_initial_load WHERE singleton=1').first()).done,1);
  assert.equal(expiry.length,2);
  const wait=Math.max(...expiry)-Date.now();
  if(wait>0)await new Promise(resolve=>setTimeout(resolve,wait+20));
  const operations=entityClient({...env,ENTITY_API_TOKEN:env.ENTITY_OPERATIONS_API_TOKEN});
  const graph=await operations.graph(linked.get(sale.id));
  const targets=(kind)=>graph.edges.filter(edge=>edge.type===kind&&edge.source_id===linked.get(sale.id)).map(edge=>edge.target_id);
  assert.deepEqual(targets('books_package'),[linked.get(next.id)]);
  assert.ok(!targets('books_package').includes(linked.get(previous.id)));
  assert.ok(targets('includes_booking').includes(linked.get(newTicket)));
  assert.ok(!targets('includes_booking').includes(linked.get(oldTicket)));
  assert.ok((await operations.graph(linked.get(product.id))).edges.some(edge=>edge.type==='offered_at'));
}
