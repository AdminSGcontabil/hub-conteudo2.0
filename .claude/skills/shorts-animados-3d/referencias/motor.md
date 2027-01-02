# Motor: como escrever historia.js

`historia.js` exporta um objeto. Unidade = metro, personagem ≈ 2,1 m, y para cima, câmera olhando para -z. Tudo é **função do tempo**: nada de Math.random ou estado acumulado, porque os quadros são renderizados fora de ordem. Aleatório de cenário: `semear(n)` e `acaso()`, só dentro de `mundo`.

```js
import { suave, chega, mola, entre, lim } from '/motor/curvas.js';
export default { elenco, luzes, mundo, animar, planos, legenda, sons };
```
`suave` acelera e freia, `chega` chega rápido e freia, `mola` passa do ponto e assenta, `entre(t,a,b)` vai de 0 a 1.

## elenco
`nome: { corpo, corpo2, pele, chapeu, corCabelo, extra(c), barba(c, x) }`
- `chapeu`: nenhum, quepe, gorro, capacete, coque, cabelo, longo, ou uma função `c => {}` (centro da cabeça = 0,0, raio 140).
- `extra` pinta a roupa: origem no topo do corpo, y até 354.

## planos
`{ nome, em, luz, camera, atores, animar, tremor, desfoque, clarao }`
- `em`: `3` (frase 3) ou `{ frase: 3, palavra: 'cofre', mais: -.1 }`. O plano dura até o próximo começar.
- `camera`: chaves `{ u, pos, alvo, fov, giro, foco, curva }`, com `u` de 0 a 1 dentro do plano; ou função `(u, t, tempo) => chave`.
- `atores({ t, dt, u, tempo, mundo, fala })` devolve `[{ quem, pos, pose, escala, copia, tom, semSombra }]`. Figurantes iguais: mesmo `quem`, `copia` diferente.
- `animar(ctx)` move objetos do cenário. O `animar` global roda antes, em todo quadro, e **redefine o estado padrão** do que os planos mexem.
- `tempo.frase(n)`, `tempo.fim(n)`, `tempo.palavra(n, 'x')` dão segundos. Palavra repetida na frase: vale a primeira.

## pose
`rosto` neutro, feliz, rindo, susto, medo, raiva, triste, esforco, esperto, dormindo, tedio · `virar` -1 a 1 · `olhar` [x,y] · `maoE`/`maoD` [x,y] em px a partir do ombro (y negativo sobe, alcance 236) · `itemE`/`itemD` lanterna, sino, chave, carta, pa, saco ou função `(c,x,y)` · `anda` 0 a 1 com `passo` crescente (`dt*9`) · `inclina`, `cabeca` em radianos · `agacha` 0 a 1 · `fala: fala()` abre a boca com a narração; use só quando o personagem fala.
Rosto, objeto ou chapéu novo entra em `motor/personagens.js`.

## mundo({ T, cena, ...peças })
`T` é o three.js. Peças: `caixa(w,h,d,mat,x,y,z,pai)`, `cilindro(r1,r2,h,mat,x,y,z,pai)`, `peca(geometria,mat,x,y,z,pai)`, `pedra`, `arvore`, `casa`, `sala`, `ceu`, `brilho`, `feixe`. Materiais: `mat('#cor')` ou `mat(TEX.tijolo('#c9795a'))`; texturas `liso tijolo tabua xadrez listras`.
- Cenários diferentes ficam no mesmo mundo, a uns 100 m um do outro. Devolva num objeto o que será animado.
- `userData.semTinta = true` em brilho, água fina, lua: ficam sem contorno.
- Porta que abre: grupo com origem na dobradiça.

## luzes
`{ ceu, chao, ambiente, sol, forca, dir, nevoa, perto, longe, cartao, area, sat, vinheta, tinta }`. `cartao` tinge os personagens. `area` é o meio-lado da zona com sombra: 7 em interior, 18 em exterior.

## legenda
`{ destaques: { cofre: '#ffd23f' }, falas: { 7: '#7fe3a1' } }`: destaque por palavra (minúscula, sem acento) e cor por número de frase. `legenda: false` desliga.

## Defeitos comuns
| Sintoma | Causa |
|---|---|
| "motor não iniciou" | erro em historia.js; a mensagem vem junto |
| Personagem cortado na borda | câmera perto demais; recue ou centralize o `alvo` |
| Objeto "vaza" para outro plano | faltou redefinir no `animar` global |
| Chapéu ou mão com corte reto | saiu da prancheta; `inclina` até 0,12 com braços abertos |
| Céu acima da parede | aumente `h` da sala |
| Tudo com sombra dura estranha | `area` pequena ou `dir` baixa demais |
| Quadro lento | menos `desfoque`; `--w 720` para teste |

## Bichos, plateias e plantação
- **Bicho:** `emu({ corpo, escuro, pescoco, chapeu })`, de `/motor/personagens.js`, vai direto no `elenco`. Poses próprias: `come`, `bico`, `mastiga`. Para outro animal, crie uma ficha `{ desenho(c, p) {...} }` na mesma prancheta (600x1000, solas em y=960, olhando para a direita), usando `forma`, `traco` e `junta`.
- **Plateia:** `const novo = cartaz(ficha, pose)` e depois `novo(x, z, pai, escala)`. Todos dividem uma textura, então centenas saem barato. Não mudam de pose: use atrás dos atores.
- **Plantação:** `plantacao(x0, x1, z0, z1, pai, { cor, escura, alt })` devolve as fileiras; balance `position.x` no `animar` global.
- **Perseguição:** faça `camera` virar função e some a mesma velocidade à câmera, ao veículo e aos atores.

Segundo exemplo, mais rico (18 planos, bichos, multidão, perseguição): `exemplo/emus/`. Consulte quando precisar de cena com movimento.

Terceiro exemplo (27 planos, história bíblica): `exemplo/dagom/`. Tem vaca e bezerro (`vaca({ pelo, mancha, cria })`, poses `boca`, `come`, `rabo`), carroça puxada, arca carregada por dois, estátua que cai e quebra, templo, cidade com portão e curral. Copie as funções de lá para a sua `historia.js`.
