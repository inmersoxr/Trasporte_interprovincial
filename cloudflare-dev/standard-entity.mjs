// Server-side client shared by the Worker and the private Entity CI runner.
export function entityClient({ENTITY_BASE_URL, ENTITY_API_TOKEN}, transport = globalThis.fetch, timeoutMs = 4500) {
  if (!ENTITY_BASE_URL || !ENTITY_API_TOKEN) throw new Error('Entity configuration is incomplete');
  const base = new URL(ENTITY_BASE_URL);
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(base.hostname);
  if ((base.protocol !== 'https:' && !(local && base.protocol === 'http:')) ||
      base.username || base.password || base.pathname !== '/' || base.search || base.hash) {
    throw new Error('Entity requires an HTTPS origin or an HTTP loopback origin');
  }
  async function request(path, body) {
    const response = await transport(new URL('/v1/'+path, base), {
      method: body ? 'POST' : 'GET',
      headers: {Authorization: 'Bearer '+ENTITY_API_TOKEN, ...(body ? {'Content-Type': 'application/json'} : {})},
      body: body ? JSON.stringify(body) : undefined,
      redirect: 'error',
      signal: AbortSignal.timeout(timeoutMs)
    });
    if (!response.ok) throw Object.assign(new Error('Entity HTTP '+response.status), {status: response.status});
    return response.json();
  }
  return {
    entityize: batch => request('entityization', batch),
    graph: id => request('entities/'+encodeURIComponent(id)+'/graph?depth=1'),
    contextual: id => request('context/entities/'+encodeURIComponent(id)),
    status: () => request('context/status')
  };
}

export async function publishEntityContext(env, transport) {
  return drainOutbox(env.DB,entityClient(env,transport),'entity_outbox','conecta-directory',true);
}

export async function publishEntityOperations(env, transport) {
  const client=entityClient({ENTITY_BASE_URL:env.ENTITY_BASE_URL,ENTITY_API_TOKEN:env.ENTITY_OPERATIONS_API_TOKEN},transport);
  // The token must resolve to the operations space before a private payload is sent.
  if((await client.status()).space!=='conectaops')throw new Error('Entity operations space required');
  await seedOperationContext(env.DB);
  return drainOutbox(env.DB,client,'entity_operations_outbox','conecta-operations',false);
}

async function seedOperationContext(db) {
  // The batch updates the cursor with the exact page enqueued.
  // The comparison in both statements prevents an overlapping cron from replaying the page.
  const cursor=await db.prepare('SELECT cursor_ns,cursor_key,done FROM entity_operations_initial_load WHERE singleton=1').first();
  if(cursor.done)return;
  const page=await db.prepare(`SELECT namespace,key FROM entity_operations_records
    WHERE (namespace,key)>(?,?) ORDER BY namespace,key LIMIT 8`).bind(cursor.cursor_ns,cursor.cursor_key).all();
  const last=page.results.at(-1);
  const unchanged="EXISTS(SELECT 1 FROM entity_operations_initial_load WHERE singleton=1 AND done=0 AND cursor_ns=? AND cursor_key=?)";
  await db.batch([
    ...page.results.map(row=>db.prepare(`INSERT INTO entity_operations_changes(namespace,key)
      SELECT namespace,key FROM entity_operations_records WHERE namespace=? AND key=? AND ${unchanged}`)
      .bind(row.namespace,row.key,cursor.cursor_ns,cursor.cursor_key)),
    db.prepare(`UPDATE entity_operations_initial_load SET cursor_ns=?,cursor_key=?,done=?
      WHERE singleton=1 AND done=0 AND cursor_ns=? AND cursor_key=?`)
      .bind(last?.namespace??cursor.cursor_ns,last?.key??cursor.cursor_key,Number(page.results.length<8),cursor.cursor_ns,cursor.cursor_key)
  ]);
}

