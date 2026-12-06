import test from 'node:test';
import assert from 'node:assert/strict';
import {runtime} from './runtime.mjs';
import {verifiedActor} from './verified-actor.mjs';
import {publishConectaDemo} from '../standard-conecta-demo.mjs';
import {APP_ORIGIN,ADMIN_ORIGIN} from '../identity.mjs';

test('Central ads publish with safe direct destinations, and a confirmed ticket recommends its own territory',async()=>{
  const r=await runtime({developmentAuth:false,pilot:true});
  try{
    await publishConectaDemo({DB:r.db,CONECTA_DEMO_CATALOG:'true'});
    const [admin,auditor,traveler]=await Promise.all(['owner','auditor','traveler'].map(name=>verifiedActor(r,'ads-'+name)));
    for(const [actor,role] of [[admin,'owner'],[auditor,'auditor']]){
      const {data}=await actor.call('/me');
      await r.db.prepare('INSERT INTO platform_admins(user_id,role) VALUES(?,?)').bind(data.id,role).run();
    }
    const adminPath='/platform/conecta/home-ads';
    const publicAds=async()=>(await r.call('/conecta/home-ads')).data.items;
    const ad={title:'Fin de semana en Baños',actionLabel:'Ver destino',targetKind:'place',targetValue:'banos',
      imageUrl:'/assets/conecta/banos.webp',priority:75,state:'draft'};
    assert.equal((await traveler.call(adminPath,ad)).status,403);
    assert.equal((await auditor.call(adminPath,ad)).status,403);
    const draft=await admin.call(adminPath,ad);
    assert.equal(draft.status,200,JSON.stringify(draft));
    assert.deepEqual(await publicAds(),[]);
    const body={...ad,id:draft.data.id,state:'published',revision:1};
    assert.equal((await admin.call(adminPath,body)).status,200);
    assert.deepEqual((await publicAds()).map(x=>x.href),['/conecta/?slug=banos']);
    assert.equal((await admin.call(adminPath,body)).status,409);
    for(const targetValue of ['javascript:alert(1)','//example.com','https://user:password@example.com/','/account/?returnTo=%2Fconecta%2F']){
      assert.equal((await admin.call(adminPath,{...ad,targetKind:'url',targetValue})).status,400);
    }
    const pkg=(await r.call('/conecta/packages')).data.items[0];
    assert.equal((await admin.call(adminPath,{...ad,title:'Mira el paquete',targetKind:'package',targetValue:pkg.id,state:'published',priority:25})).status,200);
    assert.equal((await publicAds())[1].href,'/conecta/?package='+pkg.id);
    assert.deepEqual((await r.call('/conecta/packages?package='+pkg.id)).data.items.map(item=>item.id),[pkg.id]);
    assert.equal((await admin.call(adminPath,{...ad,title:'Empresa colaboradora',targetKind:'url',targetValue:'https://example.com/turismo',
      state:'published',startsOn:'2099-01-01'})).status,200);
    assert.equal((await publicAds()).length,2);
    await r.db.prepare("UPDATE conecta_packages SET state='draft' WHERE id=?").bind(pkg.id).run();
    assert.equal((await publicAds()).length,1);
    const departures=(await r.call('/catalog')).data.departures;
    const departure=departures.find(x=>x.destination==='Baños de Agua Santa');
    const ticket=await traveler.call('/bookings',{departureId:departure.id,quotedPriceCents:departure.priceCents,
      passengers:['Pasajera de prueba'],seatNumbers:[1],contactPhone:'+593990000000'});
    assert.equal(ticket.status,200,JSON.stringify(ticket));
    const confirmed=ticket.data.booking;
    assert.deepEqual(confirmed.destinationPlace,{name:'Baños de Agua Santa',slug:'banos'});
    assert.deepEqual(confirmed.destinationRecommendations.map(x=>x.kind),['hotel','restaurant','agency','attraction']);
    assert.equal(confirmed.destinationRecommendations[0].slug,'casa-helechos');
    const reread=await traveler.call('/bookings/'+confirmed.id);
    assert.deepEqual(reread.data.booking.destinationRecommendations,confirmed.destinationRecommendations);
    const second=departures.find(x=>x.destination==='Manta');
    const other=await traveler.call('/bookings',{departureId:second.id,quotedPriceCents:second.priceCents,
      passengers:['Pasajera de prueba'],seatNumbers:[1],contactPhone:'+593990000000'});
    assert.equal(other.data.booking.destinationRecommendations[0].slug,'casa-marea');
    assert.equal((await auditor.call('/bookings/'+confirmed.id)).status,403);
    if(process.env.CONECTA_PROMOTIONS_BROWSER==='true')await checkBrowser(r,admin,traveler,confirmed.id);
    const hotel=(await r.call('/conecta/directory?slug=casa-helechos')).data.entity;
    const {items,slots}=(await r.call('/conecta/services?entity='+hotel.id)).data;
    const day=departure.departAt.slice(0,10),after=slots.find(s=>s.starts_at>day);
    const stay=await traveler.call('/conecta/booking',{serviceId:items[0].id,start:day,end:after.starts_at,quantity:1,totalCents:items[0].price_cents});
    assert.equal(stay.status,200,JSON.stringify(stay));
    const withStay=(await traveler.call('/bookings/'+confirmed.id)).data.booking;
    assert.deepEqual(withStay.destinationRecommendations.map(item=>item.kind),['restaurant','agency','attraction']);
    const onOtherDate=(await traveler.call('/bookings/'+other.data.booking.id)).data.booking;
    assert.equal(onOtherDate.destinationRecommendations[0].slug,'casa-marea');
    assert.equal((await admin.call(adminPath,{...body,state:'archived',revision:2})).status,200);
    assert.deepEqual(await publicAds(),[]);
    assert.equal((await traveler.call('/bookings/'+confirmed.id,{action:'cancel'})).status,200);
    assert.deepEqual((await traveler.call('/bookings/'+confirmed.id)).data.booking.destinationRecommendations,[]);
  }finally{await r.mf.dispose();}
});

