"""Grown-up colour check for stills.  usage: python color_check.py <still.jpg> [more.jpg ...]

Our audience is adults (US, Canada, Europe). Saturated, rainbow, candy-coloured frames read as
"for kids" to viewers and can push YouTube's audience classifier the same way.
A frame passes when:
  - mean saturation <= 0.35
  - at most 15% of pixels are strongly saturated (S > 0.6): bright colour is for ONE accent, not the scene
  - at most 3 distinct strong hues (hue bins of 30 deg holding >= 2% of the frame each)
Exit code 1 if any frame fails; prints the numbers so you can see what to tone down.
"""
import sys
import cv2
import numpy as np

MAX_MEAN, MAX_STRONG, MAX_HUES = 0.35, 0.15, 3

def check(path):
    im = cv2.imread(path)
    if im is None:
        return False, f"{path}: cannot read"
    hsv = cv2.cvtColor(cv2.resize(im, (270, 480)), cv2.COLOR_BGR2HSV)
    s = hsv[..., 1] / 255.0
    strong = s > 0.6
    hues = hsv[..., 0][strong].astype(int) * 2          # OpenCV hue 0..179 -> degrees
    bins = np.bincount(hues // 30, minlength=12) / s.size
    n_hues = int((bins >= 0.02).sum())
    ok = s.mean() <= MAX_MEAN and strong.mean() <= MAX_STRONG and n_hues <= MAX_HUES
    msg = f"{path}: mean_sat={s.mean():.2f} (<= {MAX_MEAN})  strong={strong.mean():.2f} (<= {MAX_STRONG})  strong_hues={n_hues} (<= {MAX_HUES})  {'PASS' if ok else 'FAIL'}"
    return ok, msg

if __name__ == "__main__":
    results = [check(p) for p in sys.argv[1:]]
    for _, m in results:
        print(m)
    sys.exit(0 if results and all(ok for ok, _ in results) else 1)
