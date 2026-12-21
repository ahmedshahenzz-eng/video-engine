# Can You Outsmart It? #1 sound: medieval-ish drums + plucked lute line; siege foley
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '_kit'))
from kit_mix import *
EV, DUR, N = load_events(HERE); MUS = np.zeros((N, 2)); FX = np.zeros((N, 2))
B = 60 / 100; prog = [[50, 57, 62], [48, 55, 60], [46, 53, 58], [45, 52, 57]]
mel = [62, 64, 65, 69, 67, 65, 64, 62]
t, k = .2, 0
while t < DUR - .8:
    bar = (k // 4) % 4
    if k % 4 == 0: add(MUS, pad(prog[bar], 4 * B, 1200), t, .18); add(MUS, sub(prog[bar][0] - 12, 1.2), t, .3)
    add(MUS, pluck(mel[k % 8] - (0 if (k // 8) % 2 == 0 else 2), .5, .16, .7), t, .1, -.2 + (k % 3) * .2)
    if t > 4.4: add(MUS, kick() if k % 4 in (0, 3) else (snare() if k % 4 == 2 else hat()), t, .2 if k % 4 in (0, 3) else .07)
    t += B; k += 1
for x in EV:
    ty, t0 = x['type'], x['t']
    if ty == 'pop': add(FX, pop(1), t0, .14)
    elif ty == 'horn': add(FX, pad([50, 57, 62], 1.6, 900), t0, .35); add(FX, saw_bass(38, ), t0, .2)
    elif ty in ('rumble', 'roll'): add(FX, lp(noise(1.6), 300) * np.linspace(1, 0, int(SR * 1.6)), t0, .5)
    elif ty == 'splash': add(FX, whoosh(.8, 1), t0, .2)
    elif ty == 'chain':
        for i in range(10): add(FX, tick(2400 + (i % 2) * 300), t0 + i * .09, .12)
    elif ty in ('thud', 'bang'): add(FX, thump(1, 70), t0, .5)
    elif ty == 'crash': add(FX, thump(1, 60), t0, .5); add(FX, hp(noise(.5), 1500) * np.exp(-np.linspace(0, 6, int(SR * .5))), t0, .25)
    elif ty in ('clang', 'clash'): add(FX, bell(79, 1.0), t0, .2); add(FX, bell(86, .8), t0 + .03, .14); add(FX, thump(1, 90), t0, .3)
    elif ty == 'rocks':
        for i in range(9): add(FX, thump(1, 110), t0 + i * .22 + .5, .2)
    elif ty == 'dig':
        for i in range(8): add(FX, tick(900), t0 + i * .4, .25)
    elif ty == 'drip':
        for i in range(4): add(FX, bell(96, .4), t0 + i * .4, .08)
finish(HERE, MUS, FX, narration(HERE, EV, N), music_level=.24)
