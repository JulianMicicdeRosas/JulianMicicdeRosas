#!/bin/bash
# ─────────────────────────────────────────────────────────────────────────────
#  Poesía Tipográfica — ACTUALIZAR a la última versión (doble clic; la primera vez: clic derecho → Abrir)
#  Baja la versión nueva de GitHub y la copia encima del programa sin tocar .env, ajustes,
#  grabaciones ni dependencias (lo reemplazado queda en respaldos/). Si falta la web en vivo,
#  la configura con charlas-sys-claves.txt. Sirve dentro de la carpeta del programa o suelto: lo busca.
# ─────────────────────────────────────────────────────────────────────────────
AQUI="$(cd "$(dirname "$0")" && pwd)"
TMPD="$(mktemp -d)"
ZIP="https://github.com/JulianMicicdeRosas/JulianMicicdeRosas/archive/refs/heads/charlas-flat.zip"
echo; echo "Bajando la versión nueva…"
if ! curl -fsSL "$ZIP" -o "$TMPD/v.zip" || ! unzip -q "$TMPD/v.zip" -d "$TMPD"; then
  echo "[!] No se pudo bajar la versión nueva. Revisá la conexión y volvé a probar."; read -r -p "Enter para cerrar…" _; exit 1
fi
NUEVA="$TMPD/JulianMicicdeRosas-charlas-flat/poesia-tipografica"
ARGS=(--nueva "$NUEVA")
[ -f "$AQUI/server.py" ] && ARGS+=(--programa "$AQUI")
PY=python3
[ -x "$AQUI/.venv/bin/python" ] && PY="$AQUI/.venv/bin/python"
"$PY" "$NUEVA/tools/actualizar.py" "${ARGS[@]}"
rm -rf "$TMPD"
echo; read -r -p "Enter para cerrar…" _
