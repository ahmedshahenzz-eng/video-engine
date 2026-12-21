#!/bin/sh
# Build one brain-challenge Short: events → mix → frames → master (−14 LUFS) → <name>.mp4
# usage: films/_kit/make.sh films/<dir> <output-name>
set -e
LIB=$(cd "$(dirname "$0")/../.." && pwd); export LIB
F=$(cd "$1" && pwd); NAME=$2
export PLAYWRIGHT_CHROME=${PLAYWRIGHT_CHROME:-/opt/pw-browsers/headless_shell_as_downloaded/chrome-headless-shell}
cd "$LIB"
node core/render/events.mjs "$F" --size 1080x1920 2>&1 | grep -v "GL Driver\|note\]" | tail -1
.venv/bin/python "$F/mix.py"
[ -n "$SKIP_FRAMES" ] || node core/render/video.mjs "$F" --fps 30 --workers 3 --size 1080x1920 --out "$F/out/video.mp4" 2>&1 | grep done
cd "$F"
J=$(ffmpeg -hide_banner -i out/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p')
v() { echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -y -v error -i out/mix.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000" -ar 48000 out/mix_norm.wav
ffmpeg -y -v error -i out/video.mp4 -i out/mix_norm.wav -map 0:v -map 1:a -c:v libx264 -preset veryfast -crf 22 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$NAME.mp4"
ffmpeg -hide_banner -i "$NAME.mp4" -af ebur128 -f null - 2>&1 | grep -A3 Summary | grep " I:"
ffprobe -v error -show_entries format=duration,size -of compact "$NAME.mp4"
