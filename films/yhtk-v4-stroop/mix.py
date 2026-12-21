# Video 4 sound: synthwave pulse that locks to the items; the final round speeds up
import os, sys; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '_kit'))
from kit_mix import *
EV, DUR, N = load_events(HERE); MUS = np.zeros((N, 2)); FX = np.zeros((N, 2))
items = [x for x in EV if x['type'] == 'item']
chords = [[45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59], [40, 47, 52, 55]]
for n, x in enumerate(items):
    t0, fin = x['t'], x['fin']
    add(MUS, kick(), t0, .32); add(MUS, hat(), t0 + (.35 if fin else .375), .05, .3)
    add(MUS, saw_bass(chords[(n // 4) % 4][0] - (0 if not fin else -2), .3), t0, .35)
    if n % 4 == 0: add(MUS, pad([m + (2 if fin else 0) for m in chords[(n // 4) % 4]], 3.0, 2600), t0, .22)
    add(FX, tick(2200 if fin else 1700), t0, .12)
    if fin and n % 2: add(MUS, snare(), t0, .1)
# intro + explanation beds
add(MUS, pad([57, 60, 64, 69], 5.4, 2000), .2, .3)
for k in range(8): add(MUS, pluck([69, 72, 76, 79][k % 4], .5, .15, .6), .4 + k * .5, .12)
add(MUS, pad([53, 57, 60, 64], 15.5, 1500), 31.2, .3)
for k in range(28): add(MUS, pluck([65, 69, 72, 76, 72, 69][k % 6], .5, .2, .45), 31.4 + k * .55, .1, -.3 + (k % 6) * .12)
add(MUS, pad([57, 61, 64, 69], 5.5, 2200), 47.0, .3)
for x in EV:
    ty, t0 = x['type'], x['t']
    if ty == 'pop': add(FX, pop(1), t0, .16)
    elif ty == 'whoosh': add(FX, whoosh(.5, 1), t0, .1)
    elif ty == 'stop': add(FX, thump(1, 70), t0, .4); add(FX, stinger([60, 63, 67]), t0, .12)
    elif ty == 'reveal': add(FX, stinger([69, 73, 76, 81]), t0, .18)
    elif ty == 'riser': add(FX, riser(2.0), t0, .08)
finish(HERE, MUS, FX, narration(HERE, EV, N))