async function drainOutbox(db,client,table,source,mapDirectory) {
  for (let i=0;i<10;i++) {
    const head = await db.prepare('SELECT seq,payload,request_id FROM '+table+' ORDER BY seq LIMIT 1').first();
    if (!head) return;
    const payload = JSON.parse(head.payload);
    // Legacy operational links without valid_from begin when Core ingests them.
    // Close them after ingestion, keeping the observed transaction time in the link history.
    const elapsedLinks = mapDirectory ? [] : (payload.relations||[]).filter(
      link=>link.valid_to&&!link.valid_from&&!link.attributes?.ended_at
    );
    for(const link of elapsedLinks){
      link.attributes={...link.attributes,ended_at:link.valid_to};
      link.valid_to=new Date(Math.max(Date.parse(link.valid_to),Date.now()+2000)).toISOString();
    }
    if (!head.request_id || elapsedLinks.length) {
      // Another invocation may have initialized or delivered this exact row.
      const saved = await db.prepare('UPDATE '+table+' SET request_id=?,payload=? WHERE seq=? AND request_id IS ? RETURNING request_id')
        .bind(crypto.randomUUID(),JSON.stringify(payload),head.seq,head.request_id).first();
      if (!saved) continue;
      head.request_id = saved.request_id;
    }
    const result = await client.entityize({
      request_id: head.request_id,
      source,
      evidence_kind: 'asserted',
      provenance: {sequence:head.seq},
      ...payload
    });
    const entities=payload.entities||[];
    if (!Array.isArray(result.entities) || result.entities.length!==entities.length ||
        result.entities.some(id=>typeof id!=='string'||!id) ||
        !Array.isArray(result.relations) || result.relations.length!==(payload.relations||[]).length) {
      throw new Error('Unexpected Entity acknowledgement');
    }
    const operations=mapDirectory?entities.map((entity,index)=>db.prepare(`INSERT INTO entity_directory_ids(place_id,entity_id) VALUES(?,?)
      ON CONFLICT(place_id) DO UPDATE SET entity_id=excluded.entity_id`).bind(entity.key,result.entities[index])):[];
    if(!mapDirectory)entities.forEach((entity,index)=>{
      if(entity.namespace==='conecta:organization')operations.push(db.prepare(`INSERT INTO entity_operations_organization_ids(operator_id,entity_id) VALUES(?,?)
        ON CONFLICT(operator_id) DO UPDATE SET entity_id=excluded.entity_id`).bind(entity.key,result.entities[index]));
    });
    operations.push(db.prepare('DELETE FROM '+table+' WHERE seq=? AND request_id=?').bind(head.seq,head.request_id));
    await db.batch(operations);
  }
}

// Core can rank relationships. The D1 directory continues to decide visibility and current links.
export async function prioritizeEntityLinks(env, place, related, transport) {
  if (place.kind!=='city' || !related.length || !env.ENTITY_BASE_URL || !env.ENTITY_API_TOKEN) return related;
  try {
    const db=env.DB;
    const ids=[place.id,...related.map(item=>item.id)];
    const {results}=await db.prepare(`SELECT place_id,entity_id FROM entity_directory_ids
      WHERE place_id IN (SELECT value FROM json_each(?))`).bind(JSON.stringify(ids)).all();
    const index=new Map(results.map(row=>[row.place_id,row.entity_id]));
    const destination=index.get(place.id);
    if(!destination)return related;
    const graph=await entityClient(env,transport,650).graph(destination);
    const local=new Set(graph.edges.filter(edge=>edge.type==='located_in'&&edge.target_id===destination).map(edge=>edge.source_id));
    return [...related].sort((a,b)=>Number(local.has(index.get(b.id)))-Number(local.has(index.get(a.id))));
  } catch {
    return related;
  }
}

// Restricted to the availability of a published directory place and one of its services.
export async function entityInventoryCapability(request,env) {
  const secret=env.ENTITY_INVENTORY_TOKEN;
  if(!secret)return new Response(null,{status:404});
  if(request.method!=='POST')return new Response(null,{status:405,headers:{Allow:'POST'}});
  const authorization=request.headers.get('Authorization')||'';
  const expected='Bearer '+secret;
  let mismatch=authorization.length^expected.length;
  for(let i=0;i<expected.length;i++)mismatch|=(authorization.charCodeAt(i)||0)^expected.charCodeAt(i);
  if(mismatch)return new Response(null,{status:401});
  const reply=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
  const raw=await request.text();
  if(raw.length>2048)return reply({error:'Solicitud demasiado grande'},413);
  let body;
  try{body=JSON.parse(raw);}catch{return reply({error:'Solicitud no válida'},400);}
  const input=body?.inputs;
  if(body?.operation!=='conecta.inventory.read'||body.space!=='conecta'||typeof body.resource_id!=='string'||
     typeof input?.serviceId!=='string'||typeof input.startsAt!=='string'||
     !request.headers.get('Idempotency-Key')){
    return reply({error:'Capacidad o parámetros no válidos'},400);
  }
  const slot=await env.DB.prepare(`SELECT s.id serviceId,a.starts_at startsAt,a.capacity-a.reserved available
    FROM entity_directory_ids x JOIN conecta_entities e ON e.id=x.place_id
    JOIN conecta_services s ON s.entity_id=e.id JOIN conecta_slots a ON a.service_id=s.id
    WHERE x.entity_id=? AND e.state='published' AND s.state='active' AND s.id=? AND a.starts_at=?`)
    .bind(body.resource_id,input.serviceId,input.startsAt).first();
  if(!slot)return reply({error:'Disponibilidad no encontrada'},404);
  return reply({confirmed:true,value:slot});
}
