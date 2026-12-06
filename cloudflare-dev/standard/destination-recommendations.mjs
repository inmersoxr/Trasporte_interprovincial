const titles={hotel:'Hospedaje',restaurant:'Gastronomía',agency:'Tours',attraction:'Experiencias'};
const node=(tag,text)=>Object.assign(document.createElement(tag),{textContent:text||''});
const placeHref=slug=>'/conecta/?'+new URLSearchParams({slug});

export function renderDestinationRecommendations(booking){
  const destination=booking.destinationPlace;
  if(!destination)return null;
  const panel=node('section');
  panel.className='ticket-recommendations';
  const heading=node('h4','Qué hacer en '+destination.name),browse=node('a','Explorar '+destination.name);
  browse.href=placeHref(destination.slug);
  const stages={before:'Antes de salir',during:'Durante el viaje',arrival:'Al llegar',after:'Después del viaje'};
  const stage=stages[booking.destinationStage];
  panel.append(heading);
  if(stage)panel.append(node('p',stage));
  const items=booking.destinationRecommendations||[];
  if(items.length){
    const list=node('ul');
    for(const item of items){
      const entry=node('li'),link=node('a');
      link.href=placeHref(item.slug);
      if(item.imageUrl){
        const image=node('img');
        image.src=item.imageUrl;image.alt='';image.loading='lazy';image.width=80;image.height=52;
        link.append(image);
      }
      const text=node('span');
      text.append(node('strong',item.name),node('small',titles[item.kind]+(item.bookable?' · Consultar cupos':'')));
      link.append(text);entry.append(link);list.append(entry);
    }
    panel.append(list);
  }
  panel.append(browse);
  return panel;
}
