#!/usr/bin/env python3
"""info.json (sons da historia) + voz.wav -> mix.wav   Tudo sintetizado aqui: sem amostra de terceiros.
  som.py [--musica trilha.mp3] [--sem-musica]"""
import argparse, json, os, subprocess, wave, numpy as np
a = argparse.ArgumentParser(); a.add_argument('--musica'); a.add_argument('--sem-musica', action='store_true'); a.add_argument('--clima', default='misterio', choices=['misterio', 'alegre', 'tenso']); a.add_argument('--semente'); a.add_argument('--musica-db', type=float, default=-13); a = a.parse_args()
R = 48000; D = json.load(open('tempos.json'))['duracao']; N = int(D * R); info = json.load(open('info.json')); rng = np.random.default_rng(4)
db = lambda x: 10 ** (x / 20); tt = lambda d: np.arange(int(d * R)) / R
def le(f):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(R), '-'], capture_output=True, check=True).stdout; x = np.frombuffer(b, np.float32).astype(float); return np.pad(x, (0, max(0, N - len(x))))[:N]
def filtro(x, lo=0, hi=R / 2):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / R); g = 1 / (1 + (f / hi) ** 6)
    if lo: g *= 1 / (1 + (lo / np.maximum(f, 1)) ** 6)
    return np.fft.irfft(X * g, len(x))
