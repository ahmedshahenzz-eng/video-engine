# Video 5 sound: playful music-box + bouncy bass; card deals, flips, ticking clock
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '_kit'))
from kit_mix import *
EV, DUR, N = load_events(HERE); MUS = np.zeros((N, 2)); FX = np.zeros((N, 2))
B = 60 / 108; prog = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]]
mel = [72, 76, 79, 76, 74, 77, 81, 77]
quiet = [(3.8, 9.0), (12.1, 14.8), (19.2, 23.4), (25.7, 28.4)]   # memorise + countdown: clock only, no melody
t, k = .2, 0
while t < DUR - 1:
    q = any(a <= t < b for a, b in quiet); bar = (k // 4) % 4
    if k % 4 == 0: add(MUS, sub(prog[bar][0] - 12, 1.5), t, .3 if not q else .15)
    if not q:
        add(MUS, bell(mel[k % 8], .8, .6), t, .1, -.3 + (k % 4) * .2)
        if k % 2 == 0: add(MUS, kick(), t, .18)
        add(MUS, hat(), t + B / 2, .03, .3)
    t += B; k += 1
for x in EV:
    ty, t0 = x['type'], x['t']
    if ty == 'deal':
        for i in range(x['n']): add(FX, bp(noise(.06), 1500, 6000) * np.exp(-t_(.06) / .015), t0 + i * .06, .12, -.4 + .1 * i)
    elif ty == 'flipall':
        for i in range(9): add(FX, bp(noise(.08), 800, 4000) * np.exp(-t_(.08) / .02), t0 + i * .03, .1)
    elif ty == 'clock': add(FX, tick(1300), t0, .22); add(FX, tick(1000), t0 + .5, .16)
    elif ty == 'tick': add(FX, tick(), t0, .3)
    elif ty == 'reveal': add(FX, stinger([72, 76, 79, 84]), t0, .22)
    elif ty == 'pop': add(FX, pop(1), t0, .16)
    elif ty == 'whoosh': add(FX, whoosh(.5, 1), t0, .1)
    elif ty == 'swipe': add(FX, whoosh(.3, 1), t0, .12)
finish(HERE, MUS, FX, narration(HERE, EV, N))
=====END=====
