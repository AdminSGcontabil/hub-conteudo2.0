# Direção: câmera, luz e atuação

## Números de referência
Medidos em três vídeos do gênero (64 a 75 s, 720x1280, 30 fps), por detecção automática de corte. São aproximados: a detecção não vê corte suave e pode contar clarão como corte.
- De 8 a 31 mudanças bruscas por vídeo. Existem dois ritmos que funcionam: **muitos cortes** (um a cada 2-3 s) e **poucos cortes com câmera viajando** entre ambientes.
- Legenda: uma palavra, maiúscula, branca com contorno escuro, a uns 70% da altura. Outra cor para fala de personagem ou palavra-chave.
- Volume entre -13,9 e -15,4 LUFS.

## Planos
- Um plano por frase; frase longa ganha dois. Quadro 0 já é a imagem do gancho, nunca tela preta nem título.
- Varie o tamanho. Sequência segura: detalhe → geral → médio → detalhe do objeto → rosto → geral.
- O plano revela a informação **na palavra**. "O sino tocou": o sino mexe em "sino", não antes.
- Continue o movimento quando o lugar é o mesmo. Corte ao mudar lugar ou tempo; `clarao: true` marca salto de tempo.

## Câmera
**Câmera nunca fica parada:** sem outra intenção, avanço lento do início ao fim do plano.

| Intenção | Movimento |
|---|---|
| Tensão, descoberta | aproxima devagar |
| Solidão, escala | afasta e revela |
| Susto, impacto | `tremor` na palavra (força 0,4 a 1) |
| Algo errado | `giro` de 0,03 a 0,08 |
| Explicar um lugar | maquete em corte: remova a parede da frente e desça de um andar ao outro |

- Quadro vertical é estreito. Com fov 40 e câmera a 4 m, cabem uns ±0,8 m na horizontal. Encene em **profundidade**, um atrás do outro.
- Deixe rosto e ação acima de 65% da altura; a faixa da legenda fica livre de detalhe importante.
- `desfoque` 0,3 a 0,6 em plano médio e fechado; zero em plano geral.

## Luz conta a hora e o humor
Dia neutro para normalidade, dourado para calor ou ironia, azul-noite para mistério, laranja contra escuro para túnel e fogueira. Mude a luz quando a história muda. Sempre uma fonte com direção clara. Em cena escura, clareie `cartao` para o rosto continuar legível.

## Atuação
- Gesto em três tempos: prepara, passa do ponto, assenta (`mola`).
- A reação começa de 0 a 3 quadros antes da palavra que ilustra, nunca depois.
- Um rosto por ideia, e ele muda **na palavra**. Rosto parado por mais de 2 s é defeito.
- Duas pessoas em cena: quem não fala reage.
- Olhos vão antes do corpo: `olhar` muda uns 0,15 s antes de `virar`.
- Objeto importante na mão, grande e de cor diferente do corpo.

## Cenário
- Cada um precisa de chão com textura, fundo com profundidade e 3 objetos que contam quem vive ali.
- Paleta de 3 cores por cenário. O protagonista usa a cor que não aparece no fundo.
- Em cerca de 1 a cada 3 planos, ponha um objeto reconhecível em primeiro plano (galho, coluna, lança), sem tapar a ação.
- A névoa tem a cor do horizonte.
- Sempre algo se move: água, chama, poeira, cortina, nuvem.