ru = lambda d: rng.standard_normal(int(d * R)); norm = lambda x: x / (np.abs(x).max() + 1e-9)
def tom(fs, d, q, ks=(1,), am=(1,)): t = tt(d); return sum(A * np.sin(2 * np.pi * fs * k * t) for k, A in zip(ks, am)) * np.exp(-q * t)
def whoosh(d=.45): return norm(filtro(ru(d), 300, 2400) * np.sin(np.pi * tt(d) / d) ** 2)
def impacto(d=.7): t = tt(d); return norm(np.sin(2 * np.pi * (48 * t + 9 * (1 - np.exp(-22 * t)))) * np.exp(-7 * t) + filtro(ru(d), 0, 900) * np.exp(-28 * t) * 2)
def clique(d=.12): return norm(filtro(ru(d), 1200, 6000) * np.exp(-90 * tt(d)) + .7 * tom(420, d, 60))
def sino(d=1.6): return norm(tom(1180, d, 3.4, (1, 2.01, 2.76, 5.4), (1, .6, .5, .2)))
def ting(d=1.): return norm(tom(1760, d, 6, (1, 1.5, 2), (1, .5, .3)))
def passo(d=.16): return norm(filtro(ru(d), 60, 520) * np.exp(-38 * tt(d)))
def rangido(d=.8): t = tt(d); f = 260 + 90 * np.sin(2 * np.pi * 1.4 * t); return norm(filtro(np.sign(np.sin(2 * np.pi * np.cumsum(f) / R)) * (np.sin(2 * np.pi * 23 * t) > 0), 300, 2600) * np.sin(np.pi * t / d))
def explosao(d=1.8): return norm(filtro(ru(d), 25, 700) * np.exp(-2.6 * tt(d)) + .8 * tom(42, d, 3))
def pop(d=.1): t = tt(d); return norm(np.sin(2 * np.pi * (380 * t + 2600 * t * t)) * np.exp(-26 * t))
def ronco(d=1.5): t = tt(d); return norm(filtro(ru(d), 70, 420) * (.5 + .5 * np.sin(2 * np.pi * 27 * t)) * np.sin(np.pi * t / d) ** 2)
def virada(d=1.8): t = tt(d); return norm(sum(np.sin(2 * np.pi * f * t) for f in (55, 82.4, 116.5)) * np.exp(-1.8 * t) + impacto(d) * .6)
def cadeado(d=.3): x = np.zeros(int(d * R)); [x.__setitem__(slice(i, i + len(k)), x[i:i + len(k)] + k) for i, k in ((0, clique()), (int(.12 * R), clique()))]; return norm(x)
def vento(d=4): return norm(filtro(ru(d), 120, 700) * (.6 + .4 * np.sin(2 * np.pi * .3 * tt(d))) * np.minimum(1, np.minimum(tt(d), d - tt(d)) / .6))
def mar(d=4): return norm(filtro(ru(d), 80, 1500) * (.35 + .65 * np.sin(np.pi * tt(d) / 3.6) ** 2) * np.minimum(1, np.minimum(tt(d), d - tt(d)) / .4))
def grilos(d=4): t = tt(d); return norm(np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 31 * t) > 0) * ((t % .9) < .34) * np.minimum(1, np.minimum(t, d - t) / .4))
def metralha(d=.6): x = np.zeros(int((d + .3) * R)); k = filtro(ru(.2), 60, 3200) * np.exp(-34 * tt(.2)); [x.__setitem__(slice(i, i + len(k)), x[i:i + len(k)] + k * (.7 + .3 * rng.random())) for i in range(0, int(d * R), int(R / 9))]; return norm(x)
def motor(d=2): t = tt(d); return norm(filtro(sum(np.sin(2 * np.pi * 31 * k * t + .6 * np.sin(2 * np.pi * 5 * t)) / k for k in range(1, 9)) * (.7 + .3 * np.sign(np.sin(2 * np.pi * 15.5 * t))), 40, 900) * np.minimum(1, np.minimum(t, d - t) / .15))
def correria(d=1): x = np.zeros(int((d + .2) * R)); [x.__setitem__(slice(i, i + int(.16 * R)), x[i:i + int(.16 * R)] + passo() * (.5 + .5 * rng.random())) for i in rng.integers(0, int(d * R), int(d * 22))]; return norm(x)
def mugido(d=.9): t = tt(d); f = 128 + 34 * np.sin(np.pi * np.minimum(1, t / d * 1.25)); x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / R)) + .5 * np.sin(4 * np.pi * np.cumsum(f) / R); return norm(filtro(x, 90, 750) * np.sin(np.pi * t / d) ** .6)
def zurro(d=.8): t = tt(d); f = np.where(t % .4 < .22, 520, 270) * (1 + .06 * np.sin(2 * np.pi * 9 * t)); x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / R)) + .4 * ru(d); return norm(filtro(x, 250, 2100) * np.sin(np.pi * t / d) ** .5 * (.6 + .4 * np.sin(2 * np.pi * 33 * t)))
def chifre(d=.8, tom=1): t = tt(d); f = 196 * tom * (1 - .22 * np.exp(-t * 14)) * (1 + .006 * np.sin(2 * np.pi * 6 * t)); fa = 2 * np.pi * np.cumsum(f) / R; x = sum(np.sin(k * fa) / k ** .8 for k in range(1, 9)) + .1 * ru(d); return norm(filtro(x, 120, 2400) * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .12))
def emu(d=.5): t = tt(d); return norm(np.sin(2 * np.pi * (95 * t + 6 * np.sin(2 * np.pi * 4 * t))) * np.sin(np.pi * t / d) ** .5 * (1 + .5 * np.sin(2 * np.pi * 190 * t)))
def tambor(d=1.1): t = tt(d); return norm(np.sin(2 * np.pi * (52 * t + 7 * (1 - np.exp(-30 * t)))) * np.exp(-4.5 * t) + .5 * filtro(ru(d), 60, 1400) * np.exp(-18 * t) + .25 * np.sin(2 * np.pi * 104 * t) * np.exp(-8 * t))
def subida(d=1.5): t = tt(d); u = t / d; f = 90 * 2 ** (2.6 * u ** 1.6); fa = 2 * np.pi * np.cumsum(f) / R; return norm((sum(np.sin(fa * k) / k for k in (1, 1.5, 2.01)) + filtro(ru(d), 500, 6000) * 1.2 * u) * u ** 2.2)
def coracao(d=.7): x = np.zeros(int(d * R)); k = np.sin(2 * np.pi * 46 * tt(.3)) * np.exp(-14 * tt(.3)); [x.__setitem__(slice(i, i + len(k)), x[i:i + len(k)] + k * g) for i, g in ((0, 1), (int(.22 * R), .7))]; return norm(x)
def susto(d=1.): t = tt(d); return norm(sum(np.sign(np.sin(2 * np.pi * f * t * (1 + .004 * np.sin(2 * np.pi * 7 * t)))) for f in (311, 330, 466, 494)) * np.exp(-4.2 * t) * np.minimum(1, t / .008) + impacto(d) * 2.5)
def rugido(d=1.2): t = tt(d); f = 62 + 26 * np.sin(np.pi * t / d); x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / R)) * (.6 + .4 * np.sin(2 * np.pi * 29 * t)) + .8 * ru(d); return norm(filtro(x, 40, 900) * np.sin(np.pi * t / d) ** .7)
def galo(d=1.5):   # cocorico: tres notas curtas e uma longa que cai
    t = tt(d); K = [(0, .13, 620, 700), (.19, .33, 760, 800), (.38, .52, 720, 780), (.57, 1.38, 1010, 640)]; x = np.zeros(len(t))
    for a0, b0, f0, f1 in K:
        m = (t >= a0) & (t < b0); u = (t[m] - a0) / (b0 - a0); f = f0 + (f1 - f0) * u ** 1.8; f = f * (1 + .012 * np.sin(2 * np.pi * 23 * t[m])); fa = 2 * np.pi * np.cumsum(f) / R; x[m] = (sum(np.sin(k * fa) / k ** .55 for k in range(1, 8)) + .35 * rng.standard_normal(m.sum())) * np.sin(np.pi * np.clip(u, 0, 1)) ** .45
    return norm(filtro(x, 480, 4200))
