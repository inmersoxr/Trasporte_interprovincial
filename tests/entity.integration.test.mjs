import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { setTimeout } from 'node:timers/promises';
import { test } from 'node:test';
import { entityClient, prioritizeEntityLinks, publishEntityContext } from '../cloudflare-dev/standard-entity.mjs';

function directory() {
  const sql = new DatabaseSync(':memory:');
  sql.exec('CREATE TABLE operators(id TEXT PRIMARY KEY); CREATE TABLE users(id TEXT PRIMARY KEY); CREATE TABLE schema_migrations(version TEXT PRIMARY KEY);');
  for (const name of ['0054_conecta_directory','0060_entity_context']) {
    sql.exec(readFileSync(new URL('../sync-service/migrations/'+name+'.sql',import.meta.url),'utf8'));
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
