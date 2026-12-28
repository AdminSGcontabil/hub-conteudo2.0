# Nível 2: padrão pedido pelo usuário em 28/12/2026

Medido quadro a quadro em dois shorts enviados pelo usuário (49,7 s e 63,3 s, 30 q/s). Pedido: igualar câmera, personagem, fundo, gráfico, gancho e estrutura, **no formato bíblico**. Vale mais que o cenário por foto. Copie a técnica; nunca o apresentador, a marca, o bordão, as frases ou os desenhos daquele canal. Os vídeos não ficam no repositório.

## O que foi medido
| Item | Referência | Usar |
|---|---|---|
| Corte | cerca de 30 a 35 planos por vídeo; 0,5 a 3,5 s, em geral 1 a 2 s | 1 plano a cada 1,5 s |
| Quadro parado | 1% a 4% dos quadros | câmera nunca para |
| Chegada da câmera | corre no primeiro terço do plano, depois só deriva | `curva: chegada` |
| Zoom dentro do plano | 5% a 30%, para dentro ou para fora | variar o sentido |
| Transição | corte seco; chicote horizontal de ~10 quadros ao trocar de lugar | `entra: 'chicote'` ou `'chicote-esq'` |
| Fala | cerca de 2 palavras por segundo; frase de 2 a 5 palavras | 90 a 110 palavras em 45 a 50 s |
| Legenda | 1 a 3 palavras, com pontuação, a 70% da altura | `legenda: { modo: 'curta', y: .705 }` |
| Palavra que salta | quase um plano sim, um não: som, número ou lugar | `salta: [{ em, txt, cor, giro }]` |
| Reação | rosto ou gesto troca a cada 0,3 a 0,6 s | `atuar(dt, [[0, pose], [.4, pose]])` |

## Peças (motor de `../../shorts-animados-3d/motor/`)
- **`mundo3d.js`**: `chao`, `gramado`, `ceu3d`, `colinas`, `oliveira`, `casaJudeia`, `cidadeNoMorro`, `muroPedra`, `feixe3d`, `pedrinhas`, `poeira`, `petalas`; texturas em `CHAO`. Sem crédito.
- **`vivo.js`**: `pessoa` (perna com joelho, mão com dedos, túnica curta), rostos novos `grito`, `choro`, `tonto`, `tinta: azul|verde|vermelho`, `suor`; `atuar`; `bracoPov` (mão de quem assiste). Ator aceita `tomba` (deitar ou cair).
- **`motor.js`**: `salta` (com `carimbo: true` vira selo), `sinais` presos ao mundo (`!`, `♪`, `balao`, `pensa`), `entra`, `curva`.
- **Novos em `mundo3d.js`**: `rocha`, `tenda`, `fogos` (`.treme(t)`), `estrelas`, `facho` (`.liga(x, z, força)`: presença de Deus, sem figura). **Em `chapado.js`**: `espada`, `ferrao(ang)`, `queixada(ang)`, `chifre` (soprado, dentro de `chapeu`), `sacola`. **Em `vivo.js`**: `gordo`.
- `sinais` aceita `bola: true` (número em círculo) e `txt` pode ser função do tempo (contador: 0 a 600, 32.000 a 300). Som novo: `chifre` (`tom`).
- Multidão barata: `cartaz(ficha, pose)` repetido em fileiras. O mesmo ator repetido num plano ganha cópia sozinho.
- **Limite do desenho**: a prancheta tem 600 de largura; objeto comprido na horizontal é cortado na borda. Incline menos ou use um ator só para o objeto (`haste` em quatro-herois).
- Exemplos que funcionam: `canal/roteiros/nivel-2-prova/historia.js` e, completo, `canal/roteiros/quatro-herois/historia.js`.

## Enquadramento
Personagem de 30% a 45% da altura, pés perto da legenda, muito céu em cima para a palavra que salta. Câmera a 4-5 m, fov 52-56; close a 2-3 m, fov 43-47. Um objeto desfocado perto da lente e profundidade atrás (`desfoque` .35 a .75). Cenário com 3 camadas: objeto, casas e árvores a 6-15 m, morro. Tela vertical é estreita: o que importa fica entre x -1,3 e +1,3.

## Estruturas de história (alternar, nunca repetir duas seguidas)
1. **Placar:** 3 ou 4 pessoas, cada uma com um absurdo em 1 s; "só uma ganhou"; pergunta qual; conta uma por uma; vira; resposta; pergunta final.
2. **Contradição:** alguém faz algo pequeno; o mundo reage de um jeito e a cidade do jeito oposto; "por quê?"; conta; "só tem um detalhe"; o absurdo; pergunta com duas opções na tela.

Regras comuns: a resposta prometida nos primeiros 10 s só chega depois de 70% do vídeo; um "só que" a cada 10 a 15 s; pergunta final com lado A e lado B numerados; última imagem com uma piada visual depois da fala.

## No formato bíblico
- Todo fato do placar ou da contradição está no texto e tem versículo no roteiro. O selo na tela é o versículo (`carimbo`), não um bordão.
- Morte, luto e juízo: sem palavra que salta engraçada, sem corpo, luz de luto e música cortada.
- Deus e Jesus nunca viram piada nem concorrente de placar.
- Fala inventada na tela ("LEVA!") só como som ou reação, nunca como citação bíblica.
