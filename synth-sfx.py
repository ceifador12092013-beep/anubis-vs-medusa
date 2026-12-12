"""Synthesize all SFX for Anubis vs Medusa from scratch (numpy/scipy).
No third-party samples: 100% original, free to use (CC0).
Output: sfx/*.wav, 44.1 kHz, stereo, 16-bit.
"""
import numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
import os

SR = 44100
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sfx")
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)


def stereo(x):
    x = np.clip(x, -1, 1)
    y = np.stack([x, x], axis=1)
    return (y * 32767).astype(np.int16)


def save(name, x):
    wavfile.write(os.path.join(OUT, name), SR, stereo(x))
    print(name, f"{len(x) / SR:.2f}s")


def lowpass(x, cutoff):
    sos = butter(4, cutoff, btype="lowpass", fs=SR, output="sos")
    return sosfilt(sos, x)


def highpass(x, cutoff):
    sos = butter(4, cutoff, btype="highpass", fs=SR, output="sos")
    return sosfilt(sos, x)


def bandpass(x, lo, hi):
    sos = butter(4, [lo, hi], btype="bandpass", fs=SR, output="sos")
    return sosfilt(sos, x)


def env(n, attack, decay, shape=2.0):
    t = np.arange(n) / SR
    a = np.minimum(1.0, t / max(attack, 1e-4))
    d = np.exp(-((t - attack) / max(decay, 1e-4)) ** shape) if decay > 0 else np.ones(n)
    d[t < attack] = 1.0
    return a * d


def noise(n):
    return rng.standard_normal(n)


# --- gaze: petrifying stare (0.6 s): rising shimmer + crackle ---
n = int(0.6 * SR)
t = np.arange(n) / SR
f = 900 * np.exp(t * 1.6) + 300
shimmer = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.05, 0.3)
x = shimmer * 0.5 + highpass(noise(n), 4000) * env(n, 0.02, 0.1) * 0.4
save("gaze.wav", x * 0.9)

# --- thunder: deep rumble (3.0 s): brown noise, lowpassed, slow swell ---
n = int(3.0 * SR)
brown = np.cumsum(noise(n))
brown /= np.max(np.abs(brown))
x = lowpass(brown, 110) * env(n, 0.25, 1.4)
x += lowpass(noise(n), 60) * 0.4 * env(n, 0.4, 1.8)
save("thunder.wav", x * 0.95)

# --- explosion: big blast (2.0 s): noise sweep + sub thump + crack ---
n = int(2.0 * SR)
t = np.arange(n) / SR
x = lowpass(noise(n), 2500) * env(n, 0.005, 0.5)
x += np.sin(2 * np.pi * 55 * t) * env(n, 0.01, 0.6) * 0.9
x += highpass(noise(n), 3000) * env(n, 0.001, 0.03) * 0.7
save("explosion.wav", x * 0.95)

# --- staff: Anubis's staff whistle + metal hit (0.8 s) ---
n = int(0.8 * SR)
t = np.arange(n) / SR
f = 1300 * np.exp(-t * 2.2) + 250
whistle = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.05, 0.35)
hit_t = np.arange(int(0.25 * SR)) / SR
partials = [1244, 1781, 2490, 3310]
clang = sum(np.sin(2 * np.pi * p * hit_t) * np.exp(-hit_t * 18) / (i + 1)
            for i, p in enumerate(partials))
x = whistle * 0.5
x[int(0.55 * SR):int(0.55 * SR) + len(clang)] += clang * 0.8
save("staff.wav", x * 0.9)

# --- mirror: bright polished-bronze chime (0.7 s) ---
n = int(0.7 * SR)
t = np.arange(n) / SR
partials = [1568, 2093, 2637, 3520, 4186]
x = sum(np.sin(2 * np.pi * p * t) * np.exp(-t * 9) / (i + 1)
        for i, p in enumerate(partials))
x += highpass(noise(n), 5000) * env(n, 0.001, 0.02) * 0.4
save("mirror.wav", x * 0.9)

# --- hum: scales of judgment, rising (2.5 s): 120 Hz + harmonics + crackle ---
n = int(2.5 * SR)
t = np.arange(n) / SR
rise = np.minimum(1.0, t / 2.0)
x = (np.sin(2 * np.pi * 120 * t) * 0.5 + np.sin(2 * np.pi * 240 * t) * 0.25
     + np.sin(2 * np.pi * 360 * t) * 0.12) * rise
crackle = highpass(noise(n), 3000) * (rng.random(n) > 0.985) * rise
x += crackle * 0.6
save("hum.wav", x * 0.8)

# --- hiss: 3 snake hisses (1.1 s): bandpassed noise swells ---
n = int(1.1 * SR)
x = np.zeros(n)
for t0 in (0.05, 0.42, 0.78):
    m = int(0.22 * SR)
    tt = np.arange(m) / SR
    swell = np.sin(np.pi * tt / 0.22) ** 2
    hiss = bandpass(noise(m), 3500, 8000) * swell
    i = int(t0 * SR)
    x[i:i + m] += hiss
save("hiss.wav", x * 0.9)

# --- impact: punch thud "CRASH!" (0.45 s) ---
n = int(0.45 * SR)
t = np.arange(n) / SR
x = np.sin(2 * np.pi * 90 * t) * env(n, 0.005, 0.12) * 0.9
x += highpass(noise(n), 1500) * env(n, 0.001, 0.03) * 0.6
x += lowpass(noise(n), 300) * env(n, 0.005, 0.15) * 0.5
save("impact.wav", x * 0.95)

# --- stone: petrification crack (0.9 s): sharp crack + low thud + debris ticks ---
n = int(0.9 * SR)
t = np.arange(n) / SR
x = highpass(noise(n), 2000) * env(n, 0.001, 0.06) * 0.9
x += np.sin(2 * np.pi * 70 * t) * env(n, 0.005, 0.25) * 0.8
for t0 in (0.15, 0.32, 0.55):
    i = int(t0 * SR)
    m = min(int(0.04 * SR), n - i)
    x[i:i + m] += highpass(noise(m), 3000) * 0.6 * np.exp(-np.arange(m) / (0.01 * SR))
save("stone.wav", x * 0.95)

print("done")
