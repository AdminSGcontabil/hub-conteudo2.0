#!/usr/bin/env python3
"""Consulta o conteúdo do app Bíblia em Contexto (dados.json feito por extrair.cjs).

  consultar.py dados.json capitulo 1Sm17 [--texto]
  consultar.py dados.json buscar "golias"
  consultar.py dados.json pessoa davi | lugar gate | livro 1Sm
  consultar.py dados.json imagem x-1sm30 [--pacote pk-016.js --saida cena.jpg]
"""
import argparse, base64, bisect, json, re, sys, unicodedata

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('dados'); ap.add_argument('acao', choices='capitulo buscar pessoa lugar livro imagem'.split())
ap.add_argument('termo'); ap.add_argument('--texto', action='store_true')
ap.add_argument('--pacote'); ap.add_argument('--saida'); ap.add_argument('--max', type=int, default=40)
a = ap.parse_args()
d = json.load(open(a.dados, encoding='utf-8'))
INI, LIV = d['BSTART'], d['BKI']
norm = lambda s: ''.join(c for c in unicodedata.normalize('NFD', str(s).lower()) if not unicodedata.combining(c))
CONF = {'alta': 'alta confiança', 'moderada': 'confiança moderada', 'baixa': 'baixa confiança', 'nv': 'não verificável'}
NIVEL = {1: 'texto', 2: 'evidência', 3: 'interpretação', 4: 'reconstrução'}

def ref(n):
    i = bisect.bisect_right(INI, int(n)) - 1
    return f"{LIV[i]['ab']}{int(n) - INI[i] + 1}"

def num(r):
    m = re.fullmatch(r'\s*(\d?\s*\D+?)\s*(\d+)\s*', r)
    if not m: sys.exit('Escreva como 1Sm17, Gn3 ou "Daniel 6".')
    k = m[1].replace(' ', '')
    # "Jó" e "Jo" só diferem no acento: tenta a forma exata antes
    for f in (lambda s: s.replace(' ', '').lower(), lambda s: norm(s).replace(' ', '')):
        for i, b in enumerate(LIV):
            if f(k) in (f(b['ab']), f(b['n'])):
                if not 1 <= int(m[2]) <= d['BOOKS'][i][1]: sys.exit(f"{b['n']} tem {d['BOOKS'][i][1]} capítulos.")
                return INI[i] + int(m[2]) - 1
    sys.exit('Livro não encontrado: ' + m[1])

def achar(tab, t):
    if t in tab: return [t]
    r = [k for k, v in tab.items() if norm(v['n']) == norm(t)] or [k for k, v in tab.items() if norm(t) in norm(v['n'])]
    return r or sys.exit('Não encontrado: ' + t)

def imagem(k):
    if k in d['PKMAP']: return f"{k} (dentro de img/{d['PKMAP'][k]}.js)"
    return (d['IMG'].get(k) or {}).get('img') or f'{k}: sem arquivo'

def capitulo(n):
    c, s = d['CH'][n], str(n)
    print(f"# {ref(n)} · {c['t']}\nResumo: {c['s']}")
    print('Partes:', ' | '.join(f'v.{v} {t}' for v, t in d['ESB'][n] or []))
    print('Cenas:'); [print(' -', x) for x in d['ACTDESC'].get(s, [])]
    print('Pessoas:', ', '.join(f"{d['PEOPLE'][p]['n']} [{p}]" for p in c['pe'] if p in d['PEOPLE']) or '-')
    print('Lugares:', ', '.join(f"{d['PLACES'][p]['n']} ({CONF.get(d['PLACES'][p]['c'], '?')})" for p in c['pl'] if p in d['PLACES']) or '-')
    for t, x in c['cu']: print(f'Curiosidade: {t}: {x}')
    for q in d['QF'].get(s, []): print(f'Pergunta: {q[0]} {q[1]}')
    for q in d['ARQ'].get(s, []): print(f'Arqueologia ({NIVEL.get(q[2], "?")}): {q[0]}: {q[1]}')
    for t, l in d['TRAD'].get(s, []):
        print('Leituras:', t); [print(f'   {x[0]}: {x[1]}') for x in l]
    for x in d['XREF'].get(s, []) + d['XIN'].get(s, []): print(f'Conexão ({x[2]}): {ref(x[0])}:{x[1]} {x[3]}')
    for t in d['TL']:
        if t[0] == n: print(f'Época: {t[1]}: {t[2]}')
    ap = d['APL'][n]
    if ap: print('Reflexão:', ' / '.join(str(v) if isinstance(v, str) else ' '.join(v) for v in ap.values()))
    print('Imagem:', imagem(c['sc']))
    if a.texto: [print(f'  {i} {v}') for i, v in enumerate(d['BIBLE'][s], 1)]

