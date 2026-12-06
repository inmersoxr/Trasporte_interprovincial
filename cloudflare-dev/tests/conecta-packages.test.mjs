import test from 'node:test';
import assert from 'node:assert/strict';
import {runtime} from './runtime.mjs';
import {verifiedActor} from './verified-actor.mjs';
import {APP_ORIGIN} from '../identity.mjs';
import {entityClient,publishEntityOperations} from '../standard-entity.mjs';

test('Personal and agency packages use live hotel, restaurant and transport inventory atomically',async()=>{
  const r=await runtime({developmentAuth:false,pilot:true});
  try {
    const [admin,owner,buyer,other]=await Promise.all(['admin','owner','buyer','other'].map(name=>verifiedActor(r,'package-'+name)));
    const central=(path,body)=>admin.call('/platform/conecta/'+path,body);
    const db=r.db;
    const id=async result=>{const res=await result;assert.equal(res.status,200,JSON.stringify(res));return res.data.id;};
    await db.prepare("INSERT INTO platform_admins(user_id,role) VALUES(?,'owner')").bind((await admin.call('/me')).data.id).run();
    const operatorId=await id(owner.call('/operators',{name:'Operadora turística de prueba'}));
    const pilot=(path,body)=>owner.call('/pilot/'+path,{operatorId,...body});
    assert.equal((await pilot('prepare',{city:'Cuenca',acknowledge:true})).status,200);
    const vehicleId=await id(pilot('vehicle',{type:'bus',capacity:12,model:'Bus piloto'}));
    const date=new Date(Date.now()+2*86400000);
    const day=offset=>new Date(date.getTime()+offset*86400000).toISOString().slice(0,10);
    const trip=await pilot('publish',{vehicleId,origin:'Cuenca',destination:'Baños de Agua Santa',
      priceCents:1200,durationMinutes:180,departLocal:day(0)+'T08:00',pickup:'Salida',dropoff:'Llegada'});
    assert.equal(trip.status,200,JSON.stringify(trip));
    const departureId=trip.data.departureId;
    async function create(kind,name){
      const entity=await id(central('entity',{kind,name,slug:'test-'+kind}));
      await id(central('entity',{id:entity,name,revision:1,state:'published'}));
      const claim=await id(owner.call('/conecta/claim',{id:entity,operatorId,evidence:'Prueba de integración'}));
      await id(central('review',{id:claim,state:'approved'}));
      return entity;
    }
    const cityId=await id(central('entity',{kind:'city',slug:'banos',name:'Baños de Agua Santa'}));
    await id(central('entity',{id:cityId,name:'Baños de Agua Santa',revision:1,state:'published'}));
    const application={kind:'agency',name:'Nuevas rutas conectadas',slug:'nuevas-rutas-conectadas',cityId};
    const enrollment=await id(owner.call('/conecta/onboard',application));
    assert.equal((await r.call('/conecta/directory?slug='+application.slug)).status,404);
    assert.equal((await other.call('/conecta/businesses')).data.items.length,0);
    assert.equal((await owner.call('/conecta/businesses')).data.items[0].state,'draft');
    await id(central('entity',{id:enrollment,name:application.name,revision:1,state:'published',operatedByConecta:true}));
    const agencyId=await create('agency','Agencia de prueba');
    const hotelId=await create('hotel','Hotel de prueba');
    const restaurantId=await create('restaurant','Restaurante de prueba');
    const roomId=await id(owner.call('/conecta/service',{entityId:hotelId,name:'Habitación',priceCents:3000}));
    const tableId=await id(owner.call('/conecta/service',{entityId:restaurantId,name:'Turno almuerzo',priceCents:1500}));
    const start=day(0)+'T18:00:00.000Z';
    await id(owner.call('/conecta/slot',{serviceId:roomId,start:day(0),end:day(2),capacity:1}));
    await id(owner.call('/conecta/slot',{serviceId:tableId,start,capacity:2}));
    const components=[{departureId,quotedPriceCents:1200},{serviceId:roomId,start:day(0),end:day(2)},{serviceId:tableId,start}];
    const offer={agencyId,terms:[{costCents:900,agreement:'Convenio privado'}],components,name:'Fin de semana',state:'published',priceCents:9400,capacity:2};
    assert.equal((await buyer.call('/conecta/save-package',offer)).status,403);
    const personal=await id(buyer.call('/conecta/save-package',{components,name:'Mi ruta'}));
    const pack=await id(owner.call('/conecta/save-package',offer));
    const catalog=await r.call('/conecta/packages');
    assert.deepEqual(catalog.data.items.map(p=>p.id),[pack]);
    assert.equal(catalog.data.items[0].terms,undefined);
    assert.equal(JSON.parse((await owner.call('/conecta/my-packages?agency='+agencyId)).data.items[0].terms)[0].agreement,'Convenio privado');
    assert.deepEqual((await other.call('/conecta/my-packages?agency='+agencyId)).data.items,[]);
    assert.equal((await r.call('/conecta/package-services')).data.items.length,3);
    assert.equal((await buyer.call('/conecta/my-packages')).data.items[0].id,personal);
    const payload={id:pack,revision:1,quantity:1,quotedPriceCents:9400,
      transport:{0:{seatNumbers:[1],passengers:['Pasajero de prueba'],contactPhone:'+593991234567'}}};
    const quote=await buyer.call('/conecta/quote-package',payload);
    assert.equal(quote.status,200,JSON.stringify(quote));
    assert.equal(quote.data.priceCents,9400);
    assert.equal((await buyer.call('/conecta/quote-package',{...payload,id:personal})).data.priceCents,8700);
    assert.equal((await other.call('/conecta/quote-package',{...payload,id:personal})).status,404);
    assert.equal((await buyer.call('/conecta/buy-package',{...payload,quotedPriceCents:1})).status,409);
    const requestId=crypto.randomUUID(),first={...payload,requestId};
    const outcomes=await Promise.all([buyer.call('/conecta/buy-package',first),other.call('/conecta/buy-package',payload)]);
    assert.deepEqual(outcomes.map(res=>res.status).sort(),[200,409],JSON.stringify(outcomes));
    const winner=outcomes[0].status===200?buyer:other;
    const winningRequest=winner===buyer?first:{...payload,requestId:await db.prepare(
      "SELECT request_id FROM standard_commands WHERE kind='conecta_buy-package'").first('request_id')};
    const saleId=outcomes.find(res=>res.status===200).data.id;
    assert.equal(await id(winner.call('/conecta/buy-package',winningRequest)),saleId);
    const receipt=(await winner.call('/conecta/my-packages')).data.sales[0];
    const links=JSON.parse(receipt.items);
    const ticketId=links.find(item=>item.ticketId).ticketId;
    assert.equal((await winner.call('/bookings/'+ticketId)).data.booking.status,'confirmed');
    assert.equal((await owner.call('/conecta/agenda')).data.items.length,2);
    assert.equal((await central('services?entity='+hotelId)).data.slots.every(slot=>slot.available===0),true);
    assert.equal((await central('services?entity='+restaurantId)).data.slots[0].available,1);
    assert.equal(await db.prepare('SELECT count(*) AS n FROM payments').first('n'),1);
    assert.equal(await db.prepare('SELECT count(*) AS n FROM conecta_package_sales').first('n'),1);
    assert.equal(await db.prepare("SELECT count(*) AS n FROM entity_operations_outbox WHERE payload LIKE '%books_package%'").first('n'),1);
    assert.equal(await db.prepare("SELECT count(*) AS n FROM entity_operations_outbox WHERE payload LIKE '%includes_booking%'").first('n'),3);
    const loser=winner===buyer?other:buyer;
    assert.equal((await loser.call('/conecta/cancel-package',{id:saleId})).status,404);
    await id(winner.call('/conecta/cancel-package',{id:saleId}));
    await id(winner.call('/conecta/cancel-package',{id:saleId}));
    assert.equal((await winner.call('/bookings/'+ticketId)).data.booking.paymentStatus,'refunded');
    assert.equal((await central('services?entity='+hotelId)).data.slots.every(slot=>slot.available===1),true);
    assert.equal((await r.call('/conecta/packages')).data.items[0].available,2);
    if(process.env.CONECTA_TOURISM_BROWSER==='true')await browserCheckout(r,loser);
    if(process.env.ENTITY_TEST_PACKAGES==='true')await checkEntityGraph(r,saleId);
  }finally{await r.mf.dispose();}
});

