---
name: shorts-animados-cpp
description: Motor em C++ para shorts verticais com bonecos 2D em cenário 3D com luz, sombra e textura reais, adaptado a histórias bíblicas. EM TESTE. Use somente quando o usuário pedir o motor C++, o "estilo novo" ou aprovar este motor; o padrão continua sendo historias-biblicas-qualidade (nível 2, quatro heróis).
---

# Shorts animados em C++ (adaptado ao Bíblia em Cena)

Motor: RickClips Style C++, (c) 2026 LABS, github.com/paullabs. Uso livre, inclusive monetizado, e repasse gratuito com crédito. **Proibido vender**, inteiro ou em parte. Mantenha `LICENSE`.

**Situação (29/12/2026):** em teste. Não troque o padrão do canal sem o usuário aprovar.

## O que manda
1. Texto bíblico, tom, publicação e variedade: `../historias-biblicas-qualidade/` e `../shorts-animados-3d/referencias/`. Valem sobre tudo aqui.
2. Câmera, luz e rosto: `referencias/VIVO.md`. Ação, água e multidão: `ACAO.md`. Ritmo: `RETENCAO.md`. Peças: `PECAS.md`. Emoções: `EMOCOES.md`.
3. Os textos em `referencias/` foram escritos para outro canal. Ignore nele nome, mascote, bordão, carimbo FATO e histórias; aproveite só a técnica. O selo do nosso canal é o versículo.

## Uso
Copie um modelo para uma pasta de trabalho no scratchpad; nunca renderize dentro do repositório.
```
sh historia.sh nova PASTA --de biblico     # ponto de partida nosso
sh historia.sh prova PASTA A:18,58 B:125   # folha de quadros, segundos
sh historia.sh medir PASTA                 # a câmera nunca para?
sh historia.sh rascunho PASTA              # 540 x 960
sh historia.sh final PASTA [--so A]        # 1080 x 1920; retoma de onde parou
```
- **Tempo em 4 núcleos:** rascunho cerca de 1 s por quadro; final cerca de 5 s por quadro (medido: 8,3 s de vídeo em 21 min; 50 s: perto de 2 h 10). Rode em segundo plano e aprove o rascunho antes.
- **Voz:** a da Magnific. Preencha `som/legendas.tsv` (início, fim, texto), `som/tempo.json` (`boca`: 0 a 1 por quadro) e `som/mix.wav`. O mix pode sair do nosso `som.py`.
- Um render por vez. Mudou um `.hpp`, o render refaz tudo.

## O que acrescentamos
- `cpp/boneco.hpp`: cor da pele (`comPele`, campo `pele`). Vazio = branco original.
- `modelos/biblico/biblico.hpp`: `tunica`, `lenco`, `cachos` (com barba curta), elenco `gideao` e `s1` a `s6`, `judeia`, `lagar`, `arraial`, `tenda_`, `calcario`.
- `Op().h(1.22).Lp(.92)` deixa a túnica mais longa.

## Cuidados
- As texturas `rocha_*` são vermelhas e listradas: não servem de pedra da Judeia; use `calcario`.
- Presença de Deus: só luz (`Q.brilho` de até .5), sem figura.
- Não vieram para cá, por serem do canal de origem: notas da marca, estudo de concorrentes e episódios antigos.
