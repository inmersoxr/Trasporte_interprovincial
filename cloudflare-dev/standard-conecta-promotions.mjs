import {requireOrigin} from './identity.mjs';
const internalOrigin='https://conecta.invalid';
const pages=new Set(['/standard/','/conecta/','/miniapp/']);
const placeTarget="EXISTS(SELECT 1 FROM conecta_entities WHERE slug=? AND state='published')";
const packageTarget=`EXISTS(SELECT 1 FROM conecta_packages p JOIN conecta_entities e ON e.id=p.agency_id
 WHERE p.id=? AND p.state='published' AND e.state='published')`;
const ownerSQL="EXISTS(SELECT 1 FROM platform_admins WHERE user_id=? AND role='owner')";

function webLink(value, image=false){
  if(!value||typeof value!=='string'||value.length>1000||/[\\\u0000-\u0020\u007f]/.test(value))return null;
  if(value.startsWith('/')&&!value.startsWith('//')){
    const parsed=new URL(value,internalOrigin);
    if(image)return /^\/assets\/[\w/-]+\.(webp|png|jpe?g|avif)$/i.test(parsed.pathname)&&!parsed.search&&!parsed.hash?parsed.pathname:null;
    return pages.has(parsed.pathname)?parsed.pathname+parsed.search+parsed.hash:null;
  }
  if(!/^https:\/\//i.test(value))return null;
  try{
    const url=new URL(value);
    return url.protocol==='https:'&&url.hostname&&!url.username&&!url.password?url.href:null;
  }catch{return null;}
}

const publicAd=row=>({
  id:row.id,title:row.title,actionLabel:row.action_label,imageUrl:webLink(row.image_url,true),
  href:row.target_kind==='url'?webLink(row.target_value):
    '/conecta/?'+new URLSearchParams({[row.target_kind==='place'?'slug':'package']:row.target_value})
});

export async function readHomeAds(db,rows){
  const ads=await rows(db,`SELECT id,title,action_label,image_url,target_kind,target_value FROM conecta_home_ads a
    WHERE state='published' AND (starts_on IS NULL OR starts_on<=date('now','-5 hours'))
    AND (ends_on IS NULL OR ends_on>=date('now','-5 hours'))
    AND (target_kind='url' OR (target_kind='place' AND ${placeTarget.replace('slug=?','slug=a.target_value')})
      OR (target_kind='package' AND ${packageTarget.replace('p.id=?','p.id=a.target_value')}))
    ORDER BY priority DESC,updated_at DESC,id LIMIT 8`,[]);
  return {items:ads.map(publicAd).filter(ad=>ad.href)};
}

export async function saveHomeAd(db,c,user,body,commit){
  const {stmt,integer,failure,text}=c;
  const run=(sql,args)=>stmt(db,sql,args);
  const guard=(sql,args)=>run('INSERT INTO conecta_assertions(id,ok) SELECT ?,('+sql+')',[crypto.randomUUID(),...args]);
  const id=body.id||crypto.randomUUID(),state=body.state,kind=body.targetKind;
  if(typeof id!=='string'||!['draft','published','archived'].includes(state)||!['place','package','url'].includes(kind))throw failure('Revisa el estado y el destino del anuncio');
  const title=text(body.title,'Título',90),action=text(body.actionLabel,'Texto del botón',35);
  const value=kind==='url'?webLink(body.targetValue):text(body.targetValue,'Destino',90);
  const image=body.imageUrl?webLink(body.imageUrl,true):'';
  if(!value||image===null||(kind==='place'&&!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value))||
    (kind==='package'&&!/^[a-f0-9-]{36}$/i.test(value)))throw failure('Usa una ficha, un paquete o una URL HTTPS válida');
  const date=input=>{
    if(input===''||input==null)return null;
    if(typeof input!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(input)||!Number.isFinite(Date.parse(input))||
      new Date(input).toISOString().slice(0,10)!==input)throw failure('Revisa las fechas de publicación');
    return input;
  };
  const start=date(body.startsOn),end=date(body.endsOn),priority=integer(body.priority,0,100,'Prioridad');
  if(start&&end&&start>end)throw failure('La fecha final debe ser igual o posterior al inicio');
  const fields=[title,action,image,kind,value,start,end,priority,state];
  const operations=[guard(ownerSQL,[user.id])];
  if(state==='published'&&kind!=='url')operations.push(guard(kind==='place'?placeTarget:packageTarget,[value]));
  if(body.id){
    const revision=integer(body.revision,1,1000000000,'Revisión');
    operations.push(guard('EXISTS(SELECT 1 FROM conecta_home_ads WHERE id=? AND revision=?)',[id,revision]),
      run(`UPDATE conecta_home_ads SET title=?,action_label=?,image_url=?,target_kind=?,target_value=?,starts_on=?,ends_on=?,
        priority=?,state=?,revision=revision+1,updated_at=CURRENT_TIMESTAMP WHERE id=?`,[...fields,id]));
  }else operations.push(run(`INSERT INTO conecta_home_ads
    (id,title,action_label,image_url,target_kind,target_value,starts_on,ends_on,priority,state) VALUES(?,?,?,?,?,?,?,?,?,?)`,[id,...fields]));
  return commit('home-ad',operations,id);
}

