#!/usr/bin/env bash
# uso: preparar.sh <pasta-do-video>   Cria o projeto e confere o que falta. Não sobrescreve historia.js.
set -euo pipefail
S="$(cd "$(dirname "$0")/.." && pwd)"; P="${1:?informe a pasta do vídeo}"; mkdir -p "$P"; cd "$P"
cp -r "$S/motor" "$S/ferramentas" .
[ -f historia.js ] || cp "$S/exemplo/historia.js" historia.js
[ -f roteiro.txt ] || cp "$S/exemplo/roteiro.txt" roteiro.txt
[ -f package.json ] || echo '{"private":true,"type":"module"}' > package.json
{ [ -d node_modules/three ] && [ -d node_modules/@fontsource/baloo-2 ]; } || npm i --no-fund --no-audit three@0.170.0 @fontsource/archivo-black@5 @fontsource/baloo-2@5
for c in node python3 ffmpeg ffprobe; do command -v $c >/dev/null || echo "FALTA: $c"; done
python3 -c 'import numpy' 2>/dev/null || echo 'FALTA: numpy (python3 -m pip install numpy)'
if ! node -e "require('playwright')" 2>/dev/null; then
  echo 'FALTA: playwright (npm i playwright && npx playwright install chromium)'; fi
echo "Projeto pronto em $P"
