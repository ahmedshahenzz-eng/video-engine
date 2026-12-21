# y008 sound: game-show tension bed in C minor, 120 bpm: muted synth stabs + driving kick/hat; drops to ticks during the timer;
# wrong-answer buzz (low, short) then a bright stinger for the real answer. New for this video: stab rhythm + "buzz".
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '_kit'))
from kit_mix import *
EV, DUR, N = load_events(HERE); MUS = np.zeros((N, 2)); FX = np.zeros((N, 2))
ticks = sorted(x['t'] for x in EV if x['type'] == 'tick'); quiet = [(ticks[i] - .2, ticks[i + 2] + 1.0) for i in range(0, len(ticks), 3)]
B = 60 / 120; prog = [[48, 51, 55], [44, 48, 51], [46, 50, 53], [43, 47, 50]]   # Cm Ab Bb G
t, k = .2, 0
while t < DUR - 1.2:
    q = any(a <= t < b for a, b in quiet); bar = (k // 8) % 4; ch = prog[bar]
    if not q:
        if k % 2 == 0: add(MUS, kick(), t, .2)
        add(MUS, hat(), t + B / 4, .025, .3)
        if k % 8 in (0, 3, 6): add(MUS, saw_bass(ch[0] - 12, .3), t, .22)
        if k % 4 == 2: add(MUS, keys([m + 12 for m in ch], .35, 1, .6), t, .1)
        if k % 8 == 4: add(MUS, snare(), t, .08)
    elif k % 8 == 0: add(MUS, sub(ch[0] - 12, 2.0, .8), t, .12)
    t += B / 2; k += 1
for x in EV:
    ty, t0 = x['type'], x['t']
    if ty == 'tick': add(FX, tick(1600), t0, .32); add(FX, tick(1200), t0 + .5, .2)
    elif ty == 'buzz': tt = t_(.35); add(FX, lp(np.sign(np.sin(2 * np.pi * 110 * tt)), 900) * np.exp(-tt / .15), t0, .1)
    elif ty == 'reveal': add(FX, stinger([60, 64, 67, 72]), t0, .24)
    elif ty == 'whoosh': add(FX, whoosh(.45, 1), t0, .1)
    elif ty == 'hit': add(FX, thump(), t0, .28)
    elif ty == 'pop': add(FX, pop(1), t0, .14)
    elif ty == 'softtick': add(FX, tick(2200), t0, .14)
finish(HERE, MUS, FX, narration(HERE, EV, N), music_level=.2)
