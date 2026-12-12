#!/bin/bash
# assemble.sh — muxa cada shot renderizado com a narração energizante v2
# + efeitos sonoros (mux-shot.sh) e concatena tudo em anubis-vs-medusa-final.mp4.
# Ordem: cartão de local (00b), cartão individual da Medusa (00c), cartão VS
# animado (00a), depois a batalha 01..12. Durações: 00a 5.0s (animado),
# 00b/00c 2.0s, 04/09 5.0s, 01/02/05/07/11/12 4.5s, demais 4.0s. Total ~62.5s.
# Uso: ./assemble.sh   (depois de ./render-all.sh, ou no GitHub Actions)
set -e
cd "$(dirname "$0")"

declare -a SHOTS=(
  "shot00b:2.0" "shot00c:2.0" "shot00a:5.0"
  "shot01:4.5" "shot02:4.5" "shot03:4.0" "shot04:5.0" "shot05:4.5" "shot06:4.0"
  "shot07:4.5" "shot08:4.0" "shot09:5.0" "shot10:4.0" "shot11:4.5" "shot12:5.0"
)

mkdir -p final-shots
> concat-final.txt
for entry in "${SHOTS[@]}"; do
  IFS=':' read -r shot dur <<< "$entry"
  [ -s "renders/$shot.mp4" ] || { echo "MISSING renders/$shot.mp4 — renderize antes (./render-all.sh ou GitHub Actions)"; exit 1; }
  ./mux-shot.sh "$shot" "$dur"
  echo "file 'final-shots/$shot.mp4'" >> concat-final.txt
done

ffmpeg -y -v error -f concat -safe 0 -i concat-final.txt -c copy anubis-vs-medusa-final.mp4
echo "=== FINAL ==="
ffprobe -v error -show_entries format=duration,size \
  -show_entries stream=codec_name,codec_type,width,height,r_frame_rate \
  -of default=noprint_wrappers=1 anubis-vs-medusa-final.mp4
