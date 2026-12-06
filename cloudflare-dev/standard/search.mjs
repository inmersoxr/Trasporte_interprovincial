import {mountHomeAds} from './home-ads.mjs';
import {hasAccess,signInFor} from '../account/session.mjs';
import {navIcon} from '../company/navigation-icons.mjs';
import {vehicleTypes} from './transport.mjs';
import {homeMarkup} from './home-template.mjs';
import {cities} from './cities.mjs';
export function mountSearch(section,search){
  const form=document.createElement('form');form.id='searchTrips';form.className='home-search';
  const hero=document.createElement('div');hero.className='alpha-hero';hero.innerHTML=homeMarkup;
  section.prepend(hero);hero.querySelector('.hero-copy h1').innerHTML='Tu viaje<br><span>mejor conectado</span>';
  const photos=[...hero.querySelectorAll('.hero-photo')],dots=[...hero.querySelectorAll('.hero-dot')];let scene=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const labels=[['Guayaquil','Malecón 2000'],['Cuenca','Catedral Nueva'],['Manta','Playa El Murciélago'],['Babahoyo','Malecón 9 de Octubre'],['Quito','Centro histórico']];
  function choose(index){scene=index;photos.forEach((p,i)=>{p.classList.toggle('is-active',i===index);p.setAttribute('aria-hidden',String(i!==index));});dots.forEach((b,i)=>{b.classList.toggle('is-active',i===index);b.setAttribute('aria-pressed',String(i===index));});hero.querySelector('#heroCity').textContent=labels[index][0];hero.querySelector('#heroLandmark').textContent=labels[index][1];}
  const destinations=document.createElement('nav');
  destinations.className='conecta-destinations';
  destinations.setAttribute('aria-label','Destinos en CONECTA');
  hero.append(destinations);
  const campaignRequest=fetch('/standard-api/api/conecta/campaigns').then(r=>r.ok?r.json():{items:[]}).catch(()=>({items:[]}));
  mountHomeAds(document.querySelector('.standard-shell > header'),campaignRequest);
  async function showDestinationPromotions(){
    const campaigns=await campaignRequest;
    const links=new Map();
    for(const campaign of campaigns.items.filter(p=>p.kind==='city').slice(0,4)){
      links.set(campaign.slug,campaign.title);
    }
    const featured=await Promise.all(['banos','manta','cuenca'].map(async slug=>{
      const result=await fetch('/standard-api/api/conecta/directory?'+new URLSearchParams({slug})).catch(()=>null);
      return result?.ok?(await result.json()).entity:null;
    }));
    for(const city of featured.filter(Boolean)){
      if(!links.has(city.slug))links.set(city.slug,'Viaja a '+city.name);
    }
    for(const [slug,title] of links){
      const link=document.createElement('a');
      link.href='/conecta/?'+new URLSearchParams({slug});
      link.textContent=title;
      destinations.append(link);
    }
  }
  showDestinationPromotions().catch(()=>{});
  dots.forEach((b,i)=>b.onclick=()=>choose(i));const pause=hero.querySelector('#carouselPause');function syncPause(){pause.setAttribute('aria-pressed',String(paused));pause.setAttribute('aria-label',paused?'Reanudar carrusel':'Pausar carrusel');}syncPause();pause.onclick=()=>{paused=!paused;syncPause();};setInterval(()=>{if(!paused&&!document.hidden&&!section.hidden)choose((scene+1)%photos.length);},6000);

  form.innerHTML='<div class="search-panel"><div class="places"><label class="field">¿Desde dónde?<select name="origin" aria-label="Ciudad de origen"></select></label><button type="button" id="swapSearchCities" aria-label="Intercambiar ciudades">⇅</button><label class="field">¿A dónde vas?<select name="destination" aria-label="Ciudad de destino"></select></label></div><div class="row2"><label class="field">Fecha<input name="date" type="date" aria-label="Fecha de viaje"></label><label class="field">Pasajeros<input name="passengers" type="number" min="1" max="100" value="1" required></label></div></div><button class="yellow search-button">Buscar viajes →</button><details class="search-filters"><summary>Más filtros</summary><label>Vehículo<select name="vehicleType"><option value="any">Cualquiera</option>'+vehicleTypes.map(([id,label])=>'<option value="'+id+'">'+label+'</option>').join('')+'</select></label><label>Tipo de transporte<select name="transportType"><option value="any">Todos</option><option value="public">Público</option><option value="private">Privado</option><option value="commercial">Comercial</option></select></label><button type="reset">Limpiar filtros</button></details>';
  const mode=document.createElement('input');mode.type='hidden';mode.name='serviceMode';mode.value='shared';form.prepend(mode);
  const modes=document.createElement('div');modes.className='passenger-service-modes';modes.setAttribute('role','group');modes.setAttribute('aria-label','Modalidad de viaje');
  for(const [id,label,icon]of [['shared','Compartido','fleet'],['private_fixed','Privado','car'],['custom','Personalizado','route']]){const b=document.createElement('button');b.type='button';b.dataset.serviceMode=id;b.innerHTML=navIcon(icon)+'<span>'+label+'</span>';b.onclick=()=>{mode.value=id;for(const button of modes.querySelectorAll('button'))button.setAttribute('aria-pressed',String(button===b));};modes.append(b);}form.prepend(modes);const title=document.createElement('h2');title.className='passenger-search-title';title.textContent='¿A dónde viajamos?';form.prepend(title);
  const initial=new URLSearchParams(location.search);for(const [name,value]of initial){const field=form.elements[name];if(field&&field.type!=='hidden'&&(!field.options||[...field.options].some(o=>o.value===value)))field.value=value;}
  const selected=['shared','private_fixed','custom'].includes(initial.get('serviceMode'))?initial.get('serviceMode'):'shared';modes.querySelector('[data-service-mode="'+selected+'"]').click();
  form.querySelector('#swapSearchCities').onclick=()=>{const origin=form.elements.origin,destination=form.elements.destination;[origin.value,destination.value]=[destination.value,origin.value];};
  for(const name of ['origin','destination']){
    const select=form.elements[name];select.add(new Option('Todas las ciudades',''));
    for(const city of cities)select.add(new Option(city,city));
  }
  for(const name of ['origin','destination'])if([...form.elements[name].options].some(o=>o.value===initial.get(name)))form.elements[name].value=initial.get(name);
  form.elements.date.min=new Date(Date.now()-5*3600000).toISOString().slice(0,10);
  form.onsubmit=event=>{event.preventDefault();const url=new URL(location.href);url.searchParams.delete('trip');for(const [key,value]of new FormData(form))value?url.searchParams.set(key,value):url.searchParams.delete(key);url.searchParams.set('screen','results');history.pushState(null,'',url);if(mode.value==='custom'){if(!hasAccess()){signInFor({private:'1'});return;}const target=document.getElementById('privateRequestForm');for(const name of ['origin','destination'])if(form.elements[name].value)target.elements[name].value=form.elements[name].value;target.elements.people.value=form.elements.passengers.value;document.getElementById('openPrivateMarket').click();return;}document.dispatchEvent(new CustomEvent('standard:search'));search();};
  form.onreset=()=>queueMicrotask(()=>{mode.value='shared';modes.querySelector('[data-service-mode=shared]').click();});hero.after(form);
  return ()=>{
    const query=new URLSearchParams(new FormData(form));
    for(const [key,value] of [...query])if(!value)query.delete(key);
    return query;
  };
}
