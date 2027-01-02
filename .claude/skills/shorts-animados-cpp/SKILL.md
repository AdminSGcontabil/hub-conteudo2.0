---
name: shorts-animados-cpp
description: Motor em C++ para shorts verticais com bonecos 2D em cenário 3D com luz, sombra e textura reais, adaptado a histórias bíblicas. Motor padrão dos vídeos do canal desde 29/12/2026. Use para desenhar, animar e renderizar qualquer vídeo bíblico novo, junto com historias-biblicas-qualidade (roteiro, ritmo e publicação).
---

# Shorts animados em C++ (adaptado ao Bíblia em Cena)

Motor: RickClips Style C++, (c) 2026 LABS, github.com/paullabs. Uso livre, inclusive monetizado, e repasse gratuito com crédito. **Proibido vender**, inteiro ou em parte. Mantenha `LICENSE`.

**Situação:** aprovado como padrão pelo usuário em 29/12/2026 ("Eu quero o novo modelo"). Mantém o ritmo do nível 2: um corte a cada 1,5 s, palavras que saltam, cenários e cores diferentes entre as cenas, multidão cheia.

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
- `modelos/biblico/daniel.hpp` (inclui o anterior): `leao_em` com `Leao{pos, escala, semente, "calmo|bravo|dorme|curioso", deitado, boca, vira}`, `coroa` (com olheira), `gorro`, elenco `rei`, `rei2`, `daniel`, `r1` a `r3`; lugares `salao`, `quarto_rei`, `quarto_daniel`, `rua`, `cova`, `boca_cova`; `rolos`, `lampiao_`, `zzz`; tons `noite_`, `lamp_`, `tarde_`, `manha_`. Exemplo completo de vídeo em `canal/roteiros/daniel/cenas/plano.hpp`.
- `modelos/biblico/templo.hpp` (inclui os anteriores): elenco `jesus`, `mulher`, `mulher2`, `velho`, `f1` a `f3`; `patio(m, "dia|tarde|manha")` com sol alto (`SOLD`, `SOLT`, `SOLM`: use o mesmo no clipe); `mao_escreve`, `sulco` e `Escrita` (riscos sem letra); `pedra_mao`, `cai`, `caidas`. Rostos novos em `vivo.hpp`: `sereno`, `serio`, `vergonha`. Defina `NQ_FILME` antes dos includes.
- `modelos/biblico/betania.hpp` (inclui os anteriores): elenco `marta`, `maria`, `lazaro`, `laz_faixa` (enfaixado), `recado`; lugares `vila`, `estrada`, `rio`, `quarto_laz` (cama; a pessoa fica em (0, 1.95, -.16)) e `gruta(m, hora, abre, dentro)` com pedra que rola; `Op().frente(chora(q0))` faz a lágrima descer. Rostos novos em `vivo.hpp`: `triste`, `dormindo`, `alivio`.
- `modelos/biblico/barco.hpp` (inclui os anteriores): `tempestade(m, OpB, raios, amp, xr)`, `calmaria(m, OpB, az)` (lua e mar espelhado) e `entardecer(m, OpB)`. `OpB` liga cama, vela, água dentro (`.agua`), sopro da vela e balanço (`.mv`). Quem dorme na popa fica em (0, 2.98, -.10). Efeitos: `chuva_`, `flash_`, `borrifo_` (gotas), `lua_`, `jarro_`. Por dentro, balance a câmera com `onda3`; por fora, mova barco e gente com `joga`. Exemplo: `canal/roteiros/jesus-dormia/cenas/plano.hpp`.
- `modelos/biblico/ceia.hpp`: sala da última ceia à noite, `sala(m, OpS)`, com `bacia`, `jarro3`, `pe_grande` (pé de perto), `pinga`, `bolsa_`, `pao_mao` e os tons `ceia_()`. Personagens: `jesus_t`, `jesus2` (com toalha), `pedro`, `judas`, `joao`. Exemplo: `canal/roteiros/lava-pes/cenas/plano.hpp`. Mesa comprida para o vídeo deitado: `OpS{.lm = 5.9, .xm = -.45, .pratos = 7}`.
- `modelos/biblico/noite.hpp` (inclui `ceia.hpp`): `bosque(m, OpN)` (oliveiras; `.quente` acende as tochas, `.pedra = false` tira a pedra da frente), `patio_noite(m)` com a fogueira em `FOGO` e o pórtico em `PORT`, e `praia(m)` ao amanhecer com a fogueira em `FOGOP`. Tons: `bosque_()`, `tochas_()`, `patio_()`, `praia_()`. Efeitos: `fogueira_`, `brasa_` (peixes e pão), `galo` (abre o bico entre q0 e q1). Mãos: `tocha_`, `lanterna_`, `lanca_`, `porrete_`, `espada_`; `amarra()` nos pulsos. Personagens: `g1` a `g3`, `malco`, `parente`, `criada`, `moco`. Árvore pesa: cada quadro do bosque leva mais tempo. `BRILHO_CHAMA() = 1.5` no `historia.cpp` deixa a chama das lamparinas laranja em vez de branca. Exemplo: `canal/roteiros/ultima-noite/cenas/`, com `perto`, `passeia` e `abre` para montar muitas tomadas curtas.
- **Vídeo deitado (1920 x 1080):** escreva `#define DEITADO` no `historia.cpp`, antes de incluir `historia.hpp`. Tudo passa a medir em 1920 x 1080 (meio em 960, 540), e a legenda fica em y = 985. Lente de 1060 a 1180. Palavra grande vai no alto (y perto de 125) ou na parede vazia, nunca sobre rosto: deixe espaço acima das cabeças mirando a câmera mais alto. Não reaproveite câmera do vídeo em pé. Sem o `#define`, nada muda no vídeo em pé (conferido pixel a pixel). Só troca por corte, chicote e fusão foi pensada para deitado; os objetos que cruzam a lente são desenhados em pé. Exemplo: `canal/roteiros/ultima-noite/teste-deitado/`.
- Jesus aparece adulto, com respeito: rosto sereno ou sério, nunca em piada nem com objeto na frente do rosto.
- `som/tempo.json` precisa da lista `boca` (volume da voz por quadro, 0 a 1). Vazia, ninguém mexe a boca.
- `Op().h(1.22).Lp(.92)` deixa a túnica mais longa.

## Cuidados
- As texturas `rocha_*` são vermelhas e listradas: não servem de pedra da Judeia; use `calcario`.
- Presença de Deus: só luz (`Q.brilho` de até .5), sem figura.
- Não vieram para cá, por serem do canal de origem: notas da marca, estudo de concorrentes e episódios antigos.
