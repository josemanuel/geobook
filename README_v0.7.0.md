# GeoBook v0.7.0 | Editor personal v0.6.1 + PWA offline

## Entrega incremental, sin sobrescribir lo que ya funciona
**No es una instalación completa desde cero**. Necesita tu repositorio `geobook` v0.6.0 con `vendor/leaflet/`, `vendor/pmtiles/` y los módulos existentes. El ZIP contiene los archivos nuevos y un instalador que modifica de forma controlada los cuatro archivos necesarios. No subas `node_modules` ni los `.bak`.

### Instalación
1. Haz copia de seguridad de tu carpeta local y exporta tus POI y rutas desde GeoBook.
2. Descomprime este ZIP en la **raíz** de la carpeta local `geobook` (donde está `index.html`).
3. Ejecuta `python instalar_geobook.py` desde esa carpeta.
4. Comprueba en localhost con `python -m http.server 8000` y abre `http://localhost:8000/`.
5. Publica en GitHub **los archivos nuevos** y los modificados `index.html`, `js/app.js`, `css/main.css`, `sw.js`. No publiques `sw-v0.7.template.js`, `instalar_geobook.py` ni los `.bak`.
6. Tras publicar, espera el despliegue, abre `https://josemanuel.github.io/geobook/`, cierra grabaciones activas, acepta la actualización si aparece o desregistra el SW anterior y recarga.

### Editor personal (v0.6.1)
Desde GeoBook pulsa **Editor personal**. Se abre `personal-editor.html`: crear sobre el mapa, editar, borrar, importar/exportar JSON/GPX, copiar POI oficial a IndexedDB. No modifica el catálogo publicado ni escribe en GitHub. Si hay un PMTiles regional activo, el editor personal también intenta mostrarlo offline. **Catálogo oficial** abre `admin.html` para exportar un nuevo `pois.json`.

### Offline (v0.7.0)
- PWA: `manifest.webmanifest`, iconos PNG 192/512, service worker de caché versionada. En Chrome/Edge puede aparecer el botón **Instalar GeoBook**; en iOS utiliza Compartir > Añadir a pantalla de inicio.
- **Offline**: importa archivos PMTiles **raster** (PNG/JPEG/WebP) de origen autorizado. Cada región se copia a OPFS y se registra en IndexedDB. El mapa activo se recuerda y se restaura al abrir.
- Se comprueba tamaño de archivo y cabecera PMTiles, **no** checksum criptográfico. La cobertura se muestra como límites del archivo y avisa si el centro del mapa sale de ellos. La cobertura exacta por tesela no se verifica.
- Diagnóstico con `navigator.storage.estimate()` y `persist()`; las cuotas son estimaciones, no garantía.
- Copias de seguridad JSON de POI personales, preferencias, rutas y puntos; restauración por ID. **No incluye** PMTiles ni fotos como blobs. Haz copias antes de cambiar de navegador o borrar datos.
- Actualización controlada: SW nuevo espera autorización antes de tomar el control; nunca borra IndexedDB.

### Pruebas de aceptación
1. Crear POI en `personal-editor.html`, cerrar y reabrir; debe persistir y aparecer en GeoBook.
2. Copiar un POI oficial y exportar/importar GPX/JSON.
3. Instalar PWA, cerrar y reabrir. Comprobar `Application > Manifest` y `Service Workers`.
4. Importar un PMTiles raster autorizado, activar, desconectar red, recargar y comprobar cobertura. No se incluye mapa regional en el paquete.
5. Diagnóstico de almacenamiento y persistencia; exportar copia JSON, importar en perfil de prueba y verificar POI y rutas.
6. Confirmar que GPS, grabación, memoria y administración oficial siguen funcionando.

### Límites conocidos
- PWA no garantiza GPS en segundo plano con pantalla bloqueada.
- El mapa online usa servidores OSM solo para visualización normal. **No** se implementa precarga masiva de sus teselas.
- Las regiones PMTiles deben proporcionarse manualmente; no hay servidor de descargas ni conversión de teselas vectoriales.
- OPFS e IndexedDB pueden ser borrados por el navegador. La copia JSON no protege la cartografía ni fotos.
- No se ha realizado una prueba completa en un móvil real ni con un archivo PMTiles raster real en este entorno.

Visual in this file was generated with Microsoft Copilot.
