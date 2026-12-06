import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { readFileSync, readdirSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { setTimeout } from 'node:timers/promises';
import { test } from 'node:test';
import { entityClient, entityInventoryCapability, prioritizeEntityLinks, publishEntityContext, publishEntityOperations } from '../cloudflare-dev/standard-entity.mjs';

function directory(operations = false) {
  const sql = new DatabaseSync(':memory:');
  const migrations=new URL('../sync-service/migrations/',import.meta.url);
  if(operations){
    for(const file of readdirSync(migrations).filter(file=>file.endsWith('.sql')).sort()){
      sql.exec(readFileSync(new URL(file,migrations),'utf8'));
    }
  }else{
    sql.exec('CREATE TABLE operators(id TEXT PRIMARY KEY); CREATE TABLE users(id TEXT PRIMARY KEY); CREATE TABLE schema_migrations(version TEXT PRIMARY KEY);');
    for(const file of ['0054_conecta_directory.sql','0060_entity_context.sql']){
      sql.exec(readFileSync(new URL(file,migrations),'utf8'));
    }
  }
  const db = {
    prepare(query) {
      return {first: async () => sql.prepare(query).get(), bind: (...args) => ({
        first: async () => sql.prepare(query).get(...args),
        all: async () => ({results:sql.prepare(query).all(...args)}),
        run: () => sql.prepare(query).run(...args)
      })};
    },
    async batch(operations) {
      sql.exec('BEGIN');
      try {
        for(const operation of operations)operation.run();
        sql.exec('COMMIT');
      } catch(error) {
        sql.exec('ROLLBACK');
        throw error;
      }
    }
  };
  const create = (kind,name,slug) => {
    const id=randomUUID();
    sql.prepare('INSERT INTO conecta_entities(id,kind,name,slug,state) VALUES(?,?,?,?,?)').run(id,kind,name,slug+'-'+id,'draft');
    return id;
  };
  const publish = id=>sql.prepare("UPDATE conecta_entities SET state='published',revision=revision+1 WHERE id=?").run(id);
  const locate = (place,city)=>sql.prepare("INSERT INTO conecta_relations VALUES(?,?,'located_in')").run(place,city);
  return {sql,db,create,publish,locate};
}

test('Directory context excludes drafts, commits atomically and retries the same head before newer entries',async()=>{
  const {sql,db,create,publish,locate}=directory();
  const banos=create('city','Baños de Agua Santa','banos');
  const hotel=create('hotel','Alojamiento ficticio','hotel');
  locate(hotel,banos);
  assert.equal(sql.prepare('SELECT count(*) n FROM entity_outbox').get().n,0);
  sql.exec('BEGIN');
  publish(banos);
  sql.exec('ROLLBACK');
  assert.equal(sql.prepare('SELECT count(*) n FROM entity_outbox').get().n,0);
  publish(banos);
  publish(hotel);
  const sent=[];
  const env={DB:db,ENTITY_BASE_URL:'http://127.0.0.1:18011',ENTITY_API_TOKEN:'synthetic-local-test-token'};
  const transport=async (_url,request)=>{
    sent.push(JSON.parse(request.body));
    if(sent.length===1)throw Error('Connection interrupted');
    const {entities=[],relations=[]}=sent.at(-1);
    return Response.json({entities:entities.map(e=>'core-'+e.key),relations:relations.map(()=>randomUUID())},{status:201});
  };
  await assert.rejects(publishEntityContext(env,transport),/Connection interrupted/);
  assert.equal(sql.prepare('SELECT count(*) n FROM entity_outbox').get().n,3);
  await publishEntityContext(env,transport);
  assert.deepEqual(sent[0],sent[1]);
  assert.equal(sent[2].entities[0].key,hotel);
  assert.equal(sent[3].relations[0].target.key,banos);
  const related=[{id:'current-relationship'},{id:hotel}];
  const city={id:banos,kind:'city'};
  const graph=async ()=>Response.json({edges:[
    {type:'located_in',source_id:'core-'+hotel,target_id:'core-'+banos},
    {type:'located_in',source_id:'unpublished-core-id',target_id:'core-'+banos}
  ]});
  assert.deepEqual(await prioritizeEntityLinks(env,city,related,graph),[related[1],related[0]]);
  const unavailable=async ()=>{throw Error('Entity offline');};
  assert.deepEqual(await prioritizeEntityLinks(env,city,related,unavailable),related);

  sql.prepare("UPDATE conecta_entities SET state='archived',revision=revision+1 WHERE id=?").run(hotel);
  await publishEntityContext(env,transport);
  assert.equal(sent[4].entities[0].state.publication,'withdrawn');
  assert.equal(sent[4].entities[0].attributes.name,null);
  assert.ok(sent[5].relations[0].valid_to>sent[5].relations[0].valid_from);
  publish(hotel);
  await publishEntityContext(env,transport);
  assert.ok(sent[7].relations[0].valid_from>sent[5].relations[0].valid_to);
});

test('Entity receives both territories from the CONECTA publisher', {
  skip: !process.env.ENTITY_BASE_URL && !process.env.ENTITY_API_TOKEN,
  timeout: 55000
}, async t=>{
  const {db,sql,create,publish,locate}=directory();
  const env={...process.env,DB:db};
  const client=entityClient(env);
  const sent=new Map();
  let firstBatch;
  let interrupted=false;
  const transport=async (url,request)=>{
    const response=await fetch(url,request);
    const batch=JSON.parse(request.body);
    assert.equal(response.status,201);
    const result=await response.clone().json();
    for (const [index,entity] of (batch.entities||[]).entries()) sent.set(entity.key,result.entities[index]);
    if(!interrupted){
      interrupted=true;
      firstBatch=batch;
      throw Error('Response lost after Core commit');
    }
    if(batch.request_id===firstBatch.request_id){
      assert.deepEqual(batch,firstBatch);
      assert.equal(result.duplicate,true);
    }
    return response;
  };
  const pairs=[
    [create('city','Baños de Agua Santa','banos'),create('hotel','Alojamiento ficticio','hotel')],
    [create('city','Manta','manta'),create('restaurant','Restaurante ficticio','restaurante')]
  ];
  for(const [city,place] of pairs){
    locate(place,city);
    publish(city);
    publish(place);
  }
  await assert.rejects(publishEntityContext(env,transport),/Response lost/);
  await publishEntityContext(env,transport);
  assert.equal(sql.prepare('SELECT count(*) n FROM entity_outbox').get().n,0);
  for(const [city,place] of pairs){
    const graph=await client.graph(sent.get(city));
    assert.ok(graph.edges.some(edge=>edge.source_id===sent.get(place) && edge.target_id===sent.get(city) && edge.type==='located_in'));
    await t.test('Scorpio projects the relationship for '+place,{
      skip: process.env.ENTITY_TEST_CORE_ONLY==='true'
    },async()=>{
      let found=false;
      for(let i=0;i<25;i++){
        try{
          const record=await client.contextual(sent.get(place));
          found=JSON.stringify(record).includes('located_in');
          if(found)break;
        }catch(error){if(error.status!==404 && error.status!==503)throw error;}
        await setTimeout(500);
      }
      assert.ok(found,'Scorpio did not expose the projected relationship');
    });
  }
});


test('Operations publish reservations and inventory in their own Entity space',async()=>{
  const {db,sql,create,publish}=directory(true);
  const place=create('hotel','Hotel sintético','qa-hotel');
  publish(place);
  sql.prepare("INSERT INTO users(id,email,display_name) VALUES('customer','never-export@example.invalid','Never Export')").run();
  sql.prepare("INSERT INTO conecta_services(id,entity_id,name,kind,price_cents) VALUES('room-rate',?,'Doble','room',2000)").run(place);
  sql.prepare("INSERT INTO conecta_slots(service_id,starts_at,capacity) VALUES('room-rate','2099-01-01',1)").run();
  sql.prepare("INSERT INTO conecta_bookings(id,service_id,traveler_id,quantity,total_cents) VALUES('stay','room-rate','customer',1,2000)").run();
  sql.prepare("INSERT INTO conecta_booking_slots VALUES('stay','room-rate','2099-01-01')").run();
  const sent=[];
  const live=Boolean(process.env.ENTITY_OPERATIONS_API_TOKEN);
  const env={DB:db,ENTITY_BASE_URL:process.env.ENTITY_BASE_URL||'http://127.0.0.1:18011',ENTITY_OPERATIONS_API_TOKEN:process.env.ENTITY_OPERATIONS_API_TOKEN||'scope-fixture'};
  const coreIds=new Map();
  const published=async (url,req)=>{
    if(url.pathname.endsWith('/status'))return live?fetch(url,req):Response.json({space:'conectaops'});
    const batch=JSON.parse(req.body);
    sent.push(batch);
    if(live){
      const response=await fetch(url,req);
      assert.equal(response.status,201);
      const result=await response.clone().json();
      for(const [index,record] of (batch.entities||[]).entries())coreIds.set(record.key,result.entities[index]);
      return response;
    }
    return Response.json({entities:(batch.entities||[]).map(e=>'core-'+e.key),relations:(batch.relations||[]).map(()=>randomUUID())},{status:201});
  };
  const wrongScope=async (url)=>{assert.equal(url.pathname,'/v1/context/status');return Response.json({space:'conecta'});};
  await assert.rejects(publishEntityOperations(env,wrongScope),/operations space required/);
  for(let pass=0;pass<5;pass++)await publishEntityOperations(env,published);
  const state=()=>sent.flatMap(batch=>batch.entities||[]).filter(record=>record.namespace==='conecta:slot').at(-1).state;
  assert.equal(state().available,0);
  assert.ok(sent.flatMap(batch=>batch.relations||[]).some(link=>link.type==='consumes_slot'&&link.source.key==='stay'));
  assert.doesNotMatch(JSON.stringify(sent),/never-export|Never Export|"customer"|2000/);
  assert.doesNotMatch(sql.prepare("SELECT group_concat(payload) payload FROM entity_outbox").get().payload,/room-rate|consumes_slot/);
  sql.prepare("UPDATE conecta_bookings SET state='cancelled' WHERE id='stay'").run();
  await publishEntityOperations(env,published);
  assert.equal(state().available,1);
  if(live){
    const client=entityClient({...env,ENTITY_API_TOKEN:env.ENTITY_OPERATIONS_API_TOKEN});
    const graph=await client.graph(coreIds.get('stay'));
    assert.ok(graph.edges.some(edge=>edge.type==='consumes_slot'&&edge.target_id===coreIds.get('room-rate/2099-01-01')));
    await assert.rejects(entityClient(process.env).graph(coreIds.get('stay')),error=>error.status===404);
  }
});


test('Núcleo reads only inventory linked to the published place',async()=>{
  const {db,sql,create,publish}=directory(true);
  const place=create('hotel','Hotel sintético','inventory-qa');
  publish(place);
  const service=randomUUID(),startsAt='2099-01-01', token=randomUUID();
  sql.prepare("INSERT INTO conecta_services(id,entity_id,name,kind,price_cents) VALUES(?,?,'Doble','room',1000)").run(service,place);
  sql.prepare('INSERT INTO conecta_slots(service_id,starts_at,capacity) VALUES(?,?,1)').run(service,startsAt);
  const env={...process.env,DB:db,ENTITY_INVENTORY_TOKEN:token};
  if(process.env.ENTITY_TEST_CAPABILITY_PORT)await publishEntityContext(env);
  else sql.prepare('INSERT INTO entity_directory_ids(place_id,entity_id) VALUES(?,?)').run(place,'hotel-core');
  const resource=sql.prepare('SELECT entity_id FROM entity_directory_ids WHERE place_id=?').get(place).entity_id;
  const inputs={serviceId:service,startsAt};
  const payload={operation:'conecta.inventory.read',resource_id:resource,space:'conecta',inputs};
  const call=(body,authorization)=>entityInventoryCapability(new Request('https://fixture.example/internal/entity/inventory',{
    method:'POST',body:JSON.stringify(body),headers:{Authorization:authorization,'Idempotency-Key':'qa-inventory'}
  }),env);
  assert.equal((await call(payload,'Bearer incorrect')).status,401);
  assert.equal((await call({...payload,resource_id:'other-place'},'Bearer '+token)).status,404);
  assert.deepEqual(await (await call(payload,'Bearer '+token)).json(),{confirmed:true,value:{...inputs,available:1}});
  if(!process.env.ENTITY_TEST_CAPABILITY_PORT)return;

  // This loopback relay represents the authenticated service boundary. It has no public listener.
  const relay=createServer(async(request,response)=>{
    try{
      const data=[];
      for await(const chunk of request)data.push(chunk);
      const result=await entityInventoryCapability(new Request('http://127.0.0.1/internal/entity/inventory',{
        method:request.method,
        headers:{Authorization:'Bearer '+token,'Idempotency-Key':request.headers['idempotency-key']||''},
        body:Buffer.concat(data)
      }),env);
      response.writeHead(result.status,{'Content-Type':'application/json'});
      response.end(await result.text());
    }catch{response.writeHead(500);response.end();}
  });
  relay.listen(Number(process.env.ENTITY_TEST_CAPABILITY_PORT),'127.0.0.1');
  await once(relay,'listening');
  try{
    async function rest(path,body,method='POST'){
      const response=await fetch(new URL('/v1/'+path,process.env.ENTITY_BASE_URL),{
        method,headers:{Authorization:'Bearer '+process.env.ENTITY_API_TOKEN,'Content-Type':'application/json'},
        body:JSON.stringify(body)
      });
      assert.ok(response.ok,await response.clone().text());
      return response.json();
    }
    const operation=payload.operation,permission='conecta:inventory';
    const cap=await rest('entities/'+resource+'/capabilities',{operation,required_permission:permission,description:'Read current published CONECTA inventory'});
    const object=(properties)=>({type:'object',properties,required:Object.keys(properties),additionalProperties:false});
    const fields={serviceId:{type:'string'},startsAt:{type:'string'}};
    await rest('integrations/capabilities/'+cap.id+'/binding',{
      adapter:'conecta-inventory',
      descriptor:{capability_id:cap.id,canonical_id:operation,resource_id:resource,modality:'read',category:'inventory',
        input_schema:object(fields),output_schema:object({...fields,available:{type:'integer'}}),
        semantics:'Read the current authorized slot',permission,provenance:{source:'conecta'}}
    },'PUT');
    const result=await rest('integrations/invocations',{request_id:randomUUID(),capability_id:cap.id,inputs});
    assert.equal(result.status,'verified');
    assert.equal(result.simulated,false);
    assert.deepEqual(result.value,{...inputs,available:1});
  }finally{await new Promise(resolve=>relay.close(resolve));}
});