if a.acao == 'capitulo': capitulo(num(a.termo))
elif a.acao == 'livro':
    k = norm(a.termo).replace(' ', '')
    i = next((i for i, b in enumerate(LIV) if a.termo.lower() == b['ab'].lower()), None)
    if i is None: i = next((i for i, b in enumerate(LIV) if k in (norm(b['ab']), norm(b['n']).replace(' ', ''))), None)
    if i is None: sys.exit('Livro não encontrado: ' + a.termo)
    print(json.dumps(LIV[i], ensure_ascii=False, indent=1))
    for n in range(INI[i], INI[i] + d['BOOKS'][i][1]): print(ref(n), d['CH'][n]['t'])
elif a.acao == 'pessoa':
    for k in achar(d['PEOPLE'], a.termo):
        p = d['PEOPLE'][k]
        print(f"# {p['n']} [{k}] · {p['mean']}\n{p['role']}\n{p['rel']}\nFora da Bíblia: {p['ev']}\nCapítulos: {' '.join(map(ref, p['ch']))}\nRetrato: {imagem('p-' + k)}")
elif a.acao == 'lugar':
    for k in achar(d['PLACES'], a.termo):
        p = d['PLACES'][k]; print(f"# {p['n']} [{k}] · {CONF.get(p['c'], '?')} · lat {p['lat']} lon {p['lon']}\n{p['t']}\nCapítulos: {' '.join(map(ref, p['ch']))}")
elif a.acao == 'imagem':
    if a.pacote:
        m = re.search(r'"' + re.escape(a.termo) + r'"\s*:\s*"data:image/\w+;base64,([^"]+)"', open(a.pacote, encoding='utf-8').read())
        if not m: sys.exit('Essa imagem não está nesse pacote.')
        open(a.saida or a.termo + '.jpg', 'wb').write(base64.b64decode(m[1])); print('salvo', a.saida or a.termo + '.jpg')
    else: print(imagem(a.termo))
else:
    t, achados = norm(a.termo), []
    for n in range(1, len(d['CH'])):
        c, s = d['CH'][n], str(n)
        for tipo, itens in (('título', [c['t']]), ('resumo', [c['s']]), ('cena', d['ACTDESC'].get(s, [])),
                            ('curiosidade', [': '.join(x) for x in c['cu']]), ('pergunta', [' '.join(x[:2]) for x in d['QF'].get(s, [])]),
                            ('arqueologia', [': '.join(x[:2]) for x in d['ARQ'].get(s, [])]), ('versículo', d['BIBLE'][s])):
            for i, x in enumerate(itens, 1):
                p = norm(x).find(t)
                if p >= 0: achados.append((tipo == 'versículo', f"{ref(n)}{':' + str(i) if tipo == 'versículo' else ''} [{tipo}] …{x[max(0, p - 60):p + 140]}…"))
    achados.sort(key=lambda x: x[0])
    [print(x) for _, x in achados[:a.max]]; print(f'{len(achados)} achados' + (f', mostrei {a.max}' if len(achados) > a.max else ''))
