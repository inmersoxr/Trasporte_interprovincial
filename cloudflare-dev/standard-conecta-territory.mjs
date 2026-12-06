import {requireOrigin} from './identity.mjs';

const territoryAccess=`SELECT 1 FROM conecta_entities g JOIN memberships m ON m.operator_id=g.operator_id
  WHERE g.id=? AND g.kind='gad' AND g.state='published' AND m.user_id=? AND m.role='owner'`;
const adminAccess="SELECT 1 FROM platform_admins WHERE user_id=? AND role='owner'";

export async function territory(request,env,c,path,central){
  const db=env.DB,url=new URL(request.url);
  const {stmt,rows,identity,command,failure,integer,text}=c;
  const run=(sql,args=[])=>stmt(db,sql,args),get=(sql,args=[])=>run(sql,args).first();
  const isGet=request.method==='GET';
  const today=new Date(Date.now()-5*3600000).toISOString().slice(0,10);
  const ref=url.searchParams.get('entity')||'';
  if(!central&&isGet&&path==='campaigns'){
    return {items:await rows(db,`SELECT c.id,c.title,c.description,c.starts_on,c.ends_on,g.name AS gad,
      e.slug,e.name,e.kind FROM conecta_campaigns c JOIN conecta_entities g ON g.id=c.gad_id
      JOIN conecta_entities e ON e.id=c.target_id WHERE c.state='published' AND c.starts_on<=? AND c.ends_on>=?
      AND EXISTS(SELECT 1 FROM conecta_gad_targets t WHERE t.gad_id=c.gad_id AND t.target_id=c.target_id
        AND (?='' OR t.city_id=? OR t.target_id=?)) ORDER BY c.starts_on DESC,c.id LIMIT 40`,[today,today,ref,ref,ref])};
  }
  if(!central&&isGet&&path==='reviews'){
    return {items:await rows(db,`SELECT r.id,r.score,r.comment,r.created_at FROM conecta_reviews r JOIN conecta_entities e ON e.id=r.entity_id
      WHERE r.entity_id=? AND e.state='published' AND r.state='published' ORDER BY r.created_at DESC,r.id LIMIT 40`,[ref])};
  }
  const user=await identity(request,db);
  const admin=central&&await get('SELECT role FROM platform_admins WHERE user_id=?',[user.id]);
  if(central&&!admin)throw failure('Acceso de administración requerido',403);
  if(central&&isGet&&path==='moderation'){
    const [campaigns,reviews]=await Promise.all([
      rows(db,`SELECT c.*,g.name AS gad,e.name AS target FROM conecta_campaigns c JOIN conecta_entities g ON g.id=c.gad_id
        JOIN conecta_entities e ON e.id=c.target_id WHERE c.state IN('pending','published')
        ORDER BY c.state,c.created_at DESC LIMIT 100`),
      rows(db,`SELECT r.id,r.score,r.comment,r.state,e.name AS target FROM conecta_reviews r
        JOIN conecta_entities e ON e.id=r.entity_id WHERE r.state IN('pending','published')
        ORDER BY r.state,r.created_at DESC LIMIT 100`)
    ]);
    return {campaigns,reviews};
  }
  if(!central&&isGet&&path==='territory'){
    if(!await get(territoryAccess,[ref,user.id]))throw failure('Acceso territorial requerido',403);
    const [targets,campaigns,metrics,transport]=await Promise.all([
      rows(db,`SELECT DISTINCT e.id,e.name,e.kind,e.slug FROM conecta_gad_targets t JOIN conecta_entities e ON e.id=t.target_id
        WHERE t.gad_id=? AND EXISTS(`+territoryAccess+') ORDER BY e.name LIMIT 200',[ref,ref,user.id]),
      rows(db,`SELECT c.id,c.title,c.state,c.starts_on,c.ends_on,e.name AS target FROM conecta_campaigns c
        JOIN conecta_entities e ON e.id=c.target_id WHERE c.gad_id=? AND EXISTS(`+territoryAccess+') ORDER BY c.created_at DESC LIMIT 75',[ref,ref,user.id]),
      get(`WITH scope AS (SELECT DISTINCT target_id FROM conecta_gad_targets WHERE gad_id=? AND EXISTS(`+territoryAccess+`)),
        reservations AS (SELECT b.state FROM conecta_bookings b JOIN conecta_services s ON s.id=b.service_id
          JOIN scope t ON t.target_id=s.entity_id WHERE b.created_at>=date('now','-30 days'))
        SELECT (SELECT count(*) FROM scope) fiches,
          count(CASE WHEN state<>'cancelled' THEN 1 END) bookings,
          count(CASE WHEN state='completed' THEN 1 END) completed FROM reservations`,[ref,ref,user.id]),
      get(`WITH scope AS (SELECT DISTINCT city_id,target_id FROM conecta_gad_targets WHERE gad_id=? AND EXISTS(`+territoryAccess+`)),
       cities AS (SELECT DISTINCT e.name FROM scope x JOIN conecta_entities e ON e.id=x.city_id),
       carrier AS (SELECT DISTINCT e.transport_operator_id AS id FROM scope x JOIN conecta_entities e ON e.id=x.target_id WHERE e.transport_operator_id IS NOT NULL),
       trips AS (SELECT d.id FROM departures d JOIN route_offers r ON r.id=d.offer_id
        WHERE r.destination IN(SELECT name FROM cities) AND r.operator_id IN(SELECT id FROM carrier) AND d.status='published' AND d.depart_at>=date('now'))
       SELECT (SELECT count(*) FROM trips) departures,
       (SELECT count(*) FROM bookings b JOIN trips d ON d.id=b.departure_id WHERE b.status='confirmed') tickets,
       (SELECT count(*) FROM conecta_product_sales s JOIN conecta_products p ON p.id=s.product_id
        WHERE p.entity_id IN(SELECT target_id FROM scope) AND s.state<>'cancelled' AND s.created_at>=date('now','-30 days')) productSales`,[ref,ref,user.id])
    ]);
    return {targets,campaigns,metrics,transport};
  }
  if(isGet||request.method!=='POST')throw failure('Operación no disponible',405);
  if(central&&admin.role!=='owner')throw failure('La cuenta de auditoría es de solo lectura',403);
  if(env.ALLOW_DEVELOPMENT_AUTH!=='true')requireOrigin(request,failure);
  const raw=await request.text();
  if(raw.length>8000)throw failure('Solicitud demasiado grande',413);
  let b;
  try{b=JSON.parse(raw);}catch{throw failure('Solicitud no válida');}
  if(!b||typeof b!=='object'||Array.isArray(b))throw failure('Solicitud no válida');
  const guard=(sql,args)=>run('INSERT INTO conecta_assertions(id,ok) SELECT ?,EXISTS('+sql+')',[crypto.randomUUID(),...args]);
  async function save(id,ops){
    try{return {id:await command(db,user,b,'conecta_'+path,ops,id)};}
    catch(e){if(/CHECK constraint failed|UNIQUE constraint failed/.test(e.message))throw failure('El registro cambió, ya existe o está fuera del territorio.',409);throw e;}
  }
  if(central&&path==='delegate-territory'){
    const id=text(b.id,'GAD',80),operatorId=b.operatorId?text(b.operatorId,'Empresa',80):null;
    const ops=[guard(adminAccess,[user.id]),guard("SELECT 1 FROM conecta_entities WHERE id=? AND kind='gad' AND revision=?",[id,integer(b.revision,1,100000000,'Revisión')])];
    if(operatorId)ops.push(guard("SELECT 1 FROM memberships WHERE operator_id=? AND role='owner'",[operatorId]));
    ops.push(run('UPDATE conecta_entities SET operator_id=?,revision=revision+1,updated_at=CURRENT_TIMESTAMP WHERE id=?',[operatorId,id]));
    return save(id,ops);
  }
  if(central&&path==='moderate'){
    const tables={campaign:'conecta_campaigns',review:'conecta_reviews'};
    if(!Object.hasOwn(tables,b.kind)||!['published','rejected','withdrawn'].includes(b.state))throw failure('Decisión no válida');
    const id=text(b.id,'Registro',80),table=tables[b.kind];
    const source=b.state==='withdrawn'?'published':'pending';
    const ops=[guard(adminAccess,[user.id]),guard(`SELECT 1 FROM ${table} WHERE id=? AND state=?`,[id,source])];
    if(b.kind==='campaign'&&b.state==='published')ops.push(guard(`SELECT 1 FROM conecta_campaigns c
      JOIN conecta_gad_targets t ON t.gad_id=c.gad_id AND t.target_id=c.target_id WHERE c.id=? AND c.ends_on>=?`,[id,today]));
    ops.push(run(`UPDATE ${table} SET state=? WHERE id=?`,[b.state,id]));
    return save(id,ops);
  }
  if(!central&&path==='campaign'){
    const gadId=text(b.gadId,'GAD',80),targetId=text(b.targetId,'Ficha',80);
    if(!await get(territoryAccess,[gadId,user.id]))throw failure('Acceso territorial requerido',403);
    const day=value=>typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&
      Number.isFinite(Date.parse(value))&&new Date(value).toISOString().slice(0,10)===value;
    if(!day(b.start)||!day(b.end)||b.start<today||b.end<b.start)throw failure('Revisa la vigencia de la campaña');
    const id=crypto.randomUUID(),title=text(b.title,'Título',120),description=text(b.description,'Descripción',1500);
    return save(id,[guard(territoryAccess,[gadId,user.id]),
      guard('SELECT 1 FROM conecta_gad_targets WHERE gad_id=? AND target_id=?',[gadId,targetId]),
      run('INSERT INTO conecta_campaigns(id,gad_id,target_id,title,description,starts_on,ends_on) VALUES(?,?,?,?,?,?,?)',[id,gadId,targetId,title,description,b.start,b.end])]);
  }
  if(!central&&path==='review'){
    const bookingId=text(b.bookingId,'Reserva',80);
    const selection=`SELECT s.entity_id FROM conecta_bookings b JOIN conecta_services s ON s.id=b.service_id
      WHERE b.id=? AND b.traveler_id=? AND b.state='completed'`;
    const args=[bookingId,user.id];
    if(!await get(selection,args))throw failure('La reseña requiere una reserva completada en tu cuenta',403);
    const id=crypto.randomUUID(),score=integer(b.score,1,5,'Calificación'),comment=text(b.comment,'Reseña',1000);
    return save(id,[guard(selection,args),run(`INSERT INTO conecta_reviews(id,booking_id,entity_id,score,comment)
      SELECT ?,?,entity_id,?,? FROM (`+selection+')',[id,bookingId,score,comment,...args])]);
  }
  throw failure('Operación no disponible',404);
}
