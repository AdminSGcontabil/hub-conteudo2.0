#!/usr/bin/env python3
"""roteiro.txt (1 frase por linha) + voz -> tempos.json
  tempos.py                      rascunho sem voz (2,7 palavras/s)
  tempos.py --voz voz.mp3        usa faster-whisper se instalado; senão distribui pelos trechos de fala
  tempos.py --trechos pasta/     um áudio por frase (01.wav, 02.wav...): fronteira de frase exata; gera voz.wav
  tempos.py --voz v.mp3 --alinhamento a.json   'alignment' da ElevenLabs (with-timestamps)"""
import argparse, difflib, glob, json, os, re, subprocess, tempfile, unicodedata
a = argparse.ArgumentParser(); a.add_argument('--voz'); a.add_argument('--trechos'); a.add_argument('--alinhamento')
a.add_argument('--roteiro', default='roteiro.txt'); a.add_argument('--pausa', type=float, default=.28); a.add_argument('--final', type=float, default=.7); a = a.parse_args()
frases = [l.strip() for l in open(a.roteiro, encoding='utf8') if l.strip() and not l.startswith('#')]
palavras = [(n, w) for n, f in enumerate(frases, 1) for w in f.split() if re.search(r'\w', w)]
lim = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()))
peso = lambda w: max(1, len(re.findall(r'[aeiou]+', lim(w)))) + .35
dur = lambda f: float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
def falas(f):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'silencedetect=n=-38dB:d=0.12', '-f', 'null', '-'], capture_output=True, text=True).stderr
    d, sil = dur(f), []
    ini = [float(x) for x in re.findall(r'silence_start: (-?[\d.]+)', e)]; fim = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', e)]
    for i, s in enumerate(ini): sil.append((max(0, s), fim[i] if i < len(fim) else d))
    out, p = [], 0
    for s, t in sil:
        if s - p > .05: out.append((p, s))
        p = t
    if d - p > .05: out.append((p, d))
    return out or [(0, d)]
def distribui(ws, trechos):
    """espalha as palavras só sobre o tempo falado, na proporção das sílabas"""
    total = sum(t - s for s, t in trechos); pt = sum(map(peso, ws)); ac = 0; r = []
    def pos(x, fim=False):
        for s, t in trechos:
            if x < t - s - 1e-6 or (fim and x <= t - s + 1e-6): return s + x
            x -= t - s
        return trechos[-1][1]
    for w in ws:
        i = pos(ac * total / pt); ac += peso(w); r.append([i, pos(ac * total / pt, True)])
    return r
def casa(ouvidas, base):
    """ancora as palavras do roteiro nas reconhecidas; interpola as que não casaram"""
    r = [None] * len(palavras)
    m = difflib.SequenceMatcher(None, [lim(w) for _, w in palavras], [lim(w) for w, _, _ in ouvidas], autojunk=False)
    for i, j, n in m.get_matching_blocks():
        for k in range(n): r[i + k] = list(ouvidas[j + k][1:])
    print(f'{sum(x is not None for x in r)}/{len(r)} palavras casaram com o áudio')
    i = 0
    while i < len(r):
        if r[i]: i += 1; continue
        j = i
        while j < len(r) and not r[j]: j += 1
        s = r[i-1][1] if i else base[0][0]; t = r[j][0] if j < len(r) else base[-1][1]; t = max(t, s + .05 * (j - i))
        for k in range(i, j): r[k] = [s + (t-s)*(k-i)/(j-i), s + (t-s)*(k-i+1)/(j-i)]
        i = j
    return r
def palavras_json(f):
    """alinhamento por letra (ElevenLabs) ou por palavra: {"words": [{"text", "startSeconds", "endSeconds"}]} (Magnific)"""
    j = json.load(open(f))
    if 'words' in j: return [[w['text'], w['startSeconds'], w['endSeconds']] for w in j['words']]
    j = j.get('alignment', j); ov, at = [], None
    for ch, s, e in zip(j['characters'], j['character_start_times_seconds'], j['character_end_times_seconds']):
        if ch.isspace(): at = None; continue
        if at is None: at = ['', s, e]; ov.append(at)
        at[0] += ch; at[2] = e
    return ov
modo = 'rascunho'
if a.trechos:
    arqs = sorted(f for f in glob.glob(os.path.join(a.trechos, '*')) if f.endswith(('.wav', '.mp3', '.m4a')))
    if len(arqs) != len(frases): raise SystemExit(f'{len(arqs)} áudios para {len(frases)} frases')
    t, T = 0, []; tmp = tempfile.mkdtemp(); lista = open(f'{tmp}/l.txt', 'w')
    for n, f in enumerate(arqs, 1):
        w = f'{tmp}/{n}.wav'; ult = n == len(arqs)
        c = 'silenceremove=start_periods=1:start_threshold=-45dB'
        subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-i', f, '-af', f'{c},areverse,{c},areverse,apad=pad_dur={a.final if ult else a.pausa}', '-ar', '48000', '-ac', '1', w])
        d = dur(w); sil = a.final if ult else a.pausa
        tr = [(s, min(e, d - sil)) for s, e in falas(w) if s < d - sil]
        T += [[t + x, t + y] for x, y in distribui([p for k, p in palavras if k == n], tr)]; t += d; lista.write(f"file '{w}'\n")
    lista.close(); subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{tmp}/l.txt', '-c', 'copy', 'voz.wav']); total = dur('voz.wav'); modo = 'trechos'
elif a.alinhamento and not a.voz:  # só os tempos (o áudio chega depois)
    ov = palavras_json(a.alinhamento); base = [(ov[0][1], ov[-1][2])]; total = base[0][1] + a.final; T = casa(ov, base); modo = 'alinhamento'
elif a.voz:
    base = falas(a.voz); total = base[-1][1] + a.final
    subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-i', a.voz, '-af', f'apad=whole_dur={total}', '-ar', '48000', '-ac', '1', 'voz.tmp.wav']); os.replace('voz.tmp.wav', 'voz.wav')
    if a.alinhamento:
        T = casa(palavras_json(a.alinhamento), base); modo = 'alinhamento'
    else:
        try:
            from faster_whisper import WhisperModel
            seg, _ = WhisperModel('small', compute_type='int8').transcribe(a.voz, language='pt', word_timestamps=True)
            T = casa([(w.word, w.start, w.end) for s in seg for w in s.words], base); modo = 'whisper'
        except ImportError:
            T = distribui([w for _, w in palavras], base); modo = 'aproximado'
            print('AVISO: sem reconhecimento de fala, os tempos são estimados. Para precisão: um áudio por frase (--trechos) ou pip install faster-whisper')
else:
    t, T, ant = .1, [], 1
    for n, w in palavras:
        if n != ant: t += a.pausa; ant = n
        d = peso(w) * .165; T.append([t, t + d]); t += d
    total = t + a.final
P = [dict(p=w, ini=round(x, 3), fim=round(y, 3), frase=n) for (n, w), (x, y) in zip(palavras, T)]
F = [dict(texto=f, ini=min(p['ini'] for p in P if p['frase'] == n), fim=max(p['fim'] for p in P if p['frase'] == n)) for n, f in enumerate(frases, 1)]
json.dump(dict(duracao=round(total, 3), modo=modo, frases=F, palavras=P), open('tempos.json', 'w'), ensure_ascii=False, indent=1)
print(f'{modo}: {total:.1f}s, {len(P)} palavras, {len(P)/total:.2f} palavras/s'); [print(f"{n:2} {f['ini']:6.2f}-{f['fim']:6.2f}  {f['texto']}") for n, f in enumerate(F, 1)]
