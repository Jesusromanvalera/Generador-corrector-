#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$ROOT/libraries/pdfjs" "$ROOT/libraries/tesseract" "$ROOT/libraries/mammoth" "$ROOT/libraries/jszip" "$ROOT/ocr-data"
fetch(){ local url="$1" out="$2"; echo "Descargando $out"; curl -fL --retry 3 "$url" -o "$ROOT/$out"; }
BASE="https://cdn.jsdelivr.net/npm"
fetch "$BASE/mammoth@1.8.0/mammoth.browser.min.js" "libraries/mammoth/mammoth.browser.min.js"
fetch "$BASE/jszip@3.10.1/dist/jszip.min.js" "libraries/jszip/jszip.min.js"
fetch "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js" "libraries/pdfjs/pdf.min.js"
fetch "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js" "libraries/pdfjs/pdf.worker.min.js"
fetch "$BASE/tesseract.js@5/dist/tesseract.min.js" "libraries/tesseract/tesseract.min.js"
fetch "$BASE/tesseract.js@5/dist/worker.min.js" "libraries/tesseract/worker.min.js"
fetch "$BASE/tesseract.js-core@5/tesseract-core.wasm.js" "libraries/tesseract/tesseract-core.wasm.js"
fetch "$BASE/tesseract.js-core@5/tesseract-core.wasm" "libraries/tesseract/tesseract-core.wasm"
fetch "https://tessdata.projectnaptha.com/4.0.0_best_int/spa.traineddata.gz" "ocr-data/spa.traineddata.gz"
echo "Bibliotecas descargadas. Comprueba la carpeta libraries/ y ocr-data/ antes de publicar."
