# Emoções do Mentireal (48)

`atua("conferido", caminho, {{0, "desconfiado"}, {40, "chocado"}}, q0, q1, Op().U(.60), gestos_extras)` liga tudo: olho, pupila, pálpebra, sobrancelha, nariz, boca, cabeça, mãos, tronco e efeito vivo. `emo("nome")` devolve só o rosto (bichos e figurantes).

![emoções](emocoes.jpg)


**Alegria**

| Emoção | Efeito vivo | Câmera sugerida |
|---|---|---|
| `alegre` | corado | `aproxima` |
| `gargalhada` | lagrima_riso, ri | `gira` |
| `empolgado` | brilhos, pulsa | `gigante` |
| `orgulhoso` | nariz | `gigante` |
| `aliviado` | suor | `afasta` |
| `brincalhao` | lingua | `aproxima` |
| `grato` | corado | `cumplice` |
| `calmo` | só rosto e corpo | `orbita` |

**Amor**

| Emoção | Efeito vivo | Câmera sugerida |
|---|---|---|
| `apaixonado` | olhos_coracao, coracoes, corado | `orbita` |
| `encantado` | brilho_olho, corado, brilhos | `aproxima` |
| `carinhoso` | corado, coracoes | `cumplice` |
| `timido` | corado, nariz | `cumplice` |
| `saudade` | lagrima | `afasta` |

**Tristeza**

| Emoção | Efeito vivo | Câmera sugerida |
|---|---|---|
| `triste` | só rosto e corpo | `pequeno` |
| `chorando` | choro, nariz_vermelho, soluca | `aproxima` |
| `desesperado` | choro, treme | `mergulho` |
| `decepcionado` | ruga | `afasta` |
| `culpado` | suor, nariz | `pequeno` |
| `pidao` | brilho_olho, nariz | `pequeno` |

**Raiva**

| Emoção | Efeito vivo | Câmera sugerida |
|---|---|---|
| `irritado` | nariz | `aproxima` |
| `bravo` | veia, nariz_bufa | `aproxima` |
| `furioso` | rubro, vapor, veia, treme | `gigante` |
| `indignado` | nariz | `afasta` |
| `ciumento` | nariz_bufa | `orbita` |

**Medo**

| Emoção | Efeito vivo | Câmera sugerida |
|---|---|---|
| `preocupado` | ruga, suor | `aproxima` |
| `nervoso` | suor, suor2, treme | `cumplice` |
| `com_medo` | testa_azul, treme | `pequeno` |
| `panico` | testa_azul, suor, treme | `vertigem` |

**Surpresa**

| Emoção | Efeito vivo | Câmera sugerida |
|---|---|---|
| `surpreso` | exclama | `aproxima` |
| `chocado` | exclama, testa_azul | `vertigem` |
| `maravilhado` | brilhos, brilho_olho | `revela` |

**Nojo e desprezo**

| Emoção | Efeito vivo | Câmera sugerida |
|---|---|---|
| `nojo` | verde, nariz_franzido, lingua | `afasta` |
| `desprezo` | nariz_franzido | `gigante` |
| `ironico` | só rosto e corpo | `cumplice` |

**Pensamento**

| Emoção | Efeito vivo | Câmera sugerida |
|---|---|---|
| `confuso` | interroga | `orbita` |
| `desconfiado` | nariz | `aproxima` |
| `pensativo` | reticencias | `orbita` |
| `curioso` | só rosto e corpo | `aproxima` |
| `teve_ideia` | lampada | `aproxima` |
| `determinado` | nariz_bufa | `gigante` |
| `malandro` | nariz | `cumplice` |

**Corpo**

| Emoção | Efeito vivo | Câmera sugerida |
|---|---|---|
| `cansado` | olheira, suor | `pequeno` |
| `com_sono` | zzz, cochila, olheira | `cumplice` |
| `entediado` | olheira | `afasta` |
| `com_dor` | lagrima_riso, nariz_franzido, treme | `tranco` |
| `tonto` | espiral, estrelas, balanca | `gira` |
| `com_frio` | frio, nariz_vermelho, treme | `pequeno` |
| `envergonhado` | corado, suor, nariz | `afasta` |

## Como atuar

- Troque de emoção no quadro da palavra, nunca no meio do silêncio. Uma emoção dura de 20 a 60 quadros.
- Vá por contraste: `calmo` antes de `chocado`, `orgulhoso` antes de `envergonhado`. Duas parecidas seguidas não se leem.
- Quem ouve também atua: ponha uma reação diferente em cada pessoa da cena.
- Viseira, chapéu de aba e bigode tapam sobrancelha e boca. Com eles, câmera na altura do rosto ou acima.
- Emoção nova: copie a linha mais parecida em `cpp/emocoes.hpp` e mude olho (`o`), boca (`b`), sobrancelha (`s`), olhar (`g`), pupila (`pu`) e corpo.
