# GeoBook v0.8.0 · Base de red viaria regional

**Requiere v0.7.2 instalada primero.** Esta fase introduce la red viaria y un ajuste visual preliminar, **no** un navegador giro a giro ni reconstrucción fiable de huecos.

## Instalación
1. Descomprime en la raíz de `geobook` sin borrar archivos anteriores.
2. Ejecuta `python instalar_080.py`.
3. Publica `index.html`, `sw.js`, `js/roads/network.js`, `js/roads/roads.js`, `css/roads.css` en GitHub.
4. Recarga tras la actualización del Service Worker.

## Datos de carreteras
No se incluyen datos regionales. Obtén una extracción OpenStreetMap autorizada de la zona de interés, por ejemplo mediante Geofabrik y QGIS, y exporta las vías como GeoJSON `FeatureCollection` de `LineString`/`MultiLineString`, coordenadas WGS84 (EPSG:4326). Conserva atributos `highway`, `name` y `oneway`. **No** descargues masivamente teselas de tile.openstreetmap.org: las imágenes del mapa no son una red enrutable.

## Uso
- En GeoBook abre **Ajustes > Red viaria** (en la interfaz v0.7.1 aparece en su menú de acciones).
- Importa el GeoJSON (máximo 20 MB), que se guarda en IndexedDB del dispositivo.
- Muestra la red viaria superpuesta en morado.
- Selecciona una ruta histórica y pulsa **Ajustar visualmente**. El resultado aparece en rojo discontinuo. No altera los datos GPS.
- Los huecos >20 s y los cambios de segmento se mantienen separados.

## Límites
El ajuste actual elige el segmento geométricamente más cercano (hasta 60 m); **no** usa HMM ni valida continuidad topológica del trayecto. En cruces o vías paralelas puede equivocarse. El grafo conecta nodos con coordenadas coincidentes; los cruces geométricos no divididos no se consideran conexiones. La función de camino más corto está preparada en el módulo de cálculo, pero no se ofrece como navegación por carretera porque faltan perfiles y restricciones completos. No hay datos reales de Asturias incluidos ni prueba de campo en esta entrega.

## Pruebas
1. Importar un GeoJSON de carreteras real de una zona pequeña y comprobar cantidad de segmentos.
2. Mostrar/ocultar red viaria.
3. Importar una ruta GPX grabada, ajustarla visualmente y comprobar que la línea roja es orientativa.
4. Comprobar que los huecos no se unen y que las rutas originales siguen exportándose sin cambios.
5. Reabrir GeoBook y comprobar persistencia de la red viaria.
