// User-controlled activation of updates, never force a reload during recording.
if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').then(reg=>{
 const offer=()=>{if(!reg.waiting)return;const b=document.createElement('button');b.type='button';b.id='geobookUpdate';b.textContent='Actualización disponible · Aplicar';b.style.cssText='position:absolute;z-index:2100;left:12px;bottom:60px;max-width:calc(100% - 24px)';document.querySelector('main').append(b);b.onclick=()=>{if(!confirm('Se recargará GeoBook. Finaliza cualquier grabación antes de actualizar. ¿Continuar?'))return;reg.waiting.postMessage({type:'SKIP_WAITING'})}};
 reg.addEventListener('updatefound',()=>{reg.installing?.addEventListener('statechange',offer)});offer();let refreshing=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!refreshing){refreshing=true;location.reload()}});
}).catch(e=>console.warn('Service Worker:',e))}
