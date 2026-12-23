"""Lake, Steps, Sky · 湖畔拾级 — original 36 s miniature for the CUHK-Shenzhen flyover.

Run python3 score.py [score.wav] with Python 3.9+, NumPy and SciPy.
No soundfonts, samples or external audio files. Pitches are MIDI numbers.
120 BPM, 18 bars. Short sounds follow the game cuts in src/film.js.
"""

import sys
from pathlib import Path

import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 48000
DURATION = 36
N = DURATION * SR
rng = np.random.default_rng(302617)
stems = {s: np.zeros((N, 2)) for s in ('felt', 'harp', 'bass', 'strings', 'drums', 'air', 'rider')}
TAU = 2 * np.pi


def timeline(length):
    return np.arange(round(length * SR)) / SR


def pitch(midi):
    return 440 * 2 ** ((midi - 69) / 12)


def filtered(x, hz, kind='lowpass', order=2):
    sos = signal.butter(order, hz, btype=kind, fs=SR, output='sos')
    return signal.sosfilt(sos, x, axis=0)


def dust(t, lo, hi):
    x = filtered(rng.standard_normal(t.size), [lo, hi], 'bandpass')
    return x / (x.std() + 1e-12)


def play(group, start, sound, gain, pan=0):
    start = round(start * SR)
    x = sound[max(0, -start):min(len(sound), N-start)]
    if start >= N or not len(x):
        return
    start = max(0, start)
    angle = (pan + 1) * np.pi / 4
    stems[group][start:start + len(x)] += x[:, None] * (gain * np.array([np.cos(angle), np.sin(angle)]))


def key(start, note, gain, hold, pan=None, pluck=False):
    """Soft hammer or fingertip excitation with an inharmonic, beating string pair."""
    f = pitch(note + rng.normal(0, .009))
    t = timeline(hold + (.46 if pluck else .78))
    phase = TAU * f * t
    angle = rng.uniform(.134, .19) if pluck else rng.uniform(.105, .135)
    decay = (.61 if pluck else 1.42) * (330 / f) ** .39
    lean = (.46 if pluck else .35) + min(.3, gain * .15)
    instability = .00009 * (f / 220)**.95
    result = np.zeros_like(t)
    detune = rng.uniform(.00058, .00145)
    for h in range(1, min(19, int(11200/f))):
        # The point of excitation determines which partials are suppressed.
        ratio = h * np.sqrt(1 + instability * h*h)
        a = np.sin(np.pi * h * angle) / (np.sin(np.pi * angle) * h**1.42)
        a *= np.exp(-(h-1) * .077 - (h*f/(2730 + 1700*lean))**1.6)
        w = phase * ratio
        partial = np.sin(w) * .76 + .24 * np.sin(w * (1 + detune))
        result += a * partial * np.exp(-t * (1 + .28 * (h-1)) / decay)
    result *= (1-np.exp(-t/(.0016 if pluck else .0035)))
    result *= np.exp(-np.maximum(0, t-hold)/(.063 if pluck else .134))
    result *= .75 + .25*np.exp(-t/.072)
    # A short, filtered key sound keeps repeated notes distinct at low volume.
    hammer = dust(t[:int(.092 * SR)], 380, 2800 if pluck else 1600)
    result[:len(hammer)] += .065 * hammer * np.exp(-t[:len(hammer)]/.014)
    result[-300:] *= np.linspace(1, 0, 300)
    if pan is None:
        pan = np.clip((note - 62) * .012 + rng.normal(0, .04), -.32, .32)
    play('harp' if pluck else 'felt', start, result, gain, pan)


def bow(start, note, gain, length, pan, cello=False):
    """Two slightly independent vibrati, slow bow changes, and a soft release."""
    t = timeline(length + .63)
    f = pitch(note)
    for side in (-1, 1):
        wobble = rng.uniform(4.4, 5.42)
        phase = (TAU * f * (1 + .0015 * side + rng.normal(0, .0006)) * t
                 + (.0016*f/wobble)*np.sin(TAU*wobble*t+rng.random()*TAU)
                 + .0018*f*np.sin(4.7*t+rng.random()*TAU))
        signal_out = np.zeros_like(t)
        for h in range(1, min(12, int(6700/f))):
            color = .5 + .58*np.exp(-((h*f-460)/290)**2) + .42*np.exp(-((h*f-1260)/460)**2)
            a = color * np.exp(-h*f/4100) / h**(1.35 if cello else 1.18)
            signal_out += a * np.sin(phase*h + TAU*rng.random())
        swell = np.interp(t, [0,.06,.36,length*.72,length,length+.6], [0,.13,.82,1,.73,0])
        swell *= .94 + .06 * np.sin(t*5 + TAU*rng.random())
        signal_out += .023 * dust(t, 540, 3500)
        play('bass' if cello else 'strings', start, swell*signal_out, gain*.70,
             pan + side*(.12 if cello else .31))


