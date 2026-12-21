# Can You Outsmart It? #3 sound: sea-shanty feel in D dorian, 6/8 at 112 bpm (dotted pulse), new melody; storm and machine foley
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '_kit'))
from kit_mix import *
EV, DUR, N = load_events(HERE); MUS = np.zeros((N, 2)); FX = np.zeros((N, 2))
E = 60 / 112 / 2          # eighth note in 6/8
mel = [62, 65, 67, 69, 67, 65, 64, 62, 60, 62, 64, 65, 67, 69, 71, 72, 69, 67]
ch = [[50, 57, 62], [48, 55, 60], [53, 57, 60], [50, 57, 62]]
t, k = .2, 0
while t < DUR - .8:
    bar = (k // 6) % 4
    if k % 6 == 0: add(MUS, pad(ch[bar], 6 * E, 900), t, .14); add(MUS, sub(ch[bar][0] - 12, 1.0, .5), t, .3)
    if k % 3 == 0: add(MUS, pluck(mel[(k // 3) % len(mel)], .6, .18, .65), t, .1, -.2 + ((k // 3) % 3) * .2)
    if t > 6.2 and not (24.8 < t < 30.5):
        if k % 6 == 0: add(MUS, kick(), t, .18)
        if k % 6 == 3: add(MUS, clap(), t, .06)
        add(MUS, hat(), t, .025, .2)
    t += E; k += 1
for x in EV:
    ty, t0 = x['type'], x['t']
    if ty == 'pop': add(FX, pop(1), t0, .13)
    elif ty == 'waves': add(FX, lp(noise(2.5), 700) * np.sin(np.linspace(0, np.pi, int(SR * 2.5))), t0, .25)
    elif ty == 'dig':
        for i in range(5): add(FX, thump(1, 90), t0 + i * .3, .2)
    elif ty == 'score': add(FX, bell(81, .8), t0, .14); add(FX, bell(88, .8), t0 + .1, .12)
    elif ty == 'lose': add(FX, bell(62, 1.2), t0, .14); add(FX, bell(58, 1.4), t0 + .25, .12)
    elif ty == 'rain': add(FX, hp(noise(5.5), 2500) * np.minimum(1, np.linspace(0, 6, int(SR * 5.5))) * np.linspace(1, .3, int(SR * 5.5)), t0, .08)
    elif ty == 'creak':
        for i in range(4): add(FX, tick(600 + i * 40), t0 + i * .5, .15)
    elif ty == 'chug':
        for i in range(10): add(FX, thump(1, 70), t0 + i * .45, .18); add(FX, hp(noise(.2), 3000), t0 + i * .45 + .2, .05)
    elif ty == 'thunder': add(FX, lp(noise(2.5), 200) * np.exp(-np.linspace(0, 3, int(SR * 2.5))), t0, .6)
    elif ty == 'crash': add(FX, thump(1, 55), t0, .5); add(FX, lp(noise(1.5), 900) * np.exp(-np.linspace(0, 4, int(SR * 1.5))), t0, .3)
    elif ty == 'rumble': add(FX, lp(noise(2.0), 250) * np.sin(np.linspace(0, np.pi, int(SR * 2.0))), t0, .45)
    elif ty == 'whoosh': add(FX, whoosh(.6, 1), t0, .12)
    elif ty == 'beep':
        for i in range(3): add(FX, bell(96, .15), t0 + i * .18, .08)
    elif ty == 'gurgle':
        for i in range(12): add(FX, bell(70 + (i * 5) % 12, .2), t0 + i * .15, .04)
finish(HERE, MUS, FX, narration(HERE, EV, N), music_level=.24)
