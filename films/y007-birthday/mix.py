# y007 sound: cool "data desk" bed in F# minor, 104 bpm: pizzicato plucks over a slow pad, soft kick on 1 and 3.
# Countdown = ticks only; after the reveal the pad opens up (A major colour).
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '_kit'))
from kit_mix import *
EV, DUR, N = load_events(HERE); MUS = np.zeros((N, 2)); FX = np.zeros((N, 2))
rev = [x['t'] for x in EV if x['type'] == 'reveal'][0]
cd = sorted(x['t'] for x in EV if x['type'] == 'tick'); quiet = (cd[0] - .2, cd[-1] + 1.0)
B = 60 / 104; prog = [[54, 57, 61], [50, 54, 57], [52, 56, 59], [49, 52, 56]]   # F#m D E C#m
lift = [[57, 61, 64], [50, 54, 57], [52, 56, 59], [54, 57, 61]]                 # A D E F#m
t, k = .3, 0
while t < DUR - 1.2:
    bar = (k // 8) % 4; q = quiet[0] <= t < quiet[1]; ch = (lift if t >= rev else prog)[bar]
    if k % 8 == 0: add(MUS, pad([m - 12 for m in ch], B * 8, 1400), t, .22 if not q else .08)
    if not q:
        add(MUS, pluck(ch[[0, 2, 1, 2, 0, 1, 2, 1][k % 8]] + 12, .5, .14), t, .14, -.4 + .8 * ((k * 3) % 8) / 7)
        if k % 4 == 0: add(MUS, kick(), t, .16)
    t += B / 2; k += 1
for x in EV:
    ty, t0 = x['type'], x['t']
    if ty == 'tick': add(FX, tick(1500), t0, .3); add(FX, tick(1100), t0 + .5, .18)
    elif ty == 'web':
        for i in range(10): add(FX, tick(2400 + 140 * i), t0 + i * .2, .05, -.5 + .1 * i)
    elif ty == 'sweep': add(FX, whoosh(.6, 1), t0, .1)
    elif ty == 'reveal': add(FX, stinger([57, 61, 64, 69]), t0, .22)
    elif ty == 'pop': add(FX, pop(1), t0, .14)
    elif ty == 'softtick': add(FX, tick(2200), t0, .14)
finish(HERE, MUS, FX, narration(HERE, EV, N), music_level=.22)
