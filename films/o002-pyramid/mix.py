# Can You Outsmart It? #2 sound: Egyptian-flavoured (double-harmonic) plucks over a hand-drum groove; stone foley
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '_kit'))
from kit_mix import *
EV, DUR, N = load_events(HERE); MUS = np.zeros((N, 2)); FX = np.zeros((N, 2))
B = 60 / 96; mel = [62, 63, 66, 67, 69, 70, 69, 66, 67, 66, 63, 62]
t, k = .2, 0
while t < DUR - .8:
    if k % 8 == 0: add(MUS, pad([50, 57, 62], 8 * B, 1000), t, .16); add(MUS, sub(38, 1.6, .6), t, .3)
    add(MUS, pluck(mel[k % 12], .45, .14, .7), t, .1, -.25 + (k % 3) * .25)
    if t > 5.3:
        pat = k % 4
        add(MUS, kick() if pat == 0 else (clap() if pat == 2 else tick(700)), t, .2 if pat == 0 else (.07 if pat == 2 else .1))
        add(MUS, tick(1100), t + B / 2, .05, .3)
    t += B; k += 1
for x in EV:
    ty, t0 = x['type'], x['t']
    if ty == 'pop': add(FX, pop(1), t0, .14)
    elif ty == 'horn': add(FX, pad([50, 57, 62, 63], 1.8, 900), t0, .3)
    elif ty == 'shimmer': add(FX, bell(86, 1.2), t0, .1); add(FX, bell(93, 1.0), t0 + .1, .08)
    elif ty == 'slide': add(FX, lp(noise(1.4), 400) * np.linspace(.3, 1, int(SR * 1.4)), t0, .5)
    elif ty in ('thud', 'boom'): add(FX, thump(1, 55 if ty == 'boom' else 70), t0, .6)
    elif ty == 'whoosh': add(FX, whoosh(.6, 1), t0, .12)
    elif ty == 'dig':
        for i in range(7): add(FX, tick(850), t0 + i * .4, .25)
    elif ty == 'rocks':
        for i in range(6): add(FX, thump(1, 120), t0 + i * .18, .18)
    elif ty == 'crash': add(FX, thump(1, 60), t0, .45); add(FX, hp(noise(.5), 1500) * np.exp(-np.linspace(0, 6, int(SR * .5))), t0, .22)
    elif ty == 'cash': add(FX, bell(84, 1.2), t0, .14); add(FX, bell(91, 1.0), t0 + .08, .1)
finish(HERE, MUS, FX, narration(HERE, EV, N), music_level=.24)
