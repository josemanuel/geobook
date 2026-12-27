# GeoBook v0.6.0: análisis espacial mejorado + administración del catálogo oficial

## Instalación segura
1. Descomprime el paquete en la raíz de tu repositorio `geobook`, sin borrar archivos existentes.
2. Ejecuta `python instalar.py` desde la raíz. Se modifican solo `index.html` y `sw.js` (copias `.bak`).
3. Sube a GitHub los archivos nuevos y los dos modificados, pero **no** los `.bak`.
4. Tras publicar, desregistra el Service Worker anterior en Chrome > F12 > Application > Service Workers, y recarga.

## Análisis avanzado
- Botón **Análisis**. Índice espacial de cuadrícula de 50 m en memoria, con consulta por radio y verificación Haversine.
- Agrupación de revisitas por ruta y separación temporal mínima de 30 minutos. Comparación horaria local de las visitas, sin asumir que los puntos equivalen a visitas independientes.
- Estadísticas de ocho ventanas móviles de siete días: rutas, kilómetros, horas, desnivel positivo.
- Densidad por celdas de unos 80 m, ponderada por número de rutas diferentes, no por número bruto de muestras GPS.
- Comparación de trazados por proporción de puntos a menos de 60 m de otra ruta.

## Administración del catálogo oficial
Abre `admin.html`. Puedes crear POI pulsando en el mapa, editar atributos, eliminar, importar y exportar `pois.json`. Para publicar los cambios, sustituye manualmente `data/pois.json` en el repositorio y actualiza la versión del Service Worker cuando sea necesario. **No hay sincronización directa con GitHub ni autenticación**: `admin.html` es público, pero no puede escribir en el repositorio.

## Pruebas
1. Comprueba que `index.html` muestra **GeoBook v0.6.0**.
2. Abre **Análisis**, verifica las ocho semanas y compara dos rutas.
3. Activa y desactiva densidad. Verifica que no modifica POI ni rutas.
4. En un móvil, realiza una ruta próxima a otra anterior con precisión GPS suficiente y comprueba el aviso de revisita.
5. Abre `admin.html`, crea un POI, expórtalo, vuelve a importarlo y comprueba el catálogo.
6. Comprueba que el mapa, el panel Rutas y los POI personales siguen funcionando.

## Límites
El índice espacial se construye en memoria al cargar los datos; no es todavía un índice persistido en IndexedDB. Las semanas son ventanas móviles de siete días, no semanas naturales ISO. Las revisitas son aproximaciones sujetas a la precisión GPS. El mapa de densidad se basa en círculos agregados, no en interpolación kernel. Los cambios del panel de administración se pierden si no exportas el JSON. No se han realizado pruebas de navegador móvil ni de integración en el repositorio real.
