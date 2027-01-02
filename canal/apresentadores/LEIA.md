# Elenco do canal

**Regra do usuário (24/12/2026):** a Zefa entra só nos vídeos que combinam com ela. Os outros temas usam um personagem que combine com o assunto, ou a Cida, que serve para qualquer um. Nem todo vídeo precisa de apresentador.

**Estilo novo (24/12/2026):** os desenhos daqui são do estilo antigo. Nos vídeos bíblicos, cada um precisa ser redesenhado no padrão chapado e aprovado antes (skill `historias-biblicas-qualidade`). A Zefa passa a usar lacinho vermelho.

| Personagem | Quem é | Use em | Arquivo |
|---|---|---|---|
| **Cida** (geral) | arqueóloga curiosa, de lupa | qualquer tema, fontes, arqueologia, assunto sério | `elenco-tematico.js` |
| **Zefa** | jumenta teimosa, humor seco | bichos, Balaão, presépio, viagens, burrice humana | `apresentadores.js` |
| **Jejum** | leão da cova de Daniel, de babador e prato vazio | reis, impérios, prisões, coragem | `elenco-tematico.js` |
| **Breu** | corvo de lampião | noite, sonhos, profetas, mistério (Noé, Elias) | `elenco-tematico.js` |
| **Bocão** | peixe grande com um barco na cabeça | mar, Jonas, dilúvio, viagens de barco | `elenco-tematico.js` |
| Seu Tinta | escriba antigo | leis, cartas, como o texto chegou até nós | `apresentadores.js` |
| Botija | vaso quebrado e colado | achados, manuscritos, cotidiano | `apresentadores.js` |

- Um apresentador por vídeo. Outro só como participação curta.
- Tema com morte, abuso ou luto: Cida, ou nenhum. Nada de bicho engraçado.
- Leão, corvo e peixe aparecem na Bíblia, mas nome, fala e jeito são invenção nossa. O texto de Jonas diz "grande peixe", não baleia.
- Texto adulto e humor seco em todos.

**Vozes:** Zefa é Joana Teixeira (Magnific, `voiceId` 945, `source` catalog, modelo `eleven_v4`). Os demais ainda não têm voz: escolha com o usuário e registre aqui.

**Uso técnico:** copie os dois arquivos para a pasta do vídeo e importe no `elenco`. Poses: `rosto` (neutro, feliz, rindo, esperto, susto, raiva, triste, tedio), `olhar`, `fala`, `maoE`, `maoD`, `dedo`, `cabeca`, `anda`, `passo`, `rabo`, `itemD` (`rolo`; nos temáticos também `lupa` e `lampiao`) e, no Jejum, `itemE: 'prato'`. A colega de quatro patas (`burra`) está em `canal/roteiros/jumenta-de-balaao/historia.js`.
