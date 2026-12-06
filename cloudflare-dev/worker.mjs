import {publishConectaDemo,demoTerritories} from './standard-conecta-demo.mjs';
import {publishEntityContext,publishEntityOperations,entityInventoryCapability} from './standard-entity.mjs';
import {agentTools} from './premium-agents.mjs';
import {businessCapability,deliverIntelligence} from './premium-intelligence.mjs';
import { conecta } from './standard-conecta.mjs';
import {handlePilot} from './standard-pilot.mjs';
import {enterpriseAlerts} from './premium-enterprise.mjs';
import {companyIdentity} from './standard-company-identity.mjs';
import {handleGps} from './standard-gps.mjs';
import {scheduledTasks,runJob} from './standard-jobs.mjs';
import {renewSchedules} from './standard-recurring.mjs';
import {dispatchPush} from './standard-notifications.mjs';
import {handlePlatform} from './platform-api.mjs';
import {handleAuth} from './identity.mjs';
import {verifiedIdentity,stmt,rows,hash,failure,integer,text,command} from './standard-api.mjs';
import { handleStandard } from './standard-api.mjs';
// Isolated development API. The original demo Worker/ledger are never imported.
const REVISION = 'conecta-super-premium-agents-v1';

function json(body, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
}

export default {
  async scheduled(event,env,ctx){
    ctx.waitUntil(scheduledTasks(event,env).then(()=>runJob(env,'maintenanceAlerts',()=>enterpriseAlerts(env))));
    if(env.CONECTA_DEMO_CATALOG==='true'){
      const scheduled=new Date(event.scheduledTime),day=scheduled.toISOString().slice(0,10);
      const {results}=await env.DB.prepare(`SELECT job FROM standard_background_jobs
        WHERE job LIKE 'conectaDemo:%' AND substr(last_success,1,10)=?`).bind(day).all();
      const done=new Set(results.map(row=>row.job));
      const pending=demoTerritories.filter(key=>!done.has('conectaDemo:'+key));
      const offset=pending.length?Math.floor(event.scheduledTime/60000)%pending.length:0;
      const keys=[...pending.slice(offset),...pending.slice(0,offset)].slice(0,2);
      ctx.waitUntil(Promise.all(keys.map(key=>runJob(env,'conectaDemo:'+key,()=>publishConectaDemo(env,scheduled,[key])))));
    }
    ctx.waitUntil(runJob(env,'premiumIntelligence',()=>deliverIntelligence(env,event.scheduledTime)));
    if(env.ENTITY_BASE_URL && env.ENTITY_API_TOKEN)ctx.waitUntil(runJob(env,'entityContext',()=>publishEntityContext(env)));
    if(env.ENTITY_BASE_URL && env.ENTITY_OPERATIONS_API_TOKEN)ctx.waitUntil(runJob(env,'entityOperations',()=>publishEntityOperations(env)));
  },
  async fetch(request, env,ctx) {
    const path = new URL(request.url).pathname;
    if(path==='/api/premium/agent-tools'){
      try{return await agentTools(request,env,{hash,rows});}
      catch{return json({error:'No se pudo completar la herramienta'},503);}
    }
    if(path==='/internal/entity/business'){
      try{return await businessCapability(request,env,{command});}
      catch(error){return json({error:error.status?error.message:'No se pudo completar la capacidad'},error.status||503);}
    }
    if(path==='/internal/entity/inventory')return entityInventoryCapability(request,env);
    const identity = request => verifiedIdentity(request, env);
    if(path.startsWith('/auth/')){try{return await handleAuth(request,env,{identity,stmt,rows,hash,failure});}catch(error){return json({error:error.status?error.message:'No se pudo completar el acceso'},error.status||503);}}
    if (path.startsWith('/api/')) {
      try {
        const result = /^\/api\/(platform\/)?conecta\//.test(path)?await conecta(request,env,{identity,stmt,rows,failure,command,integer,text}):path.startsWith('/api/pilot/')?await handlePilot(request,env,{identity,stmt,rows,hash,failure,integer,text,command}):path==='/api/company-identity'?await companyIdentity(request,env,{identity,stmt,rows,hash,failure}):path.startsWith('/api/gps/')?await handleGps(request,env,{identity,stmt,rows,hash,failure}):path.startsWith('/api/platform/')?await handlePlatform(request,env,{identity,stmt,rows,hash,failure,integer,text,command}):await handleStandard(request, env);
        if(request.method==='POST'&&env.VAPID_PUBLIC_KEY&&/^\/api\/(private-|bookings|departure-change|booking-change|private-service-change|operations)/.test(path)&&ctx?.waitUntil)ctx.waitUntil(dispatchPush(env));
        return result instanceof Response ? result : result ? json(result) : json({ error: 'Not found' }, 404);
      } catch (error) {
        if(/UNIQUE constraint failed: vehicles.plate/.test(error.message))return json({error:'La placa ya está registrada en otra ficha de vehículo'},409);
        if(/UNIQUE constraint failed: standard_drivers/.test(error.message))return json({error:'Esta licencia ya tiene una ficha en tu operadora'},409);
        if(/capacity_reserved|vehicle_identity_locked/.test(error.message))return json({error:'El vehículo tiene asientos o reservas vigentes que deben conservarse'},409);
        return json({ error: error.status ? error.message : 'No se pudo completar la operación' }, error.status || 503);
      }
    }
    if (path !== '/health') return json({ error: 'Not found' }, 404);
    if (request.method !== 'GET') {
      return new Response(null, { status: 405, headers: { Allow: 'GET' } });
    }
    try {
      const migration = await env.DB.prepare(
        'SELECT version FROM schema_migrations WHERE version = ?'
      ).bind('0071_super_premium_agents').first();
      // List one object only; never publish object names or content.
      await env.BUCKET.list({ limit: 1 });
      if (!migration || migration.version !== '0071_super_premium_agents') throw new Error('Migration missing');
      return json({ service: 'RutasEC development', environment: 'development',
        revision: REVISION, ok: true, d1: true, r2: true,
        schema: migration.version, payments: 'disabled' });
    } catch {
      // Infrastructure errors must not expose credentials, SQL or account data.
      return json({ service: 'RutasEC development', environment: 'development',
        revision: REVISION, ok: false, error: 'Development storage unavailable' }, 503);
    }
  }
};