def pulse(start, gain):
    t = timeline(.55)
    phase = TAU * (58*t + 76*.032*(1-np.exp(-t/.032)))
    drum = np.sin(phase) + .19*np.sin(2.01*phase)
    drum += .14*dust(t, 95, 780)*np.exp(-t/.016)
    drum *= np.exp(-t/.115)*(1-np.exp(-t/.002))*np.clip((.55-t)/.07,0,1)
    play('drums', start, drum, gain)


def brush(start, gain, rim=False):
    t = timeline(.28)
    if rim:
        tone = dust(t, 610, 2450)*.58 + .33*np.sin(210*TAU*t) + .22*np.sin(409*TAU*t)
        tone *= np.exp(-t/.048)*(1-np.exp(-t/.002))
    else:
        tone = dust(t, 4400, 8600)*np.exp(-t/.032)*(1-np.exp(-t/.007))
    play('drums', start, tone, gain, rng.uniform(-.35, .32))


def breeze(end, gain):
    t = timeline(2.7)
    for side in (-1, 1):
        x = .7*dust(t, 170, 1100) + .18*dust(t, 2100, 6200)
        env = np.exp(-((t-1.5)/np.where(t < 1.5, .59, .33))**2)
        play('air', end-1.55, x * env, gain, side*.84)


# Bass, inner voice arpeggio (ascending), strings (low/middle/high).
harmony = [
    (38, [50,57,62,64,66], [50,57,66]),  # D add9
    (31, [47,50,57,62,66], [47,57,62]),  # G maj9
    (30, [45,50,57,61,64], [45,57,62]),  # D/F#
    (40, [47,55,59,62,66], [47,55,62]),  # Em9
    (33, [45,52,57,61,64], [45,52,61]),  # A
    (35, [47,54,57,61,62], [47,54,62]),  # Bm9
    (31, [43,50,57,59,62], [47,55,62]),  # G add9
    (30, [45,50,54,57,64], [45,54,62]),  # D/F#
    (40, [47,52,55,59,66], [47,55,62]),  # Em9
    (38, [50,54,57,59,62], [50,57,66]),  # Bm7/D
    (33, [45,52,57,61,64], [45,52,61]),  # A
    (31, [43,50,57,59,66], [47,55,62]),  # G maj9
    (30, [45,50,54,57,64], [45,54,62]),  # D/F#
    (40, [47,52,55,59,62], [47,55,64]),  # Em7
    (31, [43,50,57,59,62], [47,55,66]),  # G maj9
    (33, [45,52,55,57,64], [45,55,64]),  # A7
    (38, [50,54,57,59,64], [50,57,66]),  # D6/9
    (38, [50,54,57,62,66], [50,57,66]),
]
# Onset in eighths, pitch, velocity, held eighths. A rising fourth
# opens the score, then returns above the lake and on the ridge.
melody = [
    [(0,69,.90,1.5),(1.5,74,.96,1.3),(3,76,.72,.8),(4,78,.94,3.9)],
    [(1,76,.74,.86),(2,74,.78,1.76),(4,71,.75,1.2),(5.5,69,.69,2.1)],
    [(0,66,.8,1),(1,69,.74,1.3),(2.5,76,.86,2.8),(6,74,.65,1.6)],
    [(0,71,.82,3.6),(4,69,.67,1),(5.5,66,.68,1.6)],
    [(0,64,.77,1.3),(1.5,69,.85,1.7),(3.5,74,.72,1.3),(5,73,.70,1.7)],
    [(0,71,.9,1),(1,73,.74,.7),(2,74,.91,2),(4,78,.84,3.8)],
    [(0,81,.94,2.7),(3,78,.77,1),(4,76,.76,1.3),(5.5,74,.67,2.1)],
    [(0,69,.78,1),(1.5,71,.69,1),(3,74,.84,2.1),(6,69,.62,1.2)],
    [(0,66,.75,3),(3,67,.59,1),(4,71,.79,3.5)],
    [(0,69,.72,2.8),(3,66,.58,1.4),(5,62,.61,2)],
    [(0,64,.72,1.3),(1.5,69,.84,2.8),(4.5,74,.69,1.2),(6,73,.74,1.5)],
    [(0,71,.84,1),(1.5,74,.86,1.2),(3,76,.74,.8),(4,78,.98,3.8)],
    [(0,81,.94,2.3),(2.5,78,.81,1.3),(4,76,.77,2.4),(7,74,.64,.6)],
    [(0,71,.82,1),(1,74,.86,1.2),(2.5,76,.89,1.3),(4,78,.88,1.5),(6,76,.81,1)],
    [(0,74,.91,1.4),(1.5,81,.93,1.3),(3,83,.92,1),(4,81,.93,3.6)],
    [(0,78,.89,1.8),(2,76,.86,1.3),(3.5,74,.85,2),(6,73,.71,1.45)],
    [(0,74,.95,4.6),(4.5,69,.66,1.1),(6,66,.59,1.6)],
    [(0,62,.74,3.7),(.23,69,.51,3.3),(.5,74,.55,3.1)],
]
energy = [.58,.61,.71,.76,.82,.88,.93,.74,.48,.51,.63,.83,.92,.97,1,.87,.68,.37]


