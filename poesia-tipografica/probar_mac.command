#!/bin/bash
# ─────────────────────────────────────────────────────────────────────────────
#  Poesía Tipográfica — PROBAR TODO en la Mac (doble clic)
#  Arranca el show en una ventana (no pantalla completa) y abre, en el navegador, la página del público
#  (charlas-sys) y la de control (charlas-sys/control), para probar la secuencia completa en una sola compu.
#  Cerrar la ventana de Terminal apaga todo.
# ─────────────────────────────────────────────────────────────────────────────
cd "$(dirname "$0")" || exit 1
FLAT_MODO=V FLAT_PRUEBA=1 exec ./start_mac.command
