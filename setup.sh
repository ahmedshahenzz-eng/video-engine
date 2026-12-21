#!/bin/sh
# Video engine for "You Have To Know" and "Outsmarted History".
# One command, run from anywhere:   sh <this repo>/setup.sh
# It (1) downloads the Lemo-Opuscar renderer at a pinned, tested commit, (2) installs its packages
# (Node, headless Chrome, Python, Kokoro voices, music), (3) copies our kit, fonts and example films in.
# At the end it prints LIB=<path>. Build a film with:  cd $LIB && sh films/_kit/make.sh films/<dir> <name>
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
LIB=${LEMO_OPUSCAR_HOME:-$HOME/lemo-opuscar}
PIN=439b98af08b04400f8fd8a8dd19cd773c0c96532   # tested on 2026-12-19..21

if [ ! -f "$LIB/AGENTS.md" ]; then
  echo "↓ renderer → $LIB"
  git clone --quiet --filter=blob:none --no-checkout https://github.com/lemomo-ai/lemo-opuscar.git "$LIB"
  git -C "$LIB" checkout --quiet "$PIN"
  git -C "$LIB" config lemo.managed false     # keep the pin; setup.sh must not reset to upstream main
fi

# headless Chrome already on the machine? use it instead of downloading another
for c in /opt/pw-browsers/headless_shell_as_downloaded/chrome-headless-shell; do
  [ -x "$c" ] && export PLAYWRIGHT_CHROME="$c"
done

cd "$LIB"
LEMO_OPUSCAR_HOME="$LIB" sh plugin/skills/lemo-opuscar/scripts/setup.sh deps voice music

mkdir -p films/_kit
cp -R "$HERE/kit/." films/_kit/
cp -R "$HERE/films/." films/
echo "✓ engine ready"
[ -n "$PLAYWRIGHT_CHROME" ] && echo "PLAYWRIGHT_CHROME=$PLAYWRIGHT_CHROME"
echo "LIB=$LIB"
