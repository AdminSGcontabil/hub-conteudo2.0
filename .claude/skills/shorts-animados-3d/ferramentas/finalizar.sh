#!/usr/bin/env bash
# uso: finalizar.sh saida.mp4   Junta quadros + mix.wav em -14 LUFS e confere o resultado.
set -euo pipefail; O="${1:?saida.mp4}"
N=$(node -p "require('./info.json').quadros" 2>/dev/null || python3 -c "import json;print(json.load(open('info.json'))['quadros'])")
T=$(ls quadros/*.jpg | wc -l); [ "$T" = "$N" ] || { echo "ERRO: $T quadros de $N"; exit 1; }
# ganho linear + limitador, em 3 voltas: o limitador tira um pouco do volume e a volta seguinte repõe
lufs(){ ffmpeg -hide_banner -i "$1" -af ebur128 -f null - 2>&1 | awk '/^ +I:/{v=$2} END{print v}'; }
G=0; for _ in 1 2 3; do ffmpeg -v error -y -i mix.wav -af "volume=${G}dB,pan=stereo|c0=c0|c1=c0,aresample=192000,alimiter=limit=0.8:level=false:attack=3:release=60,aresample=48000" master.wav; G=$(python3 -c "print(round($G + (-14) - ($(lufs master.wav)), 2))"); done
ffmpeg -v error -y -i mix.wav -af "volume=${G}dB,pan=stereo|c0=c0|c1=c0,aresample=192000,alimiter=limit=0.8:level=false:attack=3:release=60,aresample=48000" master.wav
ffmpeg -v error -y -framerate 30 -i quadros/%05d.jpg -i master.wav -c:v libx264 -crf 19 -maxrate 16M -bufsize 32M -preset medium -vf "scale=in_range=pc:out_range=tv,format=yuv420p" -c:a aac -b:a 192k -movflags +faststart -t "$(python3 -c "print($N/30)")" "$O"
echo "== conferência =="; ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration -of csv=p=0 "$O"
ffmpeg -hide_banner -i "$O" -af ebur128=peak=true -vf "freezedetect=n=0.0005:d=0.4,blackdetect=d=0.1:pix_th=0.05" -f null - 2>&1 | grep -E 'freeze_(start|dur)|black_start|^ +(I|Peak):' | sort -u || true
ffmpeg -v error -y -i "$O" -vf "fps=1,scale=230:-1,tile=9x$(( (N/30+8)/9 ))" -frames:v 1 -update 1 conferencia.jpg; echo "veja conferencia.jpg"
