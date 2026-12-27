const allowedIcons=new Set(['pin','viewpoint','food','water','warning','parking','info']);
const validColor=/^#[0-9a-fA-F]{6}$/;
export function validateCatalog(doc){
 if(!doc||doc.schemaVersion!==1||!Array.isArray(doc.pois))throw Error('pois.json: esquema no compatible');
 const ids=new Set();return doc.pois.map((p,i)=>{
  if(typeof p.id!=='string'||!p.id.trim()||ids.has(p.id))throw Error(`POI ${i+1}: id vacío o repetido`);ids.add(p.id);
  if(typeof p.name!=='string'||!p.name.trim())throw Error(`POI ${p.id}: falta nombre`);
  if(!Number.isFinite(p.latitude)||Math.abs(p.latitude)>90||!Number.isFinite(p.longitude)||Math.abs(p.longitude)>180)throw Error(`POI ${p.id}: coordenadas inválidas`);
  if(!Number.isFinite(p.alertRadius)||p.alertRadius<=0||p.alertRadius>100000)throw Error(`POI ${p.id}: radio inválido`);
  if(typeof p.color!=='string'||!validColor.test(p.color))throw Error(`POI ${p.id}: color inválido`);
  if(p.icon!=null&&!allowedIcons.has(p.icon))throw Error(`POI ${p.id}: icono no admitido`);
  if(p.url!=null&&(!/^https:\/\//i.test(p.url)))throw Error(`POI ${p.id}: enlace debe ser HTTPS`);
  if(p.photo!=null&&(!/^https:\/\//i.test(p.photo)&&!/^\.\/assets\/images\/[a-zA-Z0-9_./-]+$/.test(p.photo)))throw Error(`POI ${p.id}: foto no permitida`);
  const alert=p.alert||{};
  return {...p,description:typeof p.description==='string'?p.description:'',enabled:p.enabled!==false,
   alert:{visual:alert.visual!==false,sound:alert.sound!==false,vibration:alert.vibration!==false,cooldownSeconds:Number.isFinite(alert.cooldownSeconds)?Math.max(0,Math.min(86400,alert.cooldownSeconds)):300}};
 });
}
export async function loadPOIs(){const response=await fetch('./data/pois.json');if(!response.ok)throw Error(`No se pudo leer pois.json (HTTP ${response.status})`);return validateCatalog(await response.json());}
export function createPOILayer(map,pois){const group=L.layerGroup().addTo(map);for(const p of pois.filter(p=>p.enabled)){
  const circle=L.circle([p.latitude,p.longitude],{radius:p.alertRadius,color:p.color,weight:1,fillOpacity:.07}).addTo(group);
  const marker=L.circleMarker([p.latitude,p.longitude],{radius:10,color:'#fff',weight:2,fillColor:p.color,fillOpacity:1}).addTo(group);
  const node=document.createElement('div');const title=document.createElement('strong');title.textContent=p.name;node.append(title);
  const desc=document.createElement('p');desc.textContent=p.description;node.append(desc);
  const category=document.createElement('small');category.textContent=`${p.category||'POI'} · radio ${p.alertRadius} m`;node.append(category);
  if(p.url){const a=document.createElement('a');a.href=p.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Abrir enlace';node.append(document.createElement('br'),a)}
  if(p.photo){const img=document.createElement('img');img.src=p.photo;img.alt=`Imagen de ${p.name}`;img.loading='lazy';img.style.maxWidth='180px';img.style.display='block';node.append(img)}
  marker.bindPopup(node);circle.bindPopup(node.cloneNode(true));
 }return group;}
