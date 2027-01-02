# Direção: câmera, luz, cenário e destruição

Aprovado pelo dono em 25/12/2026 ("perfeito"), no teste 3 da baleia. Vale para TODOS os vídeos a partir do ep. 3, no que `ACAO.md` (26/12/2026) não mudar. Modelo pronto: `modelos/baleia3`. Folha de imagens: `direcao.jpg`. Nasceu da leitura de 7 Shorts escolhidos por ele: usamos o princípio, nunca o personagem, o cenário, a frase ou a piada deles.

## 1. Câmera (o ponto que ele mais cobrou)

1. **A câmera segue alguma coisa.** Cola em um objeto ou rosto e vai junto. Quase nunca fica parada olhando.
2. Os cinco movimentos do padrão:
   - **girar em volta** de quem age (contagem do detonador);
   - **perseguir rente ao chão** (faísca no rastilho, z de 0,5 a 0,75, um pouco atrás e de lado, mirando à frente do objeto);
   - **voar junto** com o que foi lançado, do mapa do alto até o chão;
   - **esperar embaixo** do que vai cair: pausa de 10 a 14 quadros antes do golpe;
   - **recuar no fim** e revelar a piada no quadro inteiro.
3. **A ação principal aparece inteira.** Quem aperta, aperta na tela: mãos no objeto, gesto e reação no mesmo plano, sem corte. Nunca cortar entre a preparação e a ação.
4. **Causa e efeito ligados.** Mostrar o caminho: aperta → faísca corre → chega nas caixas → explode.
5. O ritmo varia: plano longo na tensão (o do pavio tem 6,5 s), curto no golpe.
6. Trocas: `"funde"` (0,5 s, tempo passando no mesmo lugar), `"chicote"` (mudou de lugar), `"corte"` (no golpe), fumaça que engole a lente.

## 2. Luz

- Sempre uma **fonte visível**: sol baixo, lua, lâmpada, fogo. Luz quente de um lado, sombra fria e comprida do outro.
- Céu saturado com nuvem nítida. Mudar a hora do dia entre os blocos. Fim de tarde pronto: `ceu_ouro(m)` + `ouro_()`.
- Faísca, fogo e lâmpada iluminam o chão em volta (`m.luz(...)`).

## 3. Cenário cheio

Coisas em **quatro distâncias**: perto da lente (capim, concha), no meio (gente, objetos), no fundo (árvore, farol, cerca, carros) e longe (serras em camadas, mar, sol). Algo sempre se mexe sozinho: gaivotas, barco, ondas, bandeirolas.

## 4. Roteiro

- **Plantar e colher:** 2 ou mais objetos do começo voltam no fim (carro novo e chave).
- O perigo aparece **antes** de agir: as caixas já ficam ao lado da baleia durante a contagem.
- Tempo passando com o mesmo quadro (DIA 1, 2, 3) e contador na tela (metros, dias, caixas).
- Última imagem é piada visual, sem explicar.

## 5. Destruição com drama

Pausa antes → clarão curto (até 3 quadros) → a coisa **se quebra de verdade**, não só achata → peças em tempos diferentes (tampa voa, porta vem para a lente, vidro espalha, roda foge) → vapor → **uma peça cai atrasada**, cerca de 2 s depois, no silêncio → rosto de quem perdeu.

## 6. Peças prontas em `modelos/baleia3`

| Peça | O que faz |
|---|---|
| `ceu_ouro`, `pinheiro`, `farol`, `gaivotas_ceu`, `praia3`, `mapa3` | luz e cenário cheio |
| `rastilho`, `uf`, `polvora`, `faisca` | pavio queimando com luz |
| `vinte`, `dinamite`, `detonador`, `eng3` | caixas e o homem que aperta |
| `voo3`, `naco` | pedaço que voa e pousa |
| `carro_quebra` | carro destruído em etapas |
| `c_pavio`, `c_bum3`, `c_voo3` | cenas completas |
| `buzina_`, `vidro_`, `placa_` | sons do estrago |

Copie a técnica e troque o desenho: cada história tem lugar, cor e objeto próprios.

## 7. Conferir antes de mostrar

- [ ] Todo mundo com pés ou patas aparecendo, em cima das coisas e não dentro.
- [ ] A ação que dá nome à cena aparece acontecendo.
- [ ] O perigo e o caminho até ele estão visíveis.
- [ ] Nenhum clarão esconde o estrago.
- [ ] A luz tem fonte e o fundo tem quatro distâncias.
- [ ] Folha com 1 quadro a cada 4 do rascunho inteiro, olhada de ponta a ponta.
