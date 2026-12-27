# GeoBook fase B · POI y avisos

## Instalación
Sustituir exactamente `js/app.js`, `css/main.css` y `sw.js` en el repositorio. Añadir `js/poi/` con sus tres archivos y `data/pois.json`. Conservar `vendor/`, `js/geo.js`, `js/pmtiles-layer.js`, `index.html` y los demás archivos. No subir node_modules.

## Configuración
`data/pois.json` incluye **un ejemplo desactivado** en Avilés, no un punto real verificado. Editar coordenadas, nombre y descripción y cambiar `enabled` a `true` para activar. Se muestran marcadores circulares coloreados y radios de aviso; pulsar un marcador para ver su ficha.

Los avisos se disparan al entrar en el radio, solo con precisión GPS <= min(radio,100 m). Se usa histéresis de salida y cooldown por POI. Sonido requiere un primer toque sobre la pantalla y vibración depende del dispositivo. Con precisión mala en un PC puede que no salten avisos; probar en móvil al aire libre.

## Prueba local
Desde la raíz: `python -m http.server 8000`, abrir http://localhost:8000/. Activar un POI de prueba en el JSON con coordenadas próximas a la ubicación real. Comprobar contador de POI, marcador, popup y aviso al entrar. Para rearmar la entrada, salir del radio ampliado y volver. No simular posiciones GPS sin indicarlo.

## GitHub Pages
Publicar los archivos en el mismo repositorio `geobook` y ruta correspondiente. Tras desplegar, en Chrome F12 > Application > Service Workers > Unregister, recargar con Ctrl+Shift+R. Probar también con red desconectada tras la precarga completa del Service Worker.

## Limitaciones
No incluye edición de POI en la app: eso corresponde a la fase E. Los cambios del JSON requieren publicar una nueva versión y actualizar la caché. Fotos HTTPS remotas no estarán disponibles offline. No hay garantía de avisos si la PWA está suspendida, ni de sonido automático sin gesto previo. Esta entrega no se ha probado con GPS real ni un PMTiles raster real.
