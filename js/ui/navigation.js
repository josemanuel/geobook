// GeoBook v0.7.1: UI-only navigation and theme. No changes to GPS or databases.
const root=document.querySelector('main');
if(!root)throw Error('No se encontró el contenedor de GeoBook');
const top=document.createElement('div');top.className='gb-top';top.innerHTML='<div class="gb-brand">GeoBook <small>v0.7.1</small></div><div class="gb-top-actions"><button type="button" id="gbTheme" aria-label="Cambiar tema">◐ Tema</button><button type="button" id="gbMenu" aria-expanded="false" aria-controls="gbDrawer">☰ Menú</button></div>';
root.append(top);
const dock=document.createElement('nav');dock.className='gb-dock';dock.setAttribute('aria-label','Navegación principal');dock.innerHTML='<button type="button" data-view="map">⌖<span>Mapa</span></button><button type="button" data-view="routes">↝<span>Rutas</span></button><button type="button" data-view="poi">◆<span>POI</span></button><button type="button" data-view="memory">▤<span>Memoria</span></button><button type="button" data-view="settings">⚙<span>Ajustes</span></button>';root.append(dock);
const drawer=document.createElement('section');drawer.id='gbDrawer';drawer.className='gb-drawer';drawer.hidden=true;drawer.setAttribute('aria-label','Acciones de GeoBook');drawer.innerHTML='<div class="gb-drawer-head"><strong>Acciones</strong><button type="button" id="gbDrawerClose">Cerrar</button></div><div id="gbDrawerItems"></div>';root.append(drawer);
const actions=[
 ['locate','Mapa'],['follow','Mapa'],['maps','Mapa'],
 ['poiManageButton','POI'],['routePanelButton','Rutas'],['memoryButton','Memoria'],
 ['advancedPanelButton','Memoria'],['advancedEditorLink','POI'],['officialEditorLink','POI'],
 ['offlinePanelButton','Ajustes'],['installGeoBook','Ajustes']
];
// Existing modules append buttons asynchronously. Keep the original elements and event handlers.
const source=document.querySelector('.controls');
if(source){source.classList.add('gb-original-controls');source.setAttribute('aria-label','Acciones de GeoBook')}
const sections={map:['locate','follow','maps'],routes:[],poi:[],memory:[],settings:[]};
function classify(button){const text=button.textContent.trim().toLowerCase();if(button.id==='locate'||button.id==='follow'||button.id==='maps')return 'map';if(text.includes('ruta'))return 'routes';if(text==='poi'||text.includes('editor personal')||text.includes('catálogo oficial'))return 'poi';if(text.includes('memoria')||text.includes('análisis'))return 'memory';return 'settings'}
let active='map';
function renderActions(){if(!source)return;const items=document.getElementById('gbDrawerItems');items.replaceChildren();const buttons=[...source.querySelectorAll(':scope > button')];for(const button of buttons){const group=classify(button);button.dataset.gbGroup=group;button.classList.toggle('gb-active-action',group===active)}const chosen=buttons.filter(b=>classify(b)===active);if(!chosen.length){const p=document.createElement('p');p.textContent='No hay acciones adicionales en esta sección.';items.append(p)}else for(const original of chosen){const proxy=document.createElement('button');proxy.type='button';proxy.textContent=original.textContent;proxy.addEventListener('click',()=>{drawer.hidden=true;document.getElementById('gbMenu').setAttribute('aria-expanded','false');original.click()});items.append(proxy)}}
function select(view){active=view;dock.querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b.dataset.view===view?'page':'false'));renderActions();drawer.hidden=view==='map';document.getElementById('gbMenu').setAttribute('aria-expanded',String(!drawer.hidden));if(view==='map'){for(const id of ['userPoiPanel','routePanel','memoryPanel','advancedPanel','offlinePanel']){const p=document.getElementById(id);if(p)p.hidden=true}}}
dock.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b)select(b.dataset.view)});
document.getElementById('gbMenu').onclick=()=>{renderActions();drawer.hidden=!drawer.hidden;document.getElementById('gbMenu').setAttribute('aria-expanded',String(!drawer.hidden))};
document.getElementById('gbDrawerClose').onclick=()=>{drawer.hidden=true;document.getElementById('gbMenu').setAttribute('aria-expanded','false')};
// Respect system preference on first run. Persist explicit selection locally.
const stored=localStorage.getItem('geobook-theme');let theme=['light','dark'].includes(stored)?stored:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
function setTheme(t){theme=t;document.documentElement.dataset.gbTheme=t;document.getElementById('gbTheme').textContent=t==='dark'?'☀ Claro':'☾ Oscuro';localStorage.setItem('geobook-theme',t)}
setTheme(theme);document.getElementById('gbTheme').onclick=()=>setTheme(theme==='dark'?'light':'dark');
// Theme affects app chrome. Raster tiles remain their original style; optional visual dimming is CSS only.
const observer=new MutationObserver(()=>{if(!drawer.hidden)renderActions()});if(source)observer.observe(source,{childList:true});
select('map');
