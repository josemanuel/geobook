# GeoMemoria · Fase A

Mapa Leaflet, posicionamiento GPS en vivo y cartografía regional PMTiles raster. Sin backend ni compilación de la aplicación.

## Preparación (una vez, con Internet)

Se necesita Node.js/npm **solo para descargar las bibliotecas vendorizadas**. En la raíz del proyecto:

```sh
node tools/vendor.mjs
python3 -m http.server 8000
```

Abrir http://localhost:8000/ . No abrir `index.html` mediante `file://`.

**Importante:** el ZIP no incluye las bibliotecas de terceros ni un mapa regional, ya que no se pudieron descargar en este entorno. `vendor.mjs` las copia al repositorio. Antes de publicar, ejecutar el script y comprobar en consola que PMTiles exporta `PMTiles` y `FileSource` (la distribución puede variar entre versiones). Si el módulo publicado no exporta FileSource, se deberá ajustar el adaptador.

## Mapas

Pulsa **Mapa offline**, elige un archivo `.pmtiles` de teselas **raster** (PNG/JPEG/WebP), legalmente obtenido, y espera a que termine la copia local. El archivo se conserva en OPFS si el navegador lo soporta. **No se incluye cartografía**. No usar descarga masiva de `tile.openstreetmap.org`, cuya política la prohíbe.

La fase A admite **un mapa regional** y no implementa descarga remota ni administración de varias regiones. Sin un PMTiles cargado se muestra fondo liso, no un mapa base.

## GitHub Pages

Subir todo el contenido de la carpeta, incluyendo `vendor/` ya poblado, a la raíz de un repositorio. Settings > Pages > Deploy from a branch > main / root. Abrir `https://USUARIO.github.io/REPOSITORIO/`. Todas las rutas son relativas y el SW tiene ámbito en el directorio del repositorio.

## Pruebas manuales

1. Verificar mapa sin errores JS con un PMTiles raster conocido y límites geográficos válidos.
2. Autorizar GPS; comprobar círculo de precisión, velocidad, rumbo (pueden ser nulos), y seguimiento.
3. Arrastrar mapa: el seguimiento se desactiva. Pulsar **Seguir** para recuperarlo.
4. Denegar ubicación: debe aparecer un error legible sin bloquear el mapa.
5. Recargar tras importar mapa: verificar restauración desde OPFS.
6. Tras cargar una vez y activar el SW, desconectar red y recargar: comprobar shell, biblioteca y mapa OPFS. La geolocalización offline depende del dispositivo.

## Alcance y limitaciones

No se garantiza ejecución GPS con pantalla bloqueada ni precisión fija. La velocidad/rumbo pueden ser null. OPFS/Cache API pueden ser borrados por el navegador. El Service Worker precachea archivos de aplicación pero **no** el mapa: el mapa se guarda en OPFS. En navegadores sin OPFS, el mapa solo dura hasta recargar. No hay rutas, POI ni panel de administración en esta fase.

## Corrección de arranque v2

Se elimina la importación estática de PMTiles: un error en esa dependencia ya no bloquea el arranque del GPS y Leaflet. Si el estado sigue en «Iniciando…», abrir F12 > Consola y comprobar los errores. Para forzar la actualización del SW, DevTools > Application > Service Workers > Unregister, y recargar.
