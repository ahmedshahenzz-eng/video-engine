# video-engine

Private build kit for Ahmed Shahin's two YouTube channels:

- **You Have To Know** (@youhavetoknowfacts): vertical brain-test Shorts
- **Outsmarted History** (@canyououtsmartit): escalation-cutaway history episodes

The playbooks in Google Drive are the source of truth for *what* to make. This repo holds *how* to make it.

## Set up a fresh machine

```sh
git clone https://github.com/ahmedshahenzz-eng/video-engine.git ~/video-engine
sh ~/video-engine/setup.sh          # prints LIB=<path> at the end
```

## Build a film

```sh
cd $LIB
mkdir films/<new-dir>               # index.html, main.js, lines.json, mix.py (see examples)
.venv/bin/python core/tts/tts.py films/<new-dir>/lines.json films/<new-dir>/voices
node core/render/still.mjs films/<new-dir> 2 10 20 30 --size 1080x1920 --out films/<new-dir>/stills
sh films/_kit/make.sh films/<new-dir> <output-name>
```

Quality gates: −14 LUFS, voice ≥ 8 dB over music, 35–58 s (Shorts), contact-sheet check, `python films/_kit/color_check.py <stills>` passes (grown-up colours, no kid look), answer verified in code.

## Layout

| Path | What |
|---|---|
| `setup.sh` | renderer at a pinned commit + packages + our kit |
| `kit/` | shared plumbing: `kit.js` (canvas helpers, captions), `kit_mix.py` (synth sounds + mixer), `make.sh`, OFL fonts |
| `films/yhtk-*` | finished You Have To Know Shorts to study. Never copy a concept. |
| `films/o00*` | finished Outsmarted episodes to study |

## After every new video

Commit its folder under `films/` (sources only, no mp4, voices or stills) so the next run can learn from it.
Improvements to `kit/` go here too.