async function checkBrowser(r,admin,traveler,ticket){
  const {chromium}=await import('playwright');
  const {browserPath}=await import('./browser-path.mjs');
  const {readFile,mkdir}=await import('node:fs/promises');
  const browser=await chromium.launch({executablePath:browserPath,args:['--no-sandbox']});
  try{
    const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.route('**/*',async route=>{
      const req=route.request(),url=new URL(req.url()),central=url.origin===ADMIN_ORIGIN;
      if(![APP_ORIGIN,ADMIN_ORIGIN].includes(url.origin))return route.abort();
      const prefix=central?'/platform-api/':'/standard-api/';
      if(url.pathname.startsWith(prefix)){
        const res=await r.mf.dispatchFetch(url.origin+url.pathname.slice(prefix.length-1)+url.search,{
          method:req.method(),headers:{Cookie:(central?admin:traveler).cookie,Origin:url.origin,'Content-Type':'application/json'},
          body:req.postData()||undefined
        });
        return route.fulfill({status:res.status,headers:Object.fromEntries(res.headers),body:Buffer.from(await res.arrayBuffer())});
      }
      const file=url.pathname.endsWith('/')?url.pathname+'index.html':url.pathname;
      const types={webp:'image/webp',png:'image/png',mjs:'text/javascript',js:'text/javascript',css:'text/css',html:'text/html'};
      try{return route.fulfill({contentType:types[file.split('.').at(-1)],body:await readFile(new URL((central?'../out/admin-public':'../out/public')+file,import.meta.url))});}
      catch{return route.fulfill({status:404});}
    });
    await page.goto(ADMIN_ORIGIN+'/conecta.html');
    await page.getByText('Publicidad de la portada',{exact:true}).click();
    await page.getByText('Fin de semana en Baños · Publicado',{exact:true}).waitFor();
    await page.goto(APP_ORIGIN+'/standard/?ticket='+ticket);
    const ads=page.getByRole('complementary',{name:'Publicidad y promociones'});
    await ads.getByRole('link',{name:/Fin de semana en Baños/}).waitFor();
    await page.getByRole('heading',{name:'Qué hacer en Baños de Agua Santa'}).waitFor();
    const output=new URL('../qa-output/',import.meta.url);await mkdir(output,{recursive:true});
    for(const width of [390,1280]){
      await page.setViewportSize({width,height:844});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await page.screenshot({path:new URL('conecta-promocion-boleto-'+width+'.png',output).pathname});
    }
    await ads.getByRole('link',{name:/Fin de semana en Baños/}).click();
    assert.equal(new URL(page.url()).searchParams.get('slug'),'banos');
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
}
