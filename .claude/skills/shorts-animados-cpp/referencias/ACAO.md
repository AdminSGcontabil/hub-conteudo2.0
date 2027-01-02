# Ação: primeira pessoa, destruição, multidão, água e grito

Aprovado pelo dono em 26/12/2026 ("perfeito, essa vai ser nossa skill"), no teste 6 do navio (27 s). **É o padrão mais novo e manda sobre todos os outros arquivos.** Modelo pronto: `modelos/navio`. Folha de imagens: `acao.jpg`. Nasceu da leitura de 4 Shorts (Ricks Clips e Celyxi): usamos o princípio, com os nossos bonecos, nunca o roteiro, personagem ou cenário deles.

## 1. Câmera

1. **Primeira pessoa só nos momentos mais importantes**, por poucos segundos (no modelo: a explosão e a hélice). No resto, câmera inteligente que muda a cada take conforme o assunto. Palavras dele: "nao vamos fica so na camera de primeira pessoa".
2. Em primeira pessoa, sempre: as duas mãos na tela, um objeto da história na mão, tremor que cresce com o medo, uma olhada rápida para a saída, e o corpo indo junto (pular, cair, entrar na água) **sem corte**. Depois volta a câmera normal.
3. Repertório do modelo: rente à água com o perigo em primeiro plano; olhos dela; de fora do navio e mergulho até o rombo; recuando na frente de quem corre; de lado acompanhando a queda do bote; debaixo d'água; à tona, com gotas na lente.

## 2. A sequência não pula etapa

Cobrança dele: mostrar **como** ela chegou e **como** quebrou. Ordem do modelo:
perigo → golpe → estrago → fuga da heroína no meio dos outros → ela entra no bote → alívio falso → o perigo volta (primeira pessoa) → pula → a quebra acontece na tela → afunda → luta → se salva → o desastre termina no fundo do quadro.

Regra: a heroína aparece em **todas** as etapas, reconhecível (roupa, cabelo, objeto). Nada importante acontece fora da tela.

## 3. Destruição

- A coisa **abre**: casco com rombo de borda torta, chapas que dobram uma de cada vez, interior visível (pisos, canos, camas, lâmpada balançando), fogo dentro, objetos caindo de lá.
- Em degraus: segura, estala, cede, abre mais. O mastro tomba junto.
- A câmera chega perto do rombo. O que quebra ao meio vira **duas metades** que voam, mais as lascas.
- O estrago continua no fundo das cenas seguintes (o navio afunda enquanto ela nada).

## 4. Multidão

- 10 ou mais pessoas, tipos diferentes, cada uma com jeito próprio de correr e um objeto engraçado (muleta, panela, boia). Nunca dois vizinhos com o mesmo gesto.
- Explosões atrás em sequência, vindo na direção de quem corre.
- Gente em pânico também no fundo das outras cenas.

## 5. Pessoa na água

- **Molhada:** cabelo colado no rosto e nas costas, roupa mais escura, gotas escorrendo e pingando do queixo, brilho na pele.
- **Nada de verdade:** braços alternados, sobe e desce, afunda por um instante, engole água, agarra algo, tosse.
- Espuma e anéis na linha d'água, respingo em cada braçada, gotas na lente. Debaixo d'água: cabelo flutuando, bolhas, raios de luz, pedaços afundando.

## 6. Som

- **Grito é gravação humana** (`vozes/`), nunca sintetizado: ele achou o sintético robótico, com eco e bugado. Sem reverberação (`SECO`), tom mudado no máximo 12 %, sem repetir o mesmo grito em seguida.
- Debaixo d'água **nenhuma voz**: só grave, bolha e coração.
- Antes do golpe em primeira pessoa: coração que acelera. Explosão: gravação + camada feita em código.
- Música: `M.musica(30, 0)` conta em **segundos**. Com 15, a música acaba na metade.
- Claude não ouve o resultado: mede e avisa. Quem confere com fone é ele.

## 7. Luz e cenário mais reais

Água com onda, espuma e reflexo do céu (`agua4`, `mar4`); madeira, metal e ferrugem com textura; sol baixo; janelas acesas; clarão que ilumina o que está em volta (`clarao_luz`).

## 8. Fato e exagero

O exagero visual pode; a narração nunca o conta como fato. Anote o que é licença em `fontes.md` e avise o dono.

## 9. Peças prontas em `modelos/navio`

| Peça | O que faz |
|---|---|
| `navio(m, mv, qb)` | navio inteiro; de `qb` em diante, quebra (rombo, chapas, proa cedendo) |
| `cede`, `proa_`, `rombo` | tempo da quebra, lugar da proa, forma do buraco |
| `bote(..., meio)` | bote inteiro (0) ou metade (−1, 1) |
| `mina`, `destroco`, `clarao_luz`, `mar4`, `ceu4` | perigo, peça que voa, clarão, mar e céu |
| `explosao`, `labareda`, `espirro` | bola de fogo com fumaça, fogo que continua, água que pula |
| `braco_px`, `escova_px`, `caneca_px` | mãos e objetos em primeira pessoa |
| `correria(q0, q1, jeito, semente)` | braços de quem corre: 5 jeitos |
| `boia_`, `muleta_`, `panela_`, `escova_seca` | objetos na mão |
| `cabelo_colado`, `cabelo_solto`, `escorre` | cabelo molhado, cabelo debaixo d'água, gotas no rosto |
| `linha_dagua`, `gotas_lente` | espuma no corpo, gotas na lente |
| `c_B`, `c_C`, `c_K`, `c_L`, `c_P`, `c_S`, `c_E` | primeira pessoa, rombo, corredor, bote descendo, hélice, debaixo d'água, à tona |
| `voz_`, `turba`, `corre_`, `engasgo`, `tosse`, `coracao_` | sons |

Copie a técnica e troque o desenho: cada história tem lugar, cor, elenco e objeto próprios.

## 10. Cuidados do motor

- Emblema da cruz vermelha é protegido: navio-hospital vai sem ele.
- Câmera abaixo do chão ou da água: `k.chao = -30`.
- Mudou qualquer `.hpp`, o rascunho refaz tudo. Só uma cena: `rascunho PASTA --so S`. Um render por vez.
- Rascunho de 27 s: cerca de 40 min em 2 núcleos.
- Membro que some atrás de objeto (mãos na tábua): desenhe por cima com `Q.pinta` e esconda o braço original.
