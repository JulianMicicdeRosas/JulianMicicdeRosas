#!/bin/bash
# Diagnóstico: clave/API de OpenAI, 5 s del micrófono transcriptos por OpenAI y la web en vivo. No cambia nada.
cd "$(dirname "$0")" || exit 1
if [ ! -x .venv/bin/python ]; then
  echo "Primero abre start_mac.command una vez (prepara Python)."
else
  .venv/bin/python server.py --check
fi
read -r -p "Enter para cerrar…" _
