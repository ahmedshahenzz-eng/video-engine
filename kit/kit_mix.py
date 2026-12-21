# Shared audio plumbing for the brain-challenge Shorts: instruments, narration, ducking, master.
import os, sys, json, subprocess, numpy as np, soundfile as sf
from scipy.signal import resample_poly
LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio'))
from sfx import SR, t_, bp, lp, hp, noise, norm, whoosh, ding, pop, thump, compress, add   # noqa: F401

mt = lambda m: 440 * 2 ** ((m - 69) / 12)
def env(d, a=.005, r=.1): tt = t_(d); return np.minimum(1, tt / a) * np.exp(-tt / r)
def keys(ms, d, v=1., bright=.5):
    tt = t_(d); y = sum(np.sin(2*np.pi*mt(m)*tt + bright*np.sin(2*np.pi*mt(m)*tt)*np.exp(-tt/.3)) for m in ms) / len(ms)
    return y * np.minimum(1, tt/.01) * np.exp(-tt/.9) * v
def pluck(m, d=.6, r=.2, v=1.):
    tt = t_(d); f = mt(m); return np.sin(2*np.pi*f*tt + .8*np.sin(2*np.pi*f*2*tt)*np.exp(-tt/.05)) * env(d, .003, r) * v
def bell(m, d=1.4, v=1.):
    tt = t_(d); f = mt(m); return (np.sin(2*np.pi*f*tt)*np.exp(-tt/.5) + .35*np.sin(2*np.pi*f*2.76*tt)*np.exp(-tt/.12)) * v
def sub(m, d=1.0, r=.35): tt = t_(d); return np.sin(2*np.pi*mt(m)*tt) * np.minimum(1, tt/.01) * np.exp(-tt/r)
def saw_bass(m, d=.4): tt = t_(d); return lp(np.tanh(2.2*np.sin(2*np.pi*mt(m)*tt)), 650) * env(d, .004, .16)
def pad(ms, d, cut=1800):
    tt = t_(d); y = sum(np.sin(2*np.pi*mt(m)*tt) + .5*np.sin(2*np.pi*mt(m)*1.004*tt) for m in ms) / len(ms)
    return lp(y, cut) * np.minimum(1, tt/.5) * np.minimum(1, np.maximum(0, d-tt)/.6)
def kick(): tt = t_(.3); return np.sin(2*np.pi*np.cumsum(45+85*np.exp(-tt/.03))/SR) * np.exp(-tt/.13)
def snare(): tt = t_(.25); return bp(noise(.25), 1500, 6000)*np.exp(-tt/.06) + .4*np.sin(2*np.pi*190*tt)*np.exp(-tt/.04)
def clap(): tt = t_(.2); return bp(noise(.2), 900, 4000) * (np.exp(-tt/.04) + .5*np.exp(-np.maximum(0, tt-.012)/.03))
def hat(open_=False): d = .2 if open_ else .05; return hp(noise(d), 7500) * np.exp(-t_(d)/(.06 if open_ else .012))
def tick(f=1800): tt = t_(.08); return np.sin(2*np.pi*f*tt) * np.exp(-tt/.015)
def riser(d=1.0): tt = t_(d); f = 300 + 2500*(tt/d)**2; return bp(noise(d), 500, 6000)*(tt/d)**2*.6 + .2*np.sin(2*np.pi*np.cumsum(f)/SR)*(tt/d)
def stinger(ms, v=1.):
    y = np.zeros(int(1.2*SR))
    for i, m in enumerate(ms): s = int(i*.05*SR); x = keys([m], 1.0, 1, .8); y[s:s+len(x)] += x[:len(y)-s]
    return y * v

def load_events(here):
    ev = json.load(open(os.path.join(here, 'events.json'))); N = int(round(ev['dur'] * SR))
    return ev['ev'], ev['dur'], N
def narration(here, EV, N, gain=.6):
    VO = np.zeros((N, 2))
    for x in EV:
        if x['type'] != 'vo': continue
        v, sr = sf.read(os.path.join(here, 'voices', x['id'] + '.wav')); v = v.mean(1) if v.ndim > 1 else v
        if sr != SR: v = resample_poly(v, SR, sr)
        v = compress(v / (np.abs(v).max() + 1e-9) * .9, .3, 3.0); add(VO, lp(v, 10000) + .12*hp(v, 3000), x['t'], gain)
    return VO
def finish(here, MUS, FX, VO, music_level=.34, duck_depth=.65):
    env_ = np.convolve(np.abs(VO).mean(1), np.ones(int(.08*SR))/int(.08*SR), 'same')
    duck = 1 - duck_depth*np.clip(env_/(env_.max()*.25+1e-9), 0, 1); duck = np.convolve(duck, np.ones(int(.15*SR))/int(.15*SR), 'same')
    MUS = MUS/(np.abs(MUS).max()+1e-9)*music_level
    mix = MUS*duck[:, None] + FX + VO
    for c in range(2): mix[:, c] = compress(mix[:, c], .6, 2.0)
    f = int(.8*SR); mix[-f:] *= np.linspace(1, 0, f)[:, None]; mix = mix/np.abs(mix).max()*.9
    os.makedirs(os.path.join(here, 'out'), exist_ok=True); p = os.path.join(here, 'out', 'mix.wav'); sf.write(p, mix.astype(np.float32), SR)
    v = VO.mean(1); m = (MUS*duck[:, None]).mean(1); s = np.abs(v) > 1e-3
    print('mix ok; voice over music dB:', round(20*np.log10(np.sqrt((v[s]**2).mean())/(np.sqrt((m[s]**2).mean())+1e-9)), 1))
