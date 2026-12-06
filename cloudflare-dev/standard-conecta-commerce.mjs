import {requireOrigin} from './identity.mjs';
import {adConversion} from './standard-conecta-promotions.mjs';

const owner="EXISTS(SELECT 1 FROM memberships WHERE operator_id=e.operator_id AND user_id=? AND role='owner')";
const scope="EXISTS(SELECT 1 FROM organization_capabilities WHERE operator_id=e.operator_id AND user_id=? AND capability IN('*','conecta.shop.operate'))";

export async function commerce(request,env,c,path,central){
  const {stmt,rows,identity,command,text,integer,failure}=c,db=env.DB;
  const args=new URL(request.url).searchParams,ref=args.get('entity')||'';
  const run=(sql,values)=>stmt(db,sql,values),get=(sql,values)=>run(sql,values).first();
  const isGet=request.method==='GET';
  if(!central&&isGet&&path==='products')return {items:await rows(db,`SELECT p.* FROM conecta_products p JOIN conecta_entities e ON e.id=p.entity_id
    WHERE p.entity_id=? AND e.kind='shop' AND e.state='published' AND p.active=1 ORDER BY p.name,p.id LIMIT 100`,[ref])};
  const user=await identity(request,db);
  const authority=central?"EXISTS(SELECT 1 FROM platform_admins WHERE user_id=? AND role='owner')":owner;
  if(central&&!await get("SELECT 1 FROM platform_admins WHERE user_id=? AND role='owner'",[user.id]))throw failure('Acceso administrativo requerido',403);
  if(isGet&&path==='products-admin'){
    if(!await get('SELECT 1 FROM conecta_entities e WHERE e.id=? AND '+authority,[ref,user.id]))throw failure('Sin acceso a la ficha',403);
    return {items:await rows(db,`SELECT p.* FROM conecta_products p JOIN conecta_entities e ON e.id=p.entity_id
      WHERE p.entity_id=? AND ${authority} ORDER BY p.name LIMIT 100`,[ref,user.id])};
  }
  if(!central&&isGet&&path==='product-sales'){
    const permissions=ref?`p.entity_id=? AND ${scope}`:"s.actor_id=? AND s.channel='marketplace'";
    return {items:await rows(db,`SELECT s.id,s.label,s.quantity,s.unit_cents,s.state,s.channel,s.created_at,e.id entity_id,e.name shop
      FROM conecta_product_sales s JOIN conecta_products p ON p.id=s.product_id JOIN conecta_entities e ON e.id=p.entity_id
      WHERE ${permissions} ORDER BY s.created_at DESC,s.id DESC LIMIT 100`,ref?[ref,user.id]:[user.id])};
  }
  if(!central&&isGet&&path==='business-metrics'){
    if(!await get('SELECT 1 FROM conecta_entities e WHERE e.id=? AND '+owner,[ref,user.id]))throw failure('Sin acceso a la ficha',403);
    const totals=await get(`WITH eligible AS (SELECT id FROM conecta_entities e WHERE e.id=? AND ${owner}),
      totals AS (
      SELECT b.state,b.channel,b.total_cents AS amount FROM conecta_bookings b JOIN conecta_services s ON s.id=b.service_id
        JOIN eligible e ON e.id=s.entity_id WHERE b.created_at>=date('now','-30 days')
      UNION ALL SELECT s.state,s.channel,s.quantity*s.unit_cents FROM conecta_product_sales s JOIN conecta_products p ON p.id=s.product_id
        JOIN eligible e ON e.id=p.entity_id WHERE s.created_at>=date('now','-30 days')
      UNION ALL SELECT s.state,'marketplace',s.price_cents FROM conecta_package_sales s JOIN conecta_packages p ON p.id=s.package_id
        JOIN eligible e ON e.id=p.agency_id WHERE s.created_at>=date('now','-30 days')
      ) SELECT count(*) AS transactions,coalesce(sum(CASE WHEN state<>'cancelled' THEN amount ELSE 0 END),0) AS activeCents,
        count(CASE WHEN channel='counter' AND state<>'cancelled' THEN 1 END) AS counter
       FROM totals`,[ref,user.id]);
    const staff=await rows(db,`SELECT p.full_name,p.job_title FROM premium_employees p JOIN conecta_entities e ON e.operator_id=p.operator_id
     WHERE e.id=? AND p.status='active' AND ${owner} ORDER BY p.full_name LIMIT 100`,[ref,user.id]);
    return {...totals,staff};
  }
  if(request.method!=='POST')throw failure('Operación no disponible',405);
  if(env.ALLOW_DEVELOPMENT_AUTH!=='true')requireOrigin(request,failure);
  const raw=await request.text();if(raw.length>6000)throw failure('Solicitud demasiado grande',413);
  let b;try{b=JSON.parse(raw);}catch{throw failure('Solicitud no válida');}
  if(!b||typeof b!=='object'||Array.isArray(b))throw failure('Solicitud no válida');
  const operation='conecta_'+path;
  const guard=(sql,v)=>run('INSERT INTO conecta_assertions(id,ok) SELECT ?,EXISTS('+sql+')',[crypto.randomUUID(),...v]);
  async function save(id,ops){
    try{return {id:await command(db,user,b,operation,ops,id)};}
    catch(error){if(/CHECK constraint failed|UNIQUE constraint failed/.test(error.message))throw failure('El precio, los permisos o el inventario cambiaron.',409);throw error;}
  }
  const previous=await get('SELECT entity_id FROM standard_commands WHERE user_id=? AND request_id=?',[user.id,b.requestId||'']);
  if(previous)return save(previous.entity_id,[]);
  if(path==='product'){
    const entity=text(b.entityId,'Comercio',80),name=text(b.name,'Nombre',120),id=b.id||crypto.randomUUID();
    const stock=integer(b.available,0,100000,'Existencias'),price=integer(b.priceCents,0,10000000,'Precio');
    const canEdit="SELECT 1 FROM conecta_entities e WHERE e.id=? AND e.kind='shop' AND "+authority;
    if(!await get(canEdit,[entity,user.id]))throw failure('Sin acceso a la ficha',403);
    const ops=[guard(canEdit,[entity,user.id])];
    if(b.id){
      const version=integer(b.revision,1,1000000000,'Revisión');
      ops.push(guard('SELECT 1 FROM conecta_products WHERE entity_id=? AND id=? AND revision=?',[entity,id,version]),
        run('UPDATE conecta_products SET name=?,price_cents=?,available=?,active=?,revision=revision+1 WHERE id=?',[name,price,stock,b.active===false?0:1,id]));
    }else ops.push(run('INSERT INTO conecta_products(id,entity_id,name,price_cents,available) VALUES(?,?,?,?,?)',[id,entity,name,price,stock]));
    return save(id,ops);
  }
  if(!central&&path==='product-buy'){
    const id=crypto.randomUUID(),quantity=integer(b.quantity,1,100,'Cantidad');
    const product=await get("SELECT p.* FROM conecta_products p JOIN conecta_entities e ON e.id=p.entity_id WHERE p.id=? AND e.state='published' AND p.active=1",[b.productId||'']);
    if(!product)throw failure('Producto no disponible',404);
    const price=integer(b.quotedPriceCents,0,10000000,'Precio'),counter=b.channel==='counter';
    const source=`SELECT 1 FROM conecta_products p JOIN conecta_entities e ON e.id=p.entity_id
      WHERE p.id=? AND p.available>=? AND p.price_cents=? AND p.active=1 AND e.state='published'`+(counter?' AND '+scope:'');
    return save(id,[guard(source,[product.id,quantity,price,...(counter?[user.id]:[])]),
      run('UPDATE conecta_products SET available=available-?,revision=revision+1 WHERE id=?',[quantity,product.id]),
      run('INSERT INTO conecta_product_sales(id,product_id,actor_id,label,quantity,unit_cents,channel) VALUES(?,?,?,?,?,?,?)',
        [id,product.id,user.id,product.name,quantity,price,counter?'counter':'marketplace']),
      ...(counter?[]:adConversion(run,b.adTouch,'shop',id,{entityId:product.entity_id}))]);
  }
  if(!central&&path==='product-fulfill'){
    const id=text(b.id,'Pedido',80);
    const source=`SELECT 1 FROM conecta_product_sales s JOIN conecta_products p ON p.id=s.product_id
      JOIN conecta_entities e ON e.id=p.entity_id WHERE s.id=? AND s.state='confirmed' AND ${scope}`;
    if(!await get(source,[id,user.id]))throw failure('Pedido no disponible para entrega',403);
    return save(id,[guard(source,[id,user.id]),run("UPDATE conecta_product_sales SET state='completed' WHERE id=?",[id])]);
  }
  if(!central&&path==='product-cancel'){
    const id=text(b.id,'Pedido',80);
    const source=`SELECT s.product_id FROM conecta_product_sales s JOIN conecta_products p ON p.id=s.product_id
      JOIN conecta_entities e ON e.id=p.entity_id WHERE s.id=? AND ((s.actor_id=? AND s.channel='marketplace') OR ${scope})`;
    const values=[id,user.id,user.id],sale=await get(source,values);
    if(!sale)throw failure('Pedido no disponible',404);
    return save(id,[guard(source+" AND s.state='confirmed'",values),
      run('UPDATE conecta_products SET available=available+(SELECT quantity FROM conecta_product_sales WHERE id=?),revision=revision+1 WHERE id=?',[id,sale.product_id]),
      run("UPDATE conecta_product_sales SET state='cancelled' WHERE id=?",[id])]);
  }
  throw failure('Operación no disponible',404);
}
