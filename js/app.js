import {setupPOIUI} from './poi/user-ui.js';
import {loadPOIs,createPOILayer} from './poi/poi-manager.js';
import {ProximityMonitor} from './poi/proximity.js';
import {unlockAudio,showPOIAlert} from './poi/alerts.js';
import {startGPS,formatHeading,formatSpeed,formatAccuracy} from './geo.js';
import {makeRasterLayer} from './pmtiles-layer.js';
const $=id=>document.getElementById(id);const status=$('status'),message=$('message');
function tell(s){message.textContent=s}function setStatus(s){status.textContent=s}
if(!window.L){setStatus('Falta Leaflet');tell('No se ha cargado vendor/leaflet/leaflet.js.');throw Error('Leaflet no disponible')}
const map=L.map('map',{zoomControl:false}).setView([43.556,-5.924],12);
window.__geobookMap=map;window.dispatchEvent(new CustomEvent('geobook:map-ready',{detail:{map}}));
L.control.zoom({position:'bottomleft'}).addTo(map);
// El mapa online no se precarga masivamente; solo muestra las teselas visibles.
const onlineLayer=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
 maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
}).addTo(map);
let position=null,accuracyCircle=null,marker=null,follow=true,activeLayer=null,gpsWatch=null,proximity=null,positionCoords=null,poiLayer=null,poiUI=null;
window.addEventListener('pointerdown',unlockAudio,{once:true});
function onPosition(p){const c=p.coords,latlng=[c.latitude,c.longitude];position=latlng;positionCoords=c;
 if(!marker){marker=L.circleMarker(latlng,{radius:9,color:'#fff',weight:3,fillColor:'#007de0',fillOpacity:1}).addTo(map);accuracyCircle=L.circle(latlng,{radius:c.accuracy,color:'#007de0',weight:1,fillOpacity:.09}).addTo(map)}
 else{marker.setLatLng(latlng);accuracyCircle.setLatLng(latlng).setRadius(c.accuracy)}
 $('speed').textContent=formatSpeed(c.speed);$('heading').textContent=formatHeading(c.heading);$('accuracy').textContent=formatAccuracy(c.accuracy);
 setStatus(c.accuracy>50?'GPS impreciso':'GPS activo');if(proximity)proximity.update(c);if(follow&&c.accuracy<=100)map.panTo(latlng,{animate:false});tell(c.accuracy>50?'La precisión GPS supera 50 m; posición aproximada.':'Ubicación actualizada.');}
function onError(e){const text=e.code===1?'Permiso de ubicación denegado. Actívalo en el navegador.':e.code===2?'Ubicación no disponible. Comprueba el GPS.':e.code===3?'Tiempo de espera del GPS agotado.':e.message||'Error de GPS';setStatus('GPS sin señal');tell(text)}
function start(){if(gpsWatch!=null)navigator.geolocation.clearWatch(gpsWatch);gpsWatch=startGPS(onPosition,onError)}
$('locate').addEventListener('click',()=>{follow=true;$('follow').setAttribute('aria-pressed','true');if(position&&accuracyCircle?.getRadius()<=100)map.setView(position,Math.max(map.getZoom(),15));else tell('Posición demasiado imprecisa para centrar automáticamente.');start()});
$('follow').addEventListener('click',()=>{follow=!follow;$('follow').setAttribute('aria-pressed',String(follow));if(follow&&position&&accuracyCircle?.getRadius()<=100)map.panTo(position)});
map.on('dragstart',()=>{follow=false;$('follow').setAttribute('aria-pressed','false')});
$('maps').addEventListener('click',()=>$('mapPanel').hidden=false);$('closePanel').addEventListener('click',()=>$('mapPanel').hidden=true);
async function installMap(file,save=true){if(!file)return;setStatus('Preparando mapa…');try{
 const {layer,header}=await makeRasterLayer(file);
 if(save&&navigator.storage?.getDirectory){const root=await navigator.storage.getDirectory();const handle=await root.getFileHandle('region.pmtiles',{create:true});const writer=await handle.createWritable();await writer.write(file);await writer.close()}
 if(activeLayer)map.removeLayer(activeLayer);activeLayer=layer.addTo(map);if(map.hasLayer(onlineLayer))map.removeLayer(onlineLayer);
 if(header.minLon!=null&&header.maxLon!=null&&header.minLat!=null&&header.maxLat!=null)map.fitBounds([[header.minLat,header.minLon],[header.maxLat,header.maxLon]]);
 $('mapInfo').textContent=`${file.name} · ${(file.size/1048576).toFixed(1)} MB · zoom ${header.minZoom}-${header.maxZoom}`;setStatus('Mapa cargado');tell('Mapa regional disponible. Comprueba su cobertura antes de salir.');
 }catch(e){setStatus('Error de mapa');tell(e.message);$('mapInfo').textContent=e.message}}
$('mapFile').addEventListener('change',e=>installMap(e.target.files?.[0]));
(async()=>{try{if(navigator.storage?.getDirectory){const root=await navigator.storage.getDirectory();const handle=await root.getFileHandle('region.pmtiles');const file=await handle.getFile();await installMap(file,false)}}catch(e){if(e.name!=='NotFoundError')tell('No se pudo restaurar el mapa: '+e.message)}})();
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(e=>tell('Service Worker: '+e.message));setStatus('Esperando GPS…');start();

(async()=>{try{
 const official=await loadPOIs();const badge=document.createElement('div');badge.className='poi-badge';document.querySelector('main').append(badge);
 const button=document.createElement('button');button.type='button';button.id='poiManageButton';button.textContent='POI';document.querySelector('.controls').append(button);
 const update=(users,prefs)=>{
  const visibleOfficial=official.filter(p=>prefs.find(x=>x.poiId===p.id)?.visible!==false);
  const all=[...visibleOfficial,...users];
  if(poiLayer)map.removeLayer(poiLayer);
  poiLayer=createPOILayer(map,all);
  proximity=new ProximityMonitor(all,showPOIAlert);
  badge.textContent=`POI activos: ${all.filter(p=>p.enabled).length}`;
 };
 poiUI=setupPOIUI({map,getPosition:()=>positionCoords,official,onChanged:update});
 button.addEventListener('click',()=>poiUI.open().catch(e=>tell('Error IndexedDB: '+e.message)));
 await poiUI.refresh();
 }catch(e){tell('Error al iniciar POI: '+e.message);console.error(e)}})();

// GeoBook v0.7.0: advanced POI editors
for(const [label,path] of [["Editor personal","./personal-editor.html"],["Catálogo oficial","./admin.html"]]){const b=document.createElement("button");b.type="button";b.textContent=label;b.addEventListener("click",()=>{window.location.href=path});document.querySelector(".controls").append(b)}
