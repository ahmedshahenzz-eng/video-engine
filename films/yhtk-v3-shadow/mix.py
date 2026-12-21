# Video 3 sound: curious marimba-like plucks + soft beat; foley on the page's events
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '_kit'))
from kit_mix import *
EV, DUR, N = load_events(HERE); MUS = np.zeros((N, 2)); FX = np.zeros((N, 2))
B = 60 / 96; prog = [[50, 53, 57, 60], [46, 50, 53, 57], [48, 52, 55, 59], [45, 48, 52, 55]]
mel = [74, 72, 69, 72, 74, 77, 76, 72]
t, k = .2, 0
while t < DUR - 1:
    quiet = 7.9 <= t < 10.6 or 18.0 <= t < 21.0
    bar = (k // 4) % 4
    if not quiet:
        if k % 4 == 0: add(MUS, pad(prog[bar], 4 * B, 1400), t, .25); add(MUS, sub(prog[bar][0] - 12, 1.2), t, .3)
        add(MUS, pluck(mel[k % 8] - (0 if k % 16 < 8 else 5), .5, .14, .7), t + B / 2, .12, -.3 + (k % 4) * .2)
        if t > 4.0: add(MUS, kick() if k % 2 == 0 else clap(), t, .22 if k % 2 == 0 else .08)
        add(MUS, hat(), t + B / 2, .03, .3)
    t += B; k += 1
add(MUS, pad([62, 66, 69, 74], 3.0, 2500), 18.0, .3)           # held "same gray" chord
for x in EV:
    ty, t0 = x['type'], x['t']
    if ty == 'pop': add(FX, pop(1), t0, .16)
    elif ty == 'tick': add(FX, tick(), t0, .3)
    elif ty == 'stamp': add(FX, thump(1, 80), t0, .4); add(FX, stinger([74, 78, 81]), t0, .18)
    elif ty == 'slide': add(FX, riser(1.4), t0, .12)
    elif ty == 'whoosh': add(FX, whoosh(.6, 1), t0, .1)
    elif ty == 'reveal': add(FX, stinger([69, 73, 76, 81]), t0, .2)
finish(HERE, MUS, FX, narration(HERE, EV, N))
