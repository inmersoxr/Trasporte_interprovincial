const node=(tag,text)=>Object.assign(document.createElement(tag),{textContent:text||''});

export function mountHomeAds(header,campaigns){
  const region=node('aside'),link=node('a'),next=node('button','›');
  region.className='home-ad-strip';region.hidden=true;
  region.setAttribute('aria-label','Publicidad y promociones');
  next.type='button';next.setAttribute('aria-label','Siguiente anuncio');
  region.append(link,next);header.append(region);
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let items=[],active=0,snapshot,displayed;
  const exposures=new Map();
  function interaction(ad,event,touch){
    if(!ad.sponsored||!ad.id)return;
    fetch('/standard-api/api/conecta/home-ad-event',{method:'POST',keepalive:true,
      headers:{'Content-Type':'application/json'},body:JSON.stringify({id:touch,adId:ad.id,kind:event})}).catch(()=>{});
  }
  link.addEventListener('click',()=>{
    if(!displayed?.ad.sponsored)return;
    interaction(displayed.ad,'click',displayed.touch);
    try{sessionStorage.setItem('conecta-ad-touch',displayed.touch);}catch{}
  });
  function show(index){
    const ad=items[index];active=index;
    const existing=exposures.get(ad.id);
    displayed={ad,touch:existing||crypto.randomUUID()};
    if(ad.sponsored&&!existing){
      exposures.set(ad.id,displayed.touch);
      interaction(ad,'view',displayed.touch);
    }
    const text=node('span'),marker=node('small',ad.sponsored?'Publicidad':'Destacado');
    text.append(marker,node('strong',ad.title),node('small',ad.actionLabel));
    link.replaceChildren();
    if(ad.imageUrl){
      const picture=node('img');
      picture.src=ad.imageUrl;picture.alt='';picture.width=78;picture.height=48;picture.referrerPolicy='no-referrer';
      picture.onerror=()=>picture.remove();
      link.append(picture);
    }
    link.append(text);
    link.href=ad.href;
    link.rel=ad.sponsored?'sponsored noreferrer':'';
    next.hidden=items.length<2;
    region.hidden=false;
  }
  const advance=()=>show((active+1)%items.length);
  next.onclick=advance;
  async function refresh(){
    let current;
    try{
      const response=await fetch('/standard-api/api/conecta/home-ads',{cache:'no-store'});
      if(!response.ok)throw Error('Anuncios no disponibles');
      current=(await response.json()).items.map(ad=>({...ad,sponsored:true}));
    }catch{
      if(snapshot!==undefined)return;
      current=[];
    }
    if(!current.length)current=(await campaigns).items.slice(0,4).map(ad=>({
      title:ad.title,actionLabel:'Explorar '+ad.name,href:'/conecta/?'+new URLSearchParams({slug:ad.slug})
    }));
    const revision=JSON.stringify(current);
    if(revision===snapshot)return;
    snapshot=revision;
    const prior=items[active]?.id;
    items=current;
    if(items.length)show(Math.max(0,prior?items.findIndex(ad=>ad.id===prior):0));
    else region.hidden=true;
  }
  refresh().catch(()=>{});
  setInterval(()=>{if(!document.hidden)refresh().catch(()=>{});},60000);
  setInterval(()=>{
    if(items.length>1&&!document.hidden&&!reducedMotion.matches&&!region.matches(':hover,:focus-within'))advance();
  },9000);
}
