# GeoBook v0.7.1 · Rediseño de interfaz y tema claro/oscuro

**Actualización incremental para GeoBook v0.7.0**, no una instalación independiente.

## Qué cambia
- Barra inferior: Mapa, Rutas, POI, Memoria y Ajustes.
- Menú contextual por sección que reutiliza los botones y sus manejadores originales. No cambia GPS, IndexedDB, PMTiles ni POI.
- Cabecera GeoBook v0.7.1.
- Selector Claro/Oscuro con preferencia persistente en `localStorage`; por defecto respeta el tema del sistema.
- Se mantienen los paneles actuales, sin reescribirlos.

## Limitación cartográfica importante
El tema claro/oscuro **cambia la interfaz**, no las teselas raster de OpenStreetMap ni las imágenes raster incluidas en PMTiles. Estas ya llevan colores incorporados. Para mapas realmente oscuros necesitaríamos una fuente de teselas oscuras autorizada o PMTiles vectoriales y un estilo compatible. No se invierten colores artificialmente para preservar legibilidad de carreteras y etiquetas.

## Instalación
1. Haz copia de seguridad del repositorio local y exporta tus POI y rutas.
2. Descomprime este ZIP en la raíz de tu repositorio `geobook` v0.7.0, conservando todo lo anterior.
3. Ejecuta `python instalar_interfaz.py` en esa carpeta. Se modifican solo `index.html` y `sw.js` y se crean copias `.bak`.
4. Publica en GitHub `index.html`, `sw.js`, `css/navigation.css` y `js/ui/navigation.js`.
5. No publiques `.bak` ni `node_modules`. Espera al despliegue y aplica la actualización del Service Worker.

## Pruebas
1. Abre GeoBook y comprueba la barra inferior y la versión v0.7.1.
2. En cada sección, comprueba que el menú muestra las acciones correctas y que abren los paneles existentes.
3. Alterna claro/oscuro, recarga y comprueba que se recuerda la elección.
4. Comprueba que las teselas siguen visibles y no cambian artificialmente de color.
5. Prueba en móvil vertical y PC: GPS, POI, rutas, memoria, editor personal, Offline y copias.
6. Comprueba que la barra inferior no tapa botones de formularios o el aviso de proximidad.

## Verificación
Se ha comprobado la sintaxis JavaScript y el instalador con archivos de ejemplo. No se ha validado la interfaz en un navegador real con todos los módulos cargados; considérala una versión candidata para tus comprobaciones pendientes.