def fogo(d=4): x = filtro(ru(d), 60, 420) * .25; [x.__setitem__(slice(i, i + len(k)), x[i:i + len(k)] + k) for i, k in ((i, filtro(ru(.05), 900, 7000) * np.exp(-110 * tt(.05)) * rng.random() ** 2 * 1.6) for i in rng.integers(0, max(1, int((d - .06) * R)), int(d * 11)))]; return norm(x * np.minimum(1, np.minimum(tt(d), d - tt(d)) / .25))
def notas(d=.5): return norm(sum(np.pad(tom(f, d - i * .09, 9, (1, 2), (1, .3)), (int(i * .09 * R), 9))[:int(d * R)] for i, f in enumerate((392, 494, 587))))
SONS = {k: v for k, v in list(globals().items()) if k in 'whoosh impacto clique sino ting passo rangido explosao pop ronco virada cadeado vento mar grilos metralha motor correria emu mugido zurro chifre tambor subida coracao susto rugido galo fogo notas'.split()}
voz = le('voz.wav') if os.path.exists('voz.wav') else None
quadro = int(.05 * R)
def rms_fala(x): r = np.sqrt((x[:len(x) // quadro * quadro].reshape(-1, quadro) ** 2).mean(1)); return np.sqrt((r[r > r.max() * .1] ** 2).mean()) + 1e-9
ref = .1
if voz is not None: voz *= ref / rms_fala(voz)
sfx = np.zeros(N); corta = []
for s in info['sons']:
    if s['som'] == 'corta-musica': corta.append((s['t'], s.get('dura', 1.5))); continue
    if s['som'] not in SONS: raise SystemExit(f"som '{s['som']}' não existe. Há: {', '.join(SONS)}")
    x = SONS[s['som']](**({'d': s['dura']} if 'dura' in s else {}), **({'tom': s['tom']} if 'tom' in s else {})) * db(s.get('db', 0)) * ref * 1.9; i = int(s['t'] * R)
    if i < 0 or i >= N: raise SystemExit(f"som '{s['som']}' em {s['t']:.2f}s está fora do vídeo ({D:.2f}s)")
    x = x[:N - i]; sfx[i:i + len(x)] += x
if a.sem_musica: mus = np.zeros(N)
elif a.musica: mus = le(a.musica)
else:
    bpm, notas = {'misterio': (92, [57, 60, 64, 60, 56, 60, 64, 60]), 'alegre': (116, [60, 64, 67, 64, 65, 69, 72, 69]), 'tenso': (104, [50, 50, 53, 50, 56, 50, 53, 49])}[a.clima]
    # cada vídeo tem a sua trilha: tom, andamento, desenho da melodia, timbre e batida saem da semente
    import hashlib, random
    base = a.semente or (open('roteiro.txt', encoding='utf8').read() if os.path.exists('roteiro.txt') else 'x'); sorte = random.Random(hashlib.sha256(base.encode()).hexdigest())
    bpm = round(bpm * sorte.uniform(.86, 1.14)); tr = sorte.randint(-5, 5); alt = notas[:]; sorte.shuffle(alt); notas = [n + tr for n in notas[:1] + sorte.sample(notas[1:], 7)]; alt = [n + tr for n in alt]
    harm = sorte.choice([(1, .35, .12), (1, .08, .3), (1, .6, .3), (1, .15, .02)]); cai = sorte.choice([6, 9, 13]); passo = sorte.choice([(4, 2), (4, 0), (8, 4), (3, 1)]); pausa = sorte.randint(0, 7)
    print(f'trilha: {bpm} bpm, tom {tr:+d}, batida {passo}')
    mus = np.zeros(N); b = 60 / bpm / 2; hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    def soma(x, t): i = int(t * R); mus[i:i + len(x)] += x[:max(0, N - i)]
    for k in range(int(D / b)):
        mel = alt if k // 32 % 2 else notas
        if k % 8 != pausa: soma(tom(hz(mel[k % 8]), .5, cai, (1, 2, 3), harm) * .5, k * b)
        if k % 4 == 0: soma(tom(hz(notas[(k // 8 * 4) % 8] - 24), .9, 3.5, (1, 2), (1, .4)), k * b)
        if k % passo[0] == passo[1]: soma(filtro(ru(.08), 3000, 9000) * np.exp(-60 * tt(.08)) * .25, k * b)
if np.abs(mus).max() > 0: mus *= ref * db(a.musica_db) / rms_fala(mus)
env = np.ones(N)
for t, d in corta: env[int(t * R):int((t + d) * R)] = 0
k = int(.06 * R); env = np.convolve(env, np.ones(k) / k, 'same'); fim = int(.4 * R); env[-fim:] *= np.linspace(1, 0, fim); sfx[-fim:] *= np.linspace(1, 0, fim) ** .5
mix = sfx + mus * env + (voz if voz is not None else 0)
w = wave.open('mix.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); mix *= .7 / max(.7, np.abs(mix).max()); w.writeframes((mix * 32767).astype('<i2').tobytes()); w.close()
print(f"mix.wav {D:.1f}s | {len(info['sons'])} sons | música 13 dB abaixo da voz" + ('' if voz is not None else ' | SEM VOZ'))
