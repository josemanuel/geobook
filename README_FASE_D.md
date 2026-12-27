# GeoBook fase D - Grabacion e historial de rutas

Esta entrega es un **modulo aditivo** para preservar la fase C ya verificada.

1. Copia `js/routes/routes.js` al repositorio.
2. En `index.html`, justo antes de `</body>`, agrega esta linea:
   `<script type="module" src="./js/routes/routes.js"></script>`
3. En `css/main.css`, agrega el contenido de `css/routes.css` al final, o enlaza el archivo con `<link rel="stylesheet" href="./css/routes.css">` en el `<head>`.
4. Publica en GitHub Pages y recarga. Si el Service Worker antiguo mantiene el HTML en cache, desregistralo en F12 > Application > Service Workers y haz recarga forzada. Para soporte offline completo del modulo, incluye sus dos archivos en la lista FILES del `sw.js` y aumenta su version.

Boton Rutas: iniciar, pausar/reanudar, finalizar; historial y exportaciones GPX/JSON; importacion de tracks GPX y JSON de GeoBook. GPS con precision <=50 m; minimo 3 segundos y 5 m entre puntos; se descartan saltos improbables. Las pausas se separan en segmentos GPX. La duracion es tiempo de grabacion sin pausas; desnivel estimado por GPS, sin modelo de elevaciones. No hay grabacion garantizada con pantalla bloqueada.

**Limitacion importante**: la grabacion usa un segundo watchPosition independiente del modulo GPS de fase A. Se guarda cada punto aceptado en IndexedDB. No se modifica `geobook-db` de POI; las rutas se guardan en `geobook-routes-db`. No hay sincronizacion remota.

Pruebas: crear ruta, pausar, reanudar, finalizar, recargar, exportar JSON/GPX e importar ambos; verificar persistencia, distancias y estado de rutas interrumpidas. Se ha comprobado sintaxis, no GPS fisico.

### Instalación automática, sin editar código
Descomprime el ZIP **dentro de la raíz de tu repositorio local** (donde está `index.html`). Desde esa carpeta ejecuta `python instalar.py`. El script añade las referencias HTML y precaché, actualiza el nombre de caché y crea copias `index.html.bak` y `sw.js.bak`. Revisa que no se suban los `.bak` a GitHub. Publica los archivos nuevos y los dos modificados. No ejecutes el instalador en otra carpeta.
