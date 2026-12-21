"""Grown-up colour check for stills.  usage: python color_check.py <still.jpg> [more.jpg ...]

Our audience is adults (US, Canada, Europe). Saturated, rainbow, candy-coloured frames read as
"for kids" to viewers and can push YouTube's audience classifier the same way.
Measured as chroma (max(R,G,B) - min(R,G,B), 0..1), which follows how colourful a pixel LOOKS:
a deep navy or charcoal background scores low, a bright sky-blue or grass-green scores high.
A frame passes when:
  - mean chroma <= 0.16                      (calibrated: our old cartoon castle frame = 0.26, a grown-up dark frame ~0.07-0.11)
  - at most 12% of pixels are strongly coloured (chroma > 0.4): bright colour is for ONE accent, not the scene
  - at most 3 distinct strong hues (30-degree hue bins holding >= 2% of the frame each)
Exit code 1 if any frame fails; prints the numbers so you can see what to tone down.
"""
import sys
import cv2
import numpy as np

MAX_MEAN, MAX_STRONG, MAX_HUES = 0.16, 0.12, 3

def check(path):
    im = cv2.imread(path)
    if im is None:
        return False, f"{path}: cannot read"
    im = cv2.resize(im, (270, 480))
    f = im.astype(np.float32) / 255
    chroma = f.max(2) - f.min(2)
    strong = chroma > 0.4
    hue = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)[..., 0].astype(int) * 2      # degrees
    bins = np.bincount(hue[chroma > 0.3] // 30, minlength=12) / chroma.size
    n_hues = int((bins >= 0.02).sum())
    ok = chroma.mean() <= MAX_MEAN and strong.mean() <= MAX_STRONG and n_hues <= MAX_HUES
    msg = (f"{path}: chroma={chroma.mean():.2f} (<= {MAX_MEAN})  strong={strong.mean():.2f} (<= {MAX_STRONG})  "
           f"strong_hues={n_hues} (<= {MAX_HUES})  {'PASS' if ok else 'FAIL'}")
    return ok, msg

if __name__ == "__main__":
    results = [check(p) for p in sys.argv[1:]]
    for _, m in results:
        print(m)
    sys.exit(0 if results and all(ok for ok, _ in results) else 1)
