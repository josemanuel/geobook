from pathlib import Path
from shutil import copy2
import re
root=Path.cwd(); index=root/'index.html'; app=root/'js/app.js'; sw=root/'sw.js'
if not all(p.exists() for p in [index,app,sw]):raise SystemExit('Ejecuta instalar.py en la raiz del repositorio geobook, con index.html, js/app.js y sw.js presentes.')
html=index.read_text(encoding='utf-8');js=app.read_text(encoding='utf-8');worker=sw.read_text(encoding='utf-8')
if '</head>' not in html or '</body>' not in html or 'L.map(' not in js or 'const FILES=[' not in worker:raise SystemExit('Estructura no reconocida. No se han realizado cambios.')
# La instancia de Leaflet se publica para el modulo de visualizacion.
if 'window.__geobookMap' not in js:
    match=re.search(r'const map\s*=\s*L\.map\([^;]+;',js)
    if not match:raise SystemExit('No se ha encontrado la inicializacion de Leaflet. No se han realizado cambios.')
    js=js[:match.end()]+"\nwindow.__geobookMap=map;window.dispatchEvent(new CustomEvent('geobook:map-ready',{detail:{map}}));"+js[match.end():]
# El modulo de memoria se carga despues del modulo principal, pero tambien admite carga previa.
if './css/memory.css' not in html:html=html.replace('</head>','<link rel="stylesheet" href="./css/memory.css"></head>')
if './js/memory/memory.js' not in html:html=html.replace('</body>','<script type="module" src="./js/memory/memory.js"></script></body>')
html=html.replace('GeoMemoria','GeoBook')
if '<strong>GeoBook</strong>' in html:html=html.replace('<strong>GeoBook</strong>','<strong>GeoBook <small>v0.5.0</small></strong>')
else:html=re.sub(r'(<strong>GeoBook\s*<small>)[^<]+(</small>)',r'\g<1>v0.5.0\2',html)
if "'./js/memory/memory.js'" not in worker:worker=worker.replace('const FILES=[',"const FILES=['./js/memory/memory.js','./css/memory.css',")
worker=re.sub(r"const CACHE='[^']+'","const CACHE='geobook-e-v0-5-0'",worker,count=1)
# Cambia solo la cache propia de la aplicacion, sin borrar datos IndexedDB.
worker=worker.replace("k.startsWith('geobook-d-')", "(k.startsWith('geobook-d-')||k.startsWith('geobook-e-'))")
for p in [index,app,sw]:copy2(p,p.with_suffix(p.suffix+'.bak'))
index.write_text(html,encoding='utf-8');app.write_text(js,encoding='utf-8');sw.write_text(worker,encoding='utf-8')
print('GeoBook v0.5.0 instalado. Copias de seguridad: index.html.bak, js/app.js.bak, sw.js.bak')
