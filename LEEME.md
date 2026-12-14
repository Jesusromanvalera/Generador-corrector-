# Generador de Correctores PWA

## Qué contiene
- `index.html`: generador basado en el HTML original adjunto.
- `manifest.webmanifest`: identidad e instalación de la PWA.
- `sw.js`: caché offline del shell y caché dinámica de recursos del mismo origen.
- `icons/`: iconos PNG y SVG.
- `libraries/` y `ocr-data/`: dependencias locales que permiten leer DOCX/PDF e imágenes sin CDN una vez descargadas.
- `index-original.html`: copia intacta del original.

## Paso imprescindible para OCR/PDF realmente offline
En este entorno no ha sido posible descargar los binarios externos. Ejecuta `descargar-dependencias.sh` en un equipo con Internet (requiere `curl`) para incorporar las bibliotecas y el modelo español de OCR. Después publica también esas carpetas. No borres `libraries/` ni `ocr-data/`.

El script fija versiones de Mammoth 1.8.0, JSZip 3.10.1, PDF.js 3.11.174 y Tesseract.js 5. La primera lectura puede tardar porque el navegador debe cargar el motor y el modelo de idioma.

## Publicación
1. Sube TODO el contenido de esta carpeta a la raíz de un repositorio GitHub.
2. En GitHub: Settings → Pages → Deploy from a branch → `main` → `/ (root)`.
3. Espera a que GitHub Pages publique la dirección HTTPS.
4. Abre esa dirección en Safari (iPhone) o Chrome (Android/ordenador).
5. En iPhone: Compartir → Añadir a pantalla de inicio. En Android/Chrome: menú → Instalar aplicación.
6. Abre una vez la app con conexión para que el Service Worker guarde el shell y los recursos. Para que el OCR sea offline, abre previamente el flujo de OCR al menos una vez y verifica que el motor/modelo se descargaron y quedaron en caché.

## Sobre los correctores generados
El generador conserva la exportación de correctores como HTML independiente. El HTML generado incluye metadatos de instalación y registra `./sw.js`. Para que un corrector concreto pueda instalarse como app, debe estar publicado en la misma web HTTPS, junto a `sw.js` e `icons/` (no basta con abrirlo desde Archivos/Descargas). Si solo se comparte como archivo local, seguirá siendo un HTML utilizable, pero no una PWA instalable.

## Datos y privacidad
La aplicación no incorpora servidor ni sincronización. Las notas del registro de clase siguen siendo temporales en la versión base del corrector; para persistencia entre sesiones hace falta añadir almacenamiento local IndexedDB. No se envían los documentos a un servidor de esta aplicación. Las bibliotecas de terceros se ejecutan localmente.

## Pruebas recomendadas antes de usar con exámenes reales
- Instalar en iPhone y Android.
- Activar modo avión y abrir el generador.
- Crear un corrector y publicarlo en la misma raíz o carpeta publicada.
- Leer DOCX, PDF con texto, PDF escaneado, JPG y PNG sin conexión.
- Comparar la transcripción OCR con el original: el OCR puede cometer errores, especialmente con fracciones, exponentes y escritura manual.
- Verificar exportaciones CSV/TXT y recuperación de datos.
