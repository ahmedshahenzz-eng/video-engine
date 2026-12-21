# y006 sound: low-key "puzzle show" bed in D minor, 92 bpm: soft felt-piano arpeggio + warm sub pulse, brushed hats.
# Countdown = clock ticks only; reveal = a rising major lift. Chalk sounds are filtered noise.
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '_kit'))
from kit_mix import *
import json
EV, DUR, N = load_events(HERE); MUS = np.zeros((N, 2)); FX = np.zeros((N, 2))
META = {x['type']: x['t'] for x in EV if x['type'] in ('reveal',)}
cd = sorted(x['t'] for x in EV if x['type'] == 'tick'); quiet = (cd[0] - .2, cd[-1] + 1.0)
B = 60 / 92; prog = [[50, 53, 57], [46, 50, 53], [48, 52, 55], [45, 49, 52]]   # Dm Bb C A
t, k = .3, 0
while t < DUR - 1.2:
    bar = (k // 8) % 4; q = quiet[0] <= t < quiet[1]; lift = t >= META['reveal']
    ch = prog[bar] if not lift else [[50, 54, 57], [47, 50, 54], [43, 47, 50], [45, 49, 52]][bar]   # D major side after the reveal
    if k % 8 == 0: add(MUS, sub(ch[0] - 12, B * 8, .9), t, .32 if not q else .12)
    if not q:
        n = ch[[0, 1, 2, 1][k % 4]] + 12
        add(MUS, keys([n], .9, 1, .25), t, .12, -.25 + .5 * ((k % 4) / 3))
        if k % 2 == 1: add(MUS, hat(), t, .025, .35)
    t += B / 2; k += 1
for x in EV:
    ty, t0 = x['type'], x['t']
    if ty == 'tick': add(FX, tick(1400), t0, .3); add(FX, tick(1000), t0 + .5, .18)
    elif ty == 'chalk':
        for i in range(6): add(FX, bp(noise(.12), 2500, 7000) * np.exp(-t_(.12) / .05), t0 + i * .15, .06, -.2 + .08 * i)
    elif ty == 'scratch': add(FX, bp(noise(.35), 2000, 6000) * np.exp(-t_(.35) / .15), t0, .12)
    elif ty == 'thud': add(FX, thump(), t0, .3)
    elif ty == 'reveal': add(FX, stinger([62, 66, 69, 74]), t0, .22)
    elif ty == 'pop': add(FX, pop(1), t0, .14)
    elif ty == 'softtick': add(FX, tick(2200), t0, .14)
finish(HERE, MUS, FX, narration(HERE, EV, N), music_level=.22)
