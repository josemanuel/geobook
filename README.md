# GeoBook v0.5.0: visualización D.1 + memoria geográfica E (primera iteración)

## Instalación sin edición manual
1. Descomprime este paquete en la raíz de tu repositorio local `geobook` (donde está `index.html`).
2. Ejecuta `python instalar.py` desde esa carpeta. El instalador **no sustituye** tus módulos de GPS, POI, PMTiles ni rutas; actualiza únicamente `index.html`, `js/app.js` y `sw.js` y crea copias `.bak`.
3. Publica en GitHub los archivos nuevos `js/memory/memory.js`, `css/memory.css` y los tres archivos actualizados. No publiques los `.bak`.
4. En Chrome, elimina el Service Worker anterior (F12 > Application > Service Workers > Unregister) y recarga forzadamente.

## Funciones
- **Memoria**: lista de rutas almacenadas en `geobook-routes-db`, botón Ver en mapa/Ocultar, marcadores de inicio/fin, ajuste del mapa a la extensión, varias rutas simultáneas.
- **Grabación actual**: polilínea azul refrescada cada cuatro segundos mientras se reciben puntos.
- **Comparación**: proporción aproximada de puntos de una ruta a menos de 60 m de otra; no es todavía una comparación direccional ni temporal.
- **Densidad**: círculos por celdas geográficas de aproximadamente 100 m; representación aproximada, no heatmap kernel profesional.
- **Estadísticas**: número y distancia de rutas completadas, hoy y últimos siete días.
- **Revisitas**: durante grabación, detecta posiciones a menos de 35 m de puntos históricos, con GPS de precisión <=50 m; muestra mensaje con fecha y número mínimo de rutas distintas cercanas.

## Pruebas
1. Importa una ruta GPX desde el panel **Rutas** y abre **Memoria > Ver en mapa**. Debe dibujarse en verde y centrar el mapa.
2. Selecciona otra ruta; ambas deben permanecer visibles. Pulsa Ocultar.
3. Inicia una ruta en móvil con GPS preciso y comprueba el trazado azul. La actualización puede tardar cuatro segundos.
4. Activa el mapa de densidad, comprueba las estadísticas y compara dos recorridos.
5. Recarga: los datos deben persistir; el mapa y los POI deben seguir funcionando.

## Límites reales
La memoria consulta la base de rutas de la fase D; no altera datos existentes. Las revisitas son estimaciones y no cuentan visitas únicas de manera definitiva. El algoritmo actual recorre todos los puntos históricos y puede ralentizarse con decenas de miles de muestras; la siguiente optimización es un índice espacial. La grabación no está garantizada con pantalla bloqueada. Los datos no salen del dispositivo. No se han probado aquí mapas reales ni GPS físico.