def arrange():
    for i, ((bass, inner, violas), line, power) in enumerate(zip(harmony, melody, energy)):
        start = i * 2 + .055
        for beat, note, velocity, duration in line:
            time = start + beat*.25 + rng.normal(0, .008)
            key(time, note, velocity, duration*.25, .065 + .008*(note-69))
            if i in (5, 6, 11, 12, 14, 15, 16) and beat in (0,4):
                key(time+.017, note-12, velocity*.37, .8, -.23)
        if i < 17:
            key(start-.026, bass+12, .59*power, 1.85, -.19)
            key(start-.009, inner[2], .37*power, 1.39, -.11)
            if i in (0, 8, 16):
                key(start+.03, inner[4], .32, 1.21, .37)
            bow(start-.03, bass, power, 2.42 if i==16 else 1.94, 0, cello=True)
            for k, n in enumerate(violas):
                bow(start+(.029*k)-.047, n, power*(1.12 if i>=11 else 1),
                    2.6 if i==16 else 1.89, (-.31,-.02,.33)[k])
        pattern = [0,2,1,3,2,4,3,2] if i%2==0 else [0,1,3,2,4,3,1,2]
        for j, ix in enumerate(pattern):
            if i in (0,1,8,9,16) and j not in (1,3,5): continue
            if i == 17: break
            v = [.46,.35,.38,.44,.29,.37,.39,.32][j] * power
            key(start+j*.25+rng.normal(0,.011), inner[ix], v, .40, .39 if j%2 else -.44, True)
        if i in (5,6,7,11,12,13,14,15):
            for j in [1.5,4.5,6.5]:
                key(start+j*.25, inner[int(j)%3]+12, .21*power, .18, -.53, True)
        if i in (2,3,4,5,6,7,10,11,12,13,14,15):
            pulse(start, .84*power)
            pulse(start + (1.25 if i%2 else .77), .50*power)
            brush(start+1.012, .54*power, True)
            for j in range(1,8):
                if i in (2,3,10) and j%2==0: continue
                brush(start+j*.25+rng.normal(0,.007), power*(.12 if j%2 else .055))
        if i in (0,8,16): pulse(start, .59)
    for end, level in [(4,.021),(10,.026),(16,.04),(22,.034),(28,.043),(32,.027)]:
        breeze(end, level)


