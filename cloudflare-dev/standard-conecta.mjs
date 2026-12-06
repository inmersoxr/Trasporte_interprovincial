import {commerce} from './standard-conecta-commerce.mjs';
import {readHomeAds,saveHomeAd,recordHomeAd} from './standard-conecta-promotions.mjs';
import {operatorCreation} from './standard-api.mjs';
import {territory} from './standard-conecta-territory.mjs';
import {packages} from './standard-conecta-packages.mjs';
import { prioritizeEntityLinks } from './standard-entity.mjs';
import { inventory } from './standard-conecta-inventory.mjs';
import { requireOrigin } from './identity.mjs';

const kinds = new Set(['city','hotel','restaurant','carrier','agency','shop','attraction','gad']);
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const publicFields = 'e.id,e.slug,e.kind,e.name,e.description,e.source,e.attributes,e.demo,e.transport_operator_id';

export async function conecta(request, env, c) {
  const db = env.DB;
  const url = new URL(request.url);
  const { stmt, rows, failure, identity, command } = c;
  const run = (sql, args = []) => stmt(db, sql, args);
  const get = (sql, args = []) => run(sql, args).first();
  const path = url.pathname.split('/').at(-1);
  const central = url.pathname.startsWith('/api/platform/');
  const isGet = request.method === 'GET';
  const slug = url.searchParams.get('slug');
  if(!central&&path==='home-ad-event')return recordHomeAd(request,env,c);
  if(!central&&isGet&&path==='home-ads')return readHomeAds(db,rows);
  if(['products','products-admin','product-sales','product','product-buy','product-cancel','product-fulfill','business-metrics'].includes(path))
    return commerce(request,env,c,path,central);
  if((central?['moderation','moderate','delegate-territory']:['territory','campaign','campaigns','review','reviews']).includes(path))
    return territory(request,env,c,path,central);
  if(!central&&['packages','my-packages','save-package','buy-package','cancel-package','reschedule-package','quote-package','package-services'].includes(path))return packages(request,env,c,path);
  if (['services','itinerary','timeline','service','slot','booking','agenda','transition','rooms','room','room-ready','resources','menu','orders','order','order-status','counter-booking','tour-departures','tour-guide','admit','coupon','coupons','quote-service','reschedule'].includes(path)) return inventory(request,env,c,path,central);
  const fail = (message, status) => { throw failure(message, status); };
  if (!central && isGet && path === 'directory') {
    if (slug) {
      const entity = await get(`SELECT ${publicFields} FROM conecta_entities e WHERE e.state='published' AND e.slug=?`, [slug]);
      if (!entity) fail('Ficha no disponible', 404);
      const related = await rows(db, `SELECT ${publicFields},r.kind AS relationship FROM conecta_relations r
        JOIN conecta_entities e ON e.id=CASE WHEN r.source_id=? THEN r.target_id ELSE r.source_id END
        WHERE e.state='published' AND (r.source_id=? OR r.target_id=?) ORDER BY e.name LIMIT 100`, [entity.id,entity.id,entity.id]);
      return { entity, related:await prioritizeEntityLinks(env,entity,related) };
    }
    const kind = url.searchParams.get('kind') || '';
    const after = url.searchParams.get('after') || '';
    const list = await rows(db, `SELECT ${publicFields} FROM conecta_entities e WHERE e.state='published'
      AND (?='' OR e.kind=?) AND e.slug>? ORDER BY e.slug LIMIT 51`, [kind,kind,after]);
    return { items: list.slice(0,50), next: list.length>50 ? list[49].slug : null };
  }
  const user = await identity(request, db);
  if(!central&&isGet&&path==='businesses')return {items:await rows(db,`SELECT e.id,e.name,e.kind,e.slug,e.state,e.revision,e.operator_id,e.description,e.attributes FROM conecta_entities e
    JOIN memberships m ON m.operator_id=e.operator_id WHERE m.user_id=? AND m.role='owner' ORDER BY e.name LIMIT 100`,[user.id])};
  const admin = central && await get('SELECT role FROM platform_admins WHERE user_id=?', [user.id]);
  if (central && !admin) fail('Acceso de administración requerido',403);
  if(central&&isGet&&path==='home-ads')return {items:await rows(db,
    `SELECT a.*,(SELECT count(*) FROM conecta_ad_touches t WHERE t.ad_id=a.id AND t.shown_at IS NOT NULL) impressions,
     (SELECT count(*) FROM conecta_ad_touches t WHERE t.ad_id=a.id AND t.clicked_at IS NOT NULL) clicks,
     (SELECT count(*) FROM conecta_ad_conversions c JOIN conecta_ad_touches t ON t.id=c.touch_id WHERE t.ad_id=a.id) conversions
     FROM conecta_home_ads a ORDER BY updated_at DESC,id LIMIT 100`,[])};
  if (central && isGet && path === 'directory') {
    const list = await rows(db,'SELECT * FROM conecta_entities WHERE slug>? ORDER BY slug LIMIT 51',[url.searchParams.get('after')||'']);
    return {items:list.slice(0,50),next:list.length>50?list[49].slug:null};
  }
  if (!central && isGet && path === 'profile') {
    const profile = await get(`SELECT e.id,e.revision,e.operator_id FROM conecta_entities e JOIN memberships m
      ON m.operator_id=e.operator_id WHERE e.slug=? AND m.user_id=? AND m.role='owner'`,[slug||'',user.id]);
    const companies = await rows(db,`SELECT o.id,o.display_name FROM operators o JOIN memberships m
      ON m.operator_id=o.id WHERE m.user_id=? AND m.role='owner' ORDER BY o.display_name LIMIT 100`,[user.id]);
    const serviceAccess=slug && await get(`SELECT 1 FROM conecta_entities e JOIN organization_capabilities a
      ON a.operator_id=e.operator_id WHERE e.slug=? AND a.user_id=?
      AND a.capability IN ('*','conecta.'||e.kind||'.operate')`,[slug,user.id]);
    return {profile:profile||null,companies,serviceAccess:!!serviceAccess};
  }
  if (central && isGet && path === 'claims') return {items:await rows(db,`SELECT c.*,e.name,o.display_name
    FROM conecta_claims c JOIN conecta_entities e ON e.id=c.entity_id JOIN operators o ON o.id=c.operator_id
    WHERE c.state='pending' ORDER BY c.created_at LIMIT 100`)};
  if (request.method !== 'POST') fail('Método no permitido',405);
  if (env.ALLOW_DEVELOPMENT_AUTH !== 'true') requireOrigin(request,failure);
  if (central && admin.role !== 'owner') fail('La cuenta de auditoría es de solo lectura',403);
  const raw = await request.text();
  if (raw.length > 60000) fail('Solicitud demasiado grande',413);
  let body;
  try { body = JSON.parse(raw); } catch { fail('JSON no válido'); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) fail('Solicitud no válida');
  const clean = (value, max, required = false) => {
    if (typeof value !== 'string' || value.trim().length > max || (required && !value.trim())) fail('Revisa los campos de texto');
    return value.trim();
  };
  const assert = (sql, args) => run('INSERT INTO conecta_assertions(id,ok) SELECT ?,(' + sql + ')',[crypto.randomUUID(),...args]);
  const owner = (id, operator) => get("SELECT 1 FROM memberships WHERE user_id=? AND operator_id=? AND role='owner'",[id,operator]);
  const ownerSQL = "EXISTS(SELECT 1 FROM memberships WHERE user_id=? AND operator_id=? AND role='owner')";
  const adminGuard = () => assert("EXISTS(SELECT 1 FROM platform_admins WHERE user_id=? AND role='owner')",[user.id]);
  const entity = id => get('SELECT * FROM conecta_entities WHERE id=?',[id || '']);
  function fields(item) {
    if (!item || !kinds.has(item.kind)) fail('Tipo de entidad no válido');
    const key = clean(item.slug,90,true);
    if (!slugPattern.test(key)) fail('Usa un identificador con letras minúsculas, números y guiones');
    const attributes = item.attributes ?? {};
    if (!attributes || Array.isArray(attributes) || typeof attributes !== 'object' || JSON.stringify(attributes).length > 4000) fail('Atributos no válidos');
    return [key,item.kind,clean(item.name,120,true),clean(item.description ?? '',2000),clean(item.source ?? '',350),JSON.stringify(attributes)];
  }
  const insert = (id, values) => run('INSERT INTO conecta_entities(id,slug,kind,name,description,source,attributes) VALUES(?,?,?,?,?,?,?)',[id,...values]);
  async function commit(kind, operations, id) {
    try {
      const saved = await command(db,user,body,'conecta_'+kind,operations,id);
      return {id:saved};
    } catch (error) {
      if (/UNIQUE constraint failed|CHECK constraint failed: ok/.test(error.message)) fail('El registro cambió o ya existe. Actualiza e inténtalo de nuevo.',409);
      throw error;
    }
  }
  if(central&&path==='home-ads')return saveHomeAd(db,c,user,body,commit);
  if(!central&&path==='onboard'){
    if(!['hotel','restaurant','agency','attraction','carrier','shop'].includes(body.kind))fail('Selecciona la actividad de tu empresa');
    const id=crypto.randomUUID(),operatorId=crypto.randomUUID(),values=fields({...body,source:'Alta de empresa'});
    const ops=operatorCreation(env,user,body,operatorId,values[2]);
    if(body.cityId&&typeof body.cityId!=='string')fail('Ciudad no válida');
    if(body.cityId)ops.push(assert("EXISTS(SELECT 1 FROM conecta_entities WHERE id=? AND kind='city' AND state='published')",[body.cityId]));
    ops.push(run(`INSERT INTO conecta_entities(id,slug,kind,name,description,source,attributes,operator_id,transport_operator_id)
      VALUES(?,?,?,?,?,?,?,?,?)`,[id,...values,operatorId,body.kind==='carrier'?operatorId:null]));
    if(body.cityId)ops.push(run("INSERT INTO conecta_relations(source_id,target_id,kind) VALUES(?,?,'located_in')",[id,body.cityId]));
    return commit('onboard',ops,id);
  }
  if(central&&path==='demo-manage'){
    const target=await entity(clean(body.id,80,true));
    if(!target||target.demo!==1||target.source!=='Piloto ficticio CONECTA'||!target.operator_id)fail('Empresa de demostración no disponible',404);
    const operator=target.operator_id;
    return commit('demo-manage',[adminGuard(),
      assert("EXISTS(SELECT 1 FROM conecta_entities WHERE id=? AND operator_id=? AND demo=1 AND source='Piloto ficticio CONECTA')",[target.id,operator]),
      run("INSERT OR IGNORE INTO memberships(user_id,operator_id,role) VALUES(?,?,'owner')",[user.id,operator])],target.id);
  }
  if (central && path === 'import') {
    if (!Array.isArray(body.items) || !body.items.length || body.items.length>40) fail('Importa entre 1 y 40 fichas por lote');
    const data = body.items.map(fields);
    const keys = data.map(item=>item[0]);
    if (new Set(keys).size !== keys.length) fail('Hay identificadores repetidos en el lote');
    if (body.preview === true) {
      const existing = await rows(db,'SELECT slug FROM conecta_entities WHERE slug IN (SELECT value FROM json_each(?))',[JSON.stringify(keys)]);
      return {count:keys.length,duplicates:existing.map(item=>item.slug)};
    }
    return commit('import',[adminGuard(),...data.map(item=>insert(crypto.randomUUID(),item))],crypto.randomUUID());
  }
  if (central && path === 'entity' && !body.id) {
    const id = crypto.randomUUID();
    return commit('create',[adminGuard(),insert(id,fields(body))],id);
  }
  if (central && path === 'review') {
    const claim = await get('SELECT * FROM conecta_claims WHERE id=?',[body.id || '']);
    if (!claim) fail('Reclamación no encontrada',404);
    if (!['approved','rejected'].includes(body.state)) fail('Decisión no válida');
    const ops = [adminGuard(),assert("EXISTS(SELECT 1 FROM conecta_claims WHERE id=? AND state='pending')",[claim.id])];
    if (body.state === 'approved') {
      ops.push(assert(ownerSQL,[claim.claimant_id,claim.operator_id]));
      ops.push(assert("EXISTS(SELECT 1 FROM conecta_entities WHERE id=? AND operator_id IS NULL AND state='published')",[claim.entity_id]));
      ops.push(run('UPDATE conecta_entities SET operator_id=?,revision=revision+1,updated_at=CURRENT_TIMESTAMP WHERE id=?',[claim.operator_id,claim.entity_id]));
    }
    ops.push(run('UPDATE conecta_claims SET state=?,reviewer_id=?,reviewed_at=CURRENT_TIMESTAMP WHERE id=?',[body.state,user.id,claim.id]));
    return commit('review',ops,claim.id);
  }
  const current = await entity(body.id);
  if (!current) fail('Ficha no encontrada',404);
  if (!central && path === 'claim') {
    if (current.kind === 'city' || current.kind === 'gad') fail('La ficha territorial requiere delegación de RutasEC',403);
    const operator = clean(body.operatorId,80,true);
    if (!await owner(user.id,operator)) fail('Debes representar a la empresa solicitante',403);
    const id = crypto.randomUUID();
    return commit('claim',[assert(ownerSQL,[user.id,operator]),
      assert("EXISTS(SELECT 1 FROM conecta_entities WHERE id=? AND state='published' AND operator_id IS NULL AND (transport_operator_id IS NULL OR transport_operator_id=?))",[current.id,operator]),
      run('INSERT INTO conecta_claims(id,entity_id,operator_id,claimant_id,evidence) VALUES(?,?,?,?,?)',[id,current.id,operator,user.id,clean(body.evidence,1200,true)])],id);
  }
  if (path === 'entity' || path === 'profile') {
    if (!central && (!current.operator_id || !await owner(user.id,current.operator_id))) fail('Sin acceso a esta ficha',403);
    const guard = central ? adminGuard() : assert(ownerSQL,[user.id,current.operator_id]);
    const revision = body.revision;
    if (!Number.isSafeInteger(revision) || revision<1) fail('Versión de ficha requerida');
    const state = central ? body.state ?? current.state : current.state;
    if (!['draft','published','archived'].includes(state)) fail('Estado no válido');
    const name = clean(body.name,120,true);
    const description = clean(body.description ?? '',2000);
    const source = central ? clean(body.source ?? current.source,350) : current.source;
    const attributes = fields({...current,attributes:body.attributes ?? JSON.parse(current.attributes)})[5];
    const carrier = central && current.kind==='carrier' && Object.hasOwn(body,'transportOperatorId')
      ? body.transportOperatorId || null : current.transport_operator_id;
    if (carrier && !await get('SELECT id FROM operators WHERE id=?',[carrier])) fail('Operadora no encontrada',404);
    if (carrier && current.operator_id && carrier!==current.operator_id) fail('La operadora vinculada debe coincidir con la titularidad',409);
    const operated=central&&current.kind==='agency'&&Object.hasOwn(body,'operatedByConecta')
      ? (body.operatedByConecta===true?1:0) : current.operated_by_conecta;
    return commit('edit',[guard,
      assert('EXISTS(SELECT 1 FROM conecta_entities WHERE id=? AND revision=?)',[current.id,revision]),
      run('UPDATE conecta_entities SET name=?,description=?,state=?,source=?,attributes=?,transport_operator_id=?,operated_by_conecta=?,revision=revision+1,updated_at=CURRENT_TIMESTAMP WHERE id=?',[name,description,state,source,attributes,carrier,operated,current.id])],current.id);
  }
  if (central && path === 'relation') {
    const target = await entity(body.targetId);
    if (!target || target.id===current.id || !['located_in','promotes','related_to'].includes(body.kind)) fail('Relación no válida');
    if (body.kind==='located_in' && target.kind!=='city') fail('La ubicación debe ser una ciudad');
    if (body.kind==='promotes' && current.kind!=='gad') fail('La promoción territorial debe originarse en un GAD');
    const relation = body.remove === true
      ? run('DELETE FROM conecta_relations WHERE source_id=? AND target_id=? AND kind=?',[current.id,target.id,body.kind])
      : run('INSERT OR IGNORE INTO conecta_relations(source_id,target_id,kind) VALUES(?,?,?)',[current.id,target.id,body.kind]);
    return commit('relation',[adminGuard(),relation],current.id);
  }
  fail('Operación no disponible',404);
}
