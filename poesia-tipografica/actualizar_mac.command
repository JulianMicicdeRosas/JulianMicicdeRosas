#!/bin/bash
# ─────────────────────────────────────────────────────────────────────────────
#  Poesía Tipográfica — ACTUALIZAR a la última versión (doble clic; la primera vez: clic derecho → Abrir)
#  Baja la versión nueva de GitHub y la copia encima del programa sin tocar .env, ajustes,
#  grabaciones ni dependencias (lo reemplazado queda en respaldos/). Si falta la web en vivo,
#  la configura con charlas-sys-claves.txt. Sirve dentro de la carpeta del programa o suelto: lo busca.
#  Sin bajar nada, desde Terminal:
#    bash -c "$(curl -fsSL https://raw.githubusercontent.com/JulianMicicdeRosas/JulianMicicdeRosas/charlas-flat/poesia-tipografica/actualizar_mac.command)"
# ─────────────────────────────────────────────────────────────────────────────
AQUI="$(cd "$(dirname "$0")" 2>/dev/null && pwd)"; [ -f "$AQUI/server.py" ] || AQUI=""
TMPD="$(mktemp -d)"
ZIP="https://github.com/JulianMicicdeRosas/JulianMicicdeRosas/archive/refs/heads/charlas-flat.zip"
echo; echo "Bajando la versión nueva…"
if ! curl -fsSL "$ZIP" -o "$TMPD/v.zip" || ! unzip -q "$TMPD/v.zip" -d "$TMPD"; then
  echo "[!] No se pudo bajar la versión nueva. Revisá la conexión y volvé a probar."; read -r -p "Enter para cerrar…" _; exit 1
fi
NUEVA="$TMPD/JulianMicicdeRosas-charlas-flat/poesia-tipografica"
ARGS=(--nueva "$NUEVA")
[ -n "$AQUI" ] && ARGS+=(--programa "$AQUI")
# el Python del programa (si no, el de la Mac; si no hay, macOS ofrece instalarlo)
PY=""
if [ -n "$AQUI" ] && [ -x "$AQUI/.venv/bin/python" ]; then PY="$AQUI/.venv/bin/python"
else
  for v in $(find "$HOME" -maxdepth 6 -path '*/.venv/bin/python' -not -path '*/Library/*' 2>/dev/null); do
    [ -f "$(dirname "$(dirname "$(dirname "$v")")")/server.py" ] && { PY="$v"; break; }
  done
fi
[ -z "$PY" ] && PY="$(command -v python3)"
[ -z "$PY" ] && { echo "[!] No encontré Python. Abrí el programa una vez con start_mac.command y volvé a probar."; read -r -p "Enter para cerrar…" _; exit 1; }
"$PY" "$NUEVA/tools/actualizar.py" "${ARGS[@]}"
rm -rf "$TMPD"
echo; read -r -p "Enter para cerrar…" _
