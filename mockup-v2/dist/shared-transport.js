// V2 demo adapter to the existing V1 shared reservations API. No production credentials.
import {world,entities,entity,transact,today} from "./world.js";
const API="https://rutasec-viajes-sync.cebx3001.chatgpt.site";
const PREFIX="rutasec.v2.sync.";
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(PREFIX+k))??d}catch{return d}};
const write=(k,v)=>localStorage.setItem(PREFIX+k,JSON.stringify(v));
const token=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,"0")).join("");
const rideId=id=>"sync-ride-"+id, bookingId=id=>"sync-book-"+id;
let auth=read("operator",null),keys=read("tickets",{}),signature="",pending=null,operatorPending=null;
export let syncStatus="Conectando con reservas compartidas…";
async function api(path,body,key){
  const res=await fetch(API+path,{method:body?"POST":"GET",headers:{...(body?{"Content-Type":"application/json"}:{}),...(key?{Authorization:"Bearer "+key}:{})},body:body?JSON.stringify(body):undefined,cache:"no-store",credentials:"omit",signal:AbortSignal.timeout(15000)});
  const data=await res.json();
  if(!res.ok)throw Object.assign(new Error(data.error||"Error de sincronización"),{status:res.status});
  return data;
}
async function ensureOperator(){
  if(operatorPending)return operatorPending;
  operatorPending=(async()=>{
    if(!auth){auth={id:crypto.randomUUID(),token:token()};write("operator",auth)}
    try{await api("/api/operator",null,auth.token)}
    catch(e){if(e.status!==403)throw e;await api("/api/operators",{id:auth.id,name:"Rutas Andinas · V2 Demo",whatsapp:"00000000"},auth.token)}
    return auth;
  })();
  try{return await operatorPending}finally{operatorPending=null}
}
const owner=r=>auth?.id===r.operatorId?"op-rutas":"sync-op-"+r.operatorId;
function destination(w,name){return Object.values(w.entities).find(e=>e.type==="destino"&&e.name===name)?.id}
function putRide(w,r){
  const id=rideId(r.id), o=owner(r), dest=destination(w,r.destination);
  if(!w.entities[o])w.entities[o]={id:o,type:"operador",name:r.operatorName,mode:"premium",state:"activo",photo:"sprinter",location:"Ecuador",description:"Operadora de demostración conectada."};
  const fleet=Object.values(w.entities).filter(v=>v.type==="vehiculo"&&v.owner===o);
  const v=fleet.find(v=>r.vehicle.endsWith(" · "+v.plate));
  const d=v&&Object.values(w.entities).find(d=>d.type==="conductor"&&d.vehicle===v.id);
  const past=r.departsAt<Date.now()-300000;
  w.entities[id]={id,type:"viaje",remote:true,remoteId:r.id,name:r.origin+" · "+r.destination,origin:r.origin,destinationName:r.destination,destination:dest,owner:o,vehicle:v?.id,driver:d?.id,vehicleName:r.vehicle,modality:"compartido",scope:"Interprovincial",capacity:r.capacity,price:r.priceCents/100,time:r.time,date:r.date,duration:"Salida programada",photo:r.vehicleType==="minivan"?"minivan":"sprinter",mode:"marketplace",state:r.status==="published"?"activo":r.status,bookable:r.status==="published"&&!past,remoteAvailable:r.available,remoteSeats:r.reservedSeatNumbers||[],unassigned:r.unassignedOccupied||0,remoteStatus:r.status,remoteRevision:r.revision,liveId:r.liveId,description:"Viaje publicado en el inventario compartido de demostración."};
  return w.entities[id];
}
function putBooking(w,b){
  const s=putRide(w,b.ride),id=bookingId(b.id),mine=!!keys[b.id];
  w.entities[id]={id,type:"reserva",remote:true,remoteId:b.id,service:s.id,owner:s.owner,name:s.name,passenger:mine?"viajero-demo":"sync-passenger-"+b.id,passengerName:b.passengers.map(p=>p.name).join(", "),date:b.itinerary.date,time:b.itinerary.time,qty:b.seats,seats:b.seatNumbers||[],vehicle:s.vehicle,state:b.status==="cancelled"?"cancelada":b.passengers.every(p=>p.boardedAt)?"abordada":"confirmada",amount:b.payment.amountCents/100,payment:"simulado",channel:keys[b.id]?.channel||"marketplace",token:"RUTASEC-BOARD:"+b.id+":0",at:new Date(b.createdAt).toISOString(),remotePassengers:b.passengers.map(p=>({name:p.name,boardedAt:p.boardedAt}))};
  return w.entities[id];
}
export async function syncShared(){
  if(pending)return pending;
  pending=(async()=>{
    try{
      const catalog=await api("/api/catalog");
      let privateData=null;
      if(auth){try{privateData=await api("/api/operator",null,auth.token)}catch(e){if(e.status!==403)throw e}}
      const tickets=await Promise.all(Object.entries(keys).map(async ([id,k])=>{try{return (await api("/api/bookings/"+id,null,k.token)).booking}catch{return null}}));
      const rides=catalog.rides.filter(r=>r.operatorName?.endsWith("· V2 Demo")&&(r.status==="published"||r.status==="running")&&r.date>=today());
      const owned=privateData?.rides||[],bookings=[...(privateData?.bookings||[]),...tickets.filter(Boolean)];
      const next=JSON.stringify([rides,owned,bookings,today()]);
      syncStatus="Inventario compartido conectado";
      if(next===signature)return false;
      signature=next;
      transact("sync-transporte",w=>{
        for(const [id,e] of Object.entries(w.entities))if(e.remote)delete w.entities[id];
        rides.forEach(r=>putRide(w,r));owned.forEach(r=>putRide(w,r));bookings.forEach(b=>putBooking(w,b));
        w.date=today();
      });
      return true;
    }catch(e){syncStatus="Sin conexión al inventario compartido";throw e}
  })();
  try{return await pending}finally{pending=null}
}
async function refreshAfterWrite(){if(pending)try{await pending}catch{};signature="";return syncShared()}
export function recurrenceDates(date,frequency){
  const count={unico:1,diario:7,semanal:4,mensual:3}[frequency]||1, start=new Date(date+"T12:00:00Z");
  if(!Number.isFinite(+start))throw Error("Fecha inválida");
  return Array.from({length:count},(_,i)=>{
    const d=new Date(start);
    if(frequency==="mensual"){const day=d.getUTCDate();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+i);const last=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();d.setUTCDate(Math.min(day,last))}
    else d.setUTCDate(d.getUTCDate()+i*(frequency==="semanal"?7:1));
    return d.toISOString().slice(0,10);
  });
}
export async function publishShared(d,tenant,id){
  if(tenant!=="op-rutas")throw Error("Selecciona Rutas Andinas, la operadora conectada de esta demo.");
  const v=entity(d.vehicle),driver=entity(d.driver);
  if(!v||v.owner!==tenant||v.state==="mantenimiento"||!driver||driver.owner!==tenant||driver.vehicle!==v.id)throw Error("Selecciona una unidad disponible y su conductor asignado.");
  const capacity=Number(d.capacity),priceCents=Math.round(Number(d.price)*100);
  if(!Number.isInteger(capacity)||capacity<1||capacity>v.capacity||priceCents<100)throw Error("Capacidad o precio inválidos.");
  if(d.origin===d.destinationName)throw Error("Elige ciudades diferentes.");
  const base={origin:d.origin,destination:d.destinationName,time:d.time,vehicleType:v.photo==="minivan"?"minivan":"van",vehicle:(v.name+" · "+v.plate).slice(0,80),capacity,priceCents,pickupAddress:"Punto de embarque demo · "+d.origin,pickupInstructions:"Presentarse 15 minutos antes.",pickupLat:null,pickupLng:null};
  const a=await ensureOperator(), old=id&&entity(id);
  if(old?.remote){
    await api("/api/rides/"+old.remoteId,{...base,date:d.date,action:"update",expectedRevision:old.remoteRevision},a.token);
    if(old.remoteStatus==="draft"&&d.state==="activo")await api("/api/rides/"+old.remoteId,{action:"publish"},a.token);
  }else{
    const dates=recurrenceDates(d.date,d.frequency).filter(date=>Date.parse(date+"T"+d.time+":00-05:00")>Date.now()-300000);
    if(!dates.length)throw Error("Elige una fecha y hora futuras.");
    const jobKey=JSON.stringify([base,dates,d.state]);
    const jobs=read("publishJobs",{});
    const requests=jobs[jobKey]||dates.map(()=>crypto.randomUUID());
    jobs[jobKey]=requests;write("publishJobs",jobs);
    for(let i=0;i<dates.length;i++)await api("/api/rides",{...base,date:dates[i],requestId:requests[i],publish:d.state==="activo"},a.token);
    delete jobs[jobKey];write("publishJobs",jobs);
  }
  await refreshAfterWrite();
}
export async function purchaseShared(service,d,seats,checkout){
  if(!service.remote||d.date!==service.date||d.time!==service.time)throw Error("La fecha y hora corresponden a la salida publicada.");
  if(d.coupon)throw Error("Los cupones de turismo no se aplican a esta salida compartida.");
  if(seats.length!==Number(d.qty))throw Error("Selecciona todos tus asientos.");
  const fingerprint=JSON.stringify([service.remoteId,seats,d.name,d.payment]);
  let p=read("pendingPayment",null);
  if(p?.fingerprint!==fingerprint){p={fingerprint,requestId:crypto.randomUUID(),token:token()};write("pendingPayment",p)}
  const names=Array.from({length:seats.length},(_,i)=>i===0?d.name:d.name+" "+(i+1));
  const {booking:b}=await api("/api/bookings",{rideId:service.remoteId,requestId:p.requestId,bookingToken:p.token,seats:seats.length,mode:"shared",quotedPriceCents:Math.round(service.price*100),passengers:names,paymentMethod:d.payment==="Transferencia demo"?"transfer":d.payment==="Tarjeta débito demo"?"debit":"credit",seatNumbers:seats});
  keys[b.id]={token:p.token,channel:checkout.channel};write("tickets",keys);write("pendingPayment",null);
  transact("reserva-compartida",w=>{
    const x=putBooking(w,b),s=w.entities[x.service];
    if(checkout.channel!=="pos")w.context={destination:s.destination||"guayaquil",stage:"antes",date:x.date,booking:x.id};
    w.notifications.unshift({id:crypto.randomUUID(),text:"Reserva confirmada. Tu QR está en Mi viaje.",at:new Date().toISOString()});
  });
  try{await refreshAfterWrite()}catch{}
  if(!entity(bookingId(b.id)))transact("reserva-recuperada",w=>putBooking(w,b));
  return entity(bookingId(b.id));
}
export async function sharedBookingAction(b,action,tenant){
  const a=action==="abordar"?"board":action==="cancelar"?"cancel":null;
  if(!a)throw Error("Acción no disponible");
  if(a==="board"){
    if(tenant!=="op-rutas"||!auth||b.owner!==tenant)throw Error("Este QR no pertenece a tu operadora.");
    const fresh=(await api("/api/operator",null,auth.token)).bookings.find(x=>x.id===b.remoteId);
    if(!fresh||fresh.status!=="confirmed"||fresh.passengers.every(p=>p.boardedAt))throw Error("Boleto no válido o ya abordado.");
    for(const [i,p] of fresh.passengers.entries())if(!p.boardedAt)await api("/api/bookings/"+b.remoteId,{action:"board",passengerIndex:i},auth.token);
  }else{
    const k=tenant===b.owner&&auth?auth.token:keys[b.remoteId]?.token;
    if(!k)throw Error("No tienes acceso a esta reserva.");
    await api("/api/bookings/"+b.remoteId,{action:"cancel"},k);
  }
  await refreshAfterWrite();
}
export async function sharedRideAction(s,action){
  if(!s?.remote||s.owner!=="op-rutas"||!auth)throw Error("Salida no autorizada.");
  await api("/api/rides/"+s.remoteId,{action},auth.token);await refreshAfterWrite();
}
export function startSync(){
  const refresh=()=>{if(!document.hidden)syncShared().catch(()=>{})};
  refresh();setInterval(refresh,2200);document.addEventListener("visibilitychange",refresh);
}