def delivery():
    # Game sounds are synthesised here too. Keep the attack of each bell
    # short, with two detuned partials to give the tail a slight shimmer.
    def ping(start, midi, gain, pan):
        t = timeline(.68)
        f = pitch(midi)
        env = (1 - np.exp(-t/.0024)) * np.exp(-t/.166)
        x = np.sin(TAU*f*t) + .27*np.sin(TAU*2.003*f*t) + .14*np.sin(TAU*2.013*f*t)
        play('rider', start, x*env*np.clip((.68-t)/.045,0,1), gain, pan)

    # First notification, order ready, then delivery at the arch.
    for start, notes in [(.108,(78,81)), (13.751,(78,83)), (29.011,(79,83,86))]:
        for i,n in enumerate(notes):
            ping(start+i*.108, n, .147, -.18+.16*i)

    # The back tyre freewheels as the scooter pulls into either bay.
    for a,b,coast in [(5.492,7.436,True),(16.956,18.523,False),
                      (23.979,25.52,False),(26.975,29.071,True)]:
        t = timeline(b-a)
        u = t/(b-a)
        speed = np.maximum(.014, 1-np.clip((u-.354)/.646,0,1)**1.23) if coast else 1+.043*np.sin(3.41*t)
        phase = TAU*np.cumsum(117+speed*198)/SR
        motor = np.sin(phase)+.34*np.sin(2*phase)+.21*np.sin(3.021*phase)
        hiss = dust(t,160,1170)*.633 + dust(t,1700,5500)*.12
        env = np.sqrt(speed) * np.minimum(1,np.minimum(u,1-u)*8)
        play('rider',a,(.065*motor+.072*hiss)*env,.88,-.12)

    # Alternating shoe impacts on the stone flight. The brief hiss after
    # each heel strike becomes softer on the floor inside the dining hall.
    for i,start in enumerate([8.383,8.635,8.901,9.147,9.394,9.64,9.887,10.144,10.399,
                              10.649,10.887,11.167,11.452,11.735,12.026,12.302,12.587]):
        t = timeline(.209)
        x = (dust(t,114,306)*.6 + dust(t,860,3240)*.181) * np.exp(-t/.028)
        x += .144*dust(t,1020,4350)*np.exp(-((t-.077)/.014)**2)
        x *= 1-np.exp(-t/.0017)
        play('rider',start,x,.173 if start<11 else .09, (-1)**i*.21)


def room(dry):
    """Filtered early reflections and decaying late field with independent tails."""
    t = timeline(2.7)
    out = np.zeros_like(dry)
    for c in range(2):
        ir = np.zeros_like(t)
        for delay in (.017,.023,.033,.045,.067,.081,.096):
            ir[round((delay+rng.uniform(-.002,.002))*SR)] = rng.choice([-1,1]) * .14
        for lo, hi, rt, gain in [(95,500,2.5,.51),(500,2800,2.0,.43),(2800,7300,1.2,.29)]:
            tail = dust(t, lo, hi) * np.exp(-6.908*t/rt) * np.clip((t-.029)/.054,0,1)
            ir += gain * tail/np.linalg.norm(tail)
        x = .62*dry[:,c]+.38*dry[:,1-c]
        out[:,c] = signal.fftconvolve(x, ir)[:N]
    return out


def mix():
    levels = dict(felt=1, harp=.78, bass=.77, strings=.265, drums=.69, air=1, rider=1)
    sends = dict(felt=.31, harp=.31, bass=.085, strings=.29, drums=.13, air=.15, rider=.09)
    dry = sum(levels[k] * x for k,x in stems.items())
    wet = room(sum(levels[k] * sends[k] * x for k,x in stems.items()))
    x = filtered(dry+.365*wet, 35, 'highpass')
    # Thin out competing low mids, smooth the attacks, preserve stereo balance.
    x -= .15 * filtered(x,[230,430],'bandpass',1)
    rms = np.sqrt(np.maximum(0, filtered(np.mean(x*x, axis=1), 2.5,'lowpass',1)))
    x *= np.minimum(1., (.37/(rms+.001))**.26)[:,None]
    x = np.tanh(.217*x)
    t = timeline(DURATION)
    fade = np.clip(t/.018,0,1)*np.clip((DURATION-t)/1.53,0,1)
    x *= np.sin(np.pi*fade/2)[:,None]**2
    peak = abs(signal.resample_poly(x,4,1,axis=0)).max()
    x *= 10**(-1.5/20) / peak
    pcm = np.rint(32767*x + rng.random(x.shape) - rng.random(x.shape))
    pcm[[0,-1]] = 0
    assert np.isfinite(pcm).all() and np.max(np.abs(pcm)) < 32767
    return pcm.astype(np.int16)


if __name__ == '__main__':
    arrange()
    delivery()
    result = mix()
    path = Path(sys.argv[1] if len(sys.argv)>1 else 'score.wav')
    wavfile.write(path, SR, result)
    print(path, result.shape, SR, 'Hz, no samples clipped.')
