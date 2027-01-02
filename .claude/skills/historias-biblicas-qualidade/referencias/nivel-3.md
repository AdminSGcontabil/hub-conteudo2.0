# Nível 3: trailer de suspense (referência enviada em 28/12/2026)

**Situação: RECUSADO pelo usuário em 28/12/2026 ("Volte para o modelo anterior").** O padrão é o nível 2, inclusive na abertura. Só use isto se ele pedir. Medido quadro a quadro num trailer de desenho animado de 20,2 s (24 q/s). Copie a técnica; nunca os personagens, o vilão, a marca ou as frases daquela série. O vídeo não fica no repositório.

## O que foi medido
| Item | Referência | Usar |
|---|---|---|
| Abertura | 4,5 s sem corte: personagem pequeno corre no escuro e a câmera recua até mostrar que ele está em cima do vilão | `tela2d` com `monstro` |
| Revelação | um olho, o outro, o sorriso; a boca abre aos 4,0 s; mergulho e tela branca aos 4,7 s | mesma ordem, um som por etapa |
| Texto | uma frase parada no alto só na abertura; depois nenhuma | `salta` com `fixo: true` |
| Montagem | de 4,7 a 17,5 s: quase todo plano dura 0,5 s; cerca de 25 planos | 0,45 a 0,55 s; respiro de 0,9 s a cada 4 ou 5 |
| Câmera | parada em 47% dos quadros: quem se move é o personagem | deriva leve; o corte dá o ritmo |
| Cor | cada plano com uma cor só (azul, roxo, verde, laranja, branco) | `fundo: [brilho, cor, mono]` + `luzes` |
| Luz | fio claro no contorno do personagem | `contra: { cor, x, y }` no ator |
| Cenário | pintado, com traço | `ferramentas/pintar.py` |
| Virada | 16 a 17,5 s: planos claros e engraçados | 4 planos de dia com o elenco de deboche |
| Fim | personagem na ponta do pé no preto | silêncio, olhos abrem atrás, pergunta na tela |
| Som | grave dominante, sem locução identificada na medição | `tambor`, `subida`, `coracao`, `susto`, `rugido`, `notas`; `som.py --clima tenso --musica-db -6` |

## Peças
`motor/trailer.js`: `monstro` (olhos, boca, pupila), `dorsoY` (apoio dos pés), `riscos`, `penumbra`, `veu2`, `contraluz`. No plano: `tela2d(c, W, H, ctx)` e `so2d: true` (sem cena 3D, desenha rápido). Exemplo: `canal/roteiros/nivel-3-trailer/historia.js`.

## Ganchos desta referência
1. **O chão é o perigo:** a pessoa foge sem saber que está em cima dele.
2. **Objeto sem explicação:** 0,5 s de cada pista (moedas, coroa, lagarta); quem conhece a história reconhece, quem não conhece pergunta.
3. **Medo e depois deboche:** o clima vira nos últimos 4 s.

## Limites
- Não usar "sem IA" como gancho: a voz do canal é sintética, então seria falso.
- Deus nunca é a criatura nem o susto. A criatura é bicho ou perigo do próprio texto, e o que for inventado vai na descrição.
- Sem narração, o vídeo não ensina: usar como trailer ou abertura e contar a história em seguida.
