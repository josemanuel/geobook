# GeoBook fase C: POI personales, IndexedDB, JSON y GPX

## Instalación incremental en GitHub
Sustituye `js/app.js`, `css/main.css`, `sw.js`. Añade a `js/poi/` los archivos `storage.js`, `exchange.js`, `user-ui.js`. Conserva `vendor/`, `index.html`, `js/geo.js`, `js/pmtiles-layer.js`, `data/pois.json` y los tres módulos de POI de la fase B.

## Uso
Botón **POI** (en la columna derecha). Pestañas personales/importados/oficiales. Nuevo POI: introduce coordenadas, usa GPS (solo si precisión <=100 m) o selecciona el punto en el mapa. Guarda, edita o elimina; se persiste en IndexedDB. En Oficiales, Mostrar/Ocultar es una preferencia local, sin editar `data/pois.json`.

Exportar JSON o GPX exporta la pestaña de personales o importados activa. Para compartir todos, exporta cada pestaña. Importar JSON (esquema GeoBook v1) o GPX con `<wpt>`; elige OMITIR/SUSTITUIR/NUEVO ante conflictos. Los archivos GPX estándar no transportan todos los atributos; GeoBook usa extensiones `gb:` para radio/color/icono. Se aplican valores por defecto al importar GPX ajenos. No se incluyen fotografías embebidas.

## Pruebas
1. Servidor local `python -m http.server 8000` y abrir `http://localhost:8000/`.
2. Crear POI desde clic de mapa; guardar; verificar marcador y radio.
3. Recargar; comprobar persistencia y editar/borrar.
4. Exportar JSON y GPX; importar ambos y revisar conflictos.
5. Ocultar POI oficial, recargar, comprobar preferencia.
6. En móvil, probar alerta de proximidad con precisión GPS suficiente.
7. Publicar en GitHub Pages en `geobook`; Chrome F12 > Application > Service Workers > Unregister; recargar con Ctrl+Shift+R.

## Límites
El historial de POI personales es por navegador/dispositivo; IndexedDB puede borrarse. Haz exportaciones periódicas. La importación tiene máximo 5 MB/2000 POI. No se implementa todavía copia ZIP de fotografías ni exportación de selección individual. Los POI de usuarios no se envían a ningún servidor. El GPS y PMTiles no se han modificado funcionalmente.