async function checkEntityGraph(r,saleId){
  const env={...process.env,DB:r.db};
  let entityId;
  const transport=async(url,request)=>{
    const response=await fetch(url,request);
    if(request.body&&response.ok){
      const sent=JSON.parse(request.body);
      const index=(sent.entities||[]).findIndex(entity=>entity.namespace==='conecta:packagesale'&&entity.key===saleId);
      if(index>=0)entityId=(await response.clone().json()).entities[index];
    }
    return response;
  };
  for(let i=0;i<40;i++){
    await publishEntityOperations(env,transport);
    const state=await r.db.prepare(`SELECT (SELECT count(*) FROM entity_operations_outbox) pending,done
      FROM entity_operations_initial_load WHERE singleton=1`).first();
    if(state.done&&!state.pending)break;
  }
  assert.equal(await r.db.prepare('SELECT count(*) n FROM entity_operations_outbox').first('n'),0);
  assert.ok(entityId);
  const graph=await entityClient({...env,ENTITY_API_TOKEN:env.ENTITY_OPERATIONS_API_TOKEN}).graph(entityId);
  assert.ok(graph.edges.some(edge=>edge.type==='books_package'));
  assert.equal(graph.edges.filter(edge=>edge.type==='includes_booking').length,3);
}
async function browserCheckout(r,actor){
  const {chromium}=await import('playwright');
  const {browserPath}=await import('./browser-path.mjs');
  const {readFile,mkdir}=await import('node:fs/promises');
  const browser=await chromium.launch({executablePath:browserPath,args:['--no-sandbox']});
  try{
    const page=await browser.newPage({viewport:{width:390,height:844}});
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.route(APP_ORIGIN+'/**',async route=>{
      const request=route.request(),url=new URL(request.url());
      if(url.pathname.startsWith('/standard-api/')){
        const res=await r.mf.dispatchFetch(APP_ORIGIN+url.pathname.slice('/standard-api'.length)+url.search,{
          method:request.method(),headers:{Cookie:actor.cookie,Origin:APP_ORIGIN,'Content-Type':'application/json'},body:request.postData()||undefined
        });
        return route.fulfill({status:res.status,headers:Object.fromEntries(res.headers),body:Buffer.from(await res.arrayBuffer())});
      }
      const file=url.pathname.endsWith('/')?url.pathname+'index.html':url.pathname;
      const mime=file.endsWith('.css')?'text/css':/\.m?js$/.test(file)?'text/javascript':file.endsWith('.webp')?'image/webp':'text/html';
      try{return await route.fulfill({contentType:mime,body:await readFile(new URL('../out/public'+file,import.meta.url))});}
      catch{return route.fulfill({status:404});}
    });
    await page.goto(APP_ORIGIN+'/conecta/');
    await page.getByText('Planifica tu ruta y encuentra paquetes',{exact:true}).click();
    const pack=page.locator('article').filter({has:page.getByRole('heading',{name:'Fin de semana',exact:true})}).last();
    await pack.getByLabel(/Asientos del trayecto/).fill('1');
    await pack.getByLabel(/Pasajeros del trayecto/).fill('Viaje de prueba');
    await pack.getByLabel('Teléfono de la reserva').fill('+593991234567');
    await pack.getByRole('button',{name:'Revisar importe'}).click();
    await pack.getByRole('button',{name:'Confirmar paquete con pago simulado'}).click();
    await page.getByRole('status').getByText(/Paquete confirmado/).waitFor();
    assert.deepEqual(errors,[]);
    const dir=new URL('../qa-output/',import.meta.url);
    await mkdir(dir,{recursive:true});
    for(const width of [390,1280]){
      await page.setViewportSize({width,height:844});
      await page.screenshot({path:new URL('conecta-paquetes-'+width+'.png',dir).pathname,fullPage:true});
    }
  }finally{await browser.close();}
}