const touchId=value=>typeof value==='string'&&/^[a-f0-9-]{36}$/i.test(value);

export async function recordHomeAd(request,env,c){
  const {failure,stmt}=c;
  if(request.method!=='POST')throw failure('Operación no disponible',405);
  if(env.ALLOW_DEVELOPMENT_AUTH!=='true')requireOrigin(request,failure);
  const raw=await request.text();if(raw.length>500)throw failure('Solicitud no válida');
  let b;try{b=JSON.parse(raw);}catch{throw failure('Solicitud no válida');}
  if(!b||!touchId(b.id)||!touchId(b.adId)||!['view','click'].includes(b.kind))throw failure('Interacción no válida');
  const view=b.kind==='view',click=!view;
  await stmt(env.DB,`INSERT INTO conecta_ad_touches(id,ad_id,shown_at,clicked_at)
    SELECT ?,id,CASE WHEN ? THEN CURRENT_TIMESTAMP END,CASE WHEN ? THEN CURRENT_TIMESTAMP END FROM conecta_home_ads
    WHERE id=? AND state='published' AND (starts_on IS NULL OR starts_on<=date('now','-5 hours'))
    AND (ends_on IS NULL OR ends_on>=date('now','-5 hours'))
    ON CONFLICT(id) DO UPDATE SET shown_at=coalesce(conecta_ad_touches.shown_at,excluded.shown_at),
      clicked_at=coalesce(conecta_ad_touches.clicked_at,excluded.clicked_at)
    WHERE conecta_ad_touches.ad_id=excluded.ad_id`,[b.id,Number(view),Number(click),b.adId]).run();
  return {saved:true};
}

export function adConversion(run,touch,kind,id,target){
  if(!touchId(touch))return [];
  return [run(`INSERT OR IGNORE INTO conecta_ad_conversions(touch_id,kind,reference_id)
    SELECT t.id,?,? FROM conecta_ad_touches t JOIN conecta_home_ads a ON a.id=t.ad_id
    WHERE t.id=? AND t.clicked_at>=datetime('now','-1 day') AND
     ((a.target_kind='package' AND a.target_value=?)
      OR (a.target_kind='place' AND EXISTS(SELECT 1 FROM conecta_entities e WHERE e.slug=a.target_value AND
        (e.id=? OR EXISTS(SELECT 1 FROM conecta_relations l WHERE l.source_id=? AND l.target_id=e.id AND l.kind='located_in')))))`,
    [kind,id,touch,target.packageId||'',target.entityId||'',target.entityId||''])];
}
