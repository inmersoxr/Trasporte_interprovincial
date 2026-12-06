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
    contextual: id => request('context/entities/'+encodeURIComponent(id))
  };
}

export async function publishEntityContext(env, transport) {
  const client = entityClient(env, transport);
  const db = env.DB;
  for (let i=0;i<10;i++) {
    const head = await db.prepare('SELECT seq,payload,request_id FROM entity_outbox ORDER BY seq LIMIT 1').first();
    if (!head) return;
    if (!head.request_id) {
      const saved = await db.prepare('UPDATE entity_outbox SET request_id=? WHERE seq=? AND request_id IS NULL RETURNING request_id')
        .bind(crypto.randomUUID(),head.seq).first();
      // Another invocation may have initialized or delivered this exact row.
      if (!saved) continue;
      head.request_id = saved.request_id;
    }
    const payload = JSON.parse(head.payload);
    const result = await client.entityize({
      request_id: head.request_id,
      source: 'conecta-directory',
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
    const operations=entities.map((entity,index)=>db.prepare(`INSERT INTO entity_directory_ids(place_id,entity_id) VALUES(?,?)
      ON CONFLICT(place_id) DO UPDATE SET entity_id=excluded.entity_id`).bind(entity.key,result.entities[index]));
    operations.push(db.prepare('DELETE FROM entity_outbox WHERE seq=? AND request_id=?').bind(head.seq,head.request_id));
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
