#!/usr/bin/env python3
"""Compara o vídeo novo com os últimos do canal e acusa repetição, antes de gastar com voz e render.
  variedade.py ficha.json roteiro.txt [--registro canal/registro.json]            confere
  variedade.py ficha.json roteiro.txt --registro canal/registro.json --gravar     confere e registra
ficha.json: titulo, tela (vertical|deitado), estrutura, abertura, fecho, clima, voz, cenario, fontes [..], contribuicao (o que o autor pensa ou descobriu, com as palavras dele)"""
import argparse, json, os, re, sys, unicodedata
p = argparse.ArgumentParser(); p.add_argument('ficha'); p.add_argument('roteiro'); p.add_argument('--registro', default='canal/registro.json'); p.add_argument('--gravar', action='store_true'); a = p.parse_args()
f = json.load(open(a.ficha, encoding='utf8')); reg = json.load(open(a.registro, encoding='utf8')) if os.path.exists(a.registro) else []
reg = [v for v in reg if v['titulo'] != f['titulo']]
linhas = [l.strip() for l in open(a.roteiro, encoding='utf8') if l.strip() and not l.startswith('#')]
pal = re.sub(r'[^a-z0-9 ]', ' ', unicodedata.normalize('NFD', ' '.join(linhas).lower()).encode('ascii', 'ignore').decode()).split()
tri = sorted({' '.join(pal[i:i + 3]) for i in range(len(pal) - 2)})
erro, aviso = [], []
for c in 'titulo tela estrutura abertura fecho clima voz cenario'.split():
    if not f.get(c): erro.append(f'ficha sem "{c}"')
if len((f.get('contribuicao') or '').split()) < 8: erro.append('falta a contribuição do autor (mínimo de 8 palavras, vindas do usuário)')
if not f.get('fontes') and not f.get('ficcao'): erro.append('sem fontes (ou marque "ficcao": true)')
def seguidos(c, n):
    ult = reg[-n:]; return len(ult) == n and all(v.get(c) == f.get(c) for v in ult)
for c, n, dica in [('estrutura', 1, 'troque a estrutura'), ('abertura', 2, 'use outro tipo de abertura'), ('fecho', 2, 'use outro tipo de fecho'), ('cenario', 2, 'mude o ambiente')]:
    if seguidos(c, n): erro.append(f'{c} "{f.get(c)}" igual ao{"s" if n > 1 else ""} {n if n > 1 else ""} último{"s" if n > 1 else ""} vídeo{"s" if n > 1 else ""}: {dica}'.replace('  ', ' '))
if seguidos('clima', 2): aviso.append(f'terceiro vídeo seguido com clima "{f["clima"]}"')
for v in reg:
    comum = set(tri) & set(v.get('trios', [])); r = len(comum) / max(1, min(len(tri), len(v.get('trios', [])) or 1))
    if r > .08: erro.append(f'{r:.0%} das sequências de 3 palavras já estão em "{v["titulo"]}": {", ".join(sorted(comum)[:4])}')
for m in aviso: print('aviso:', m)
for m in erro: print('REPETIÇÃO/FALTA:', m)
if erro: sys.exit(1)
print(f'ok: diferente dos {len(reg)} anteriores')
if a.gravar:
    os.makedirs(os.path.dirname(a.registro) or '.', exist_ok=True); json.dump(reg + [{**f, 'trios': tri}], open(a.registro, 'w', encoding='utf8'), ensure_ascii=False, indent=1); print('registrado em', a.registro)
