# Câmera, luz e rosto vivos

Aprovado pelo dono em 27/12/2026 ("Perfeito então colocar as skills novas"), no teste 7. **É o padrão mais novo: vale do episódio 7 em diante e manda sobre os outros arquivos** em câmera, luz e rosto. Roteiro, som, bonecos, capa e identidade não mudaram. Antes e depois: `vivo.jpg`. Modelo pronto: `modelos/maratona` (`cenas7.hpp` e `plano.hpp`). Peças: `cpp/vivo.hpp`.

Pedido dele: câmera melhor, luz do cenário mais viva, sombra de cada pessoa aparecendo, expressão mais realista. Referência: Hickory's Shorts. Só o princípio; bonecos, piadas, histórias e cenários são nossos. O movimento foi criado por nós: só foi possível ver quadros parados do canal.

## 1. Câmera com intenção

Antes ela deslizava sempre na mesma velocidade. Agora: **segura, arranca, chega e assenta.**

- Use `clipe_vivo(nome, q0, q1, chaves, mundo, cena, trancos, mac)`. `mac` é a maciez: 3,4 para golpe e grito; 4,5 no normal; 5,5 para seguir alguém. Sem `mac`, o motor alisa demais.
- Duas chaves quase iguais seguram; duas chaves longe em 5 a 8 quadros arrancam. O arranque cai na palavra forte.
- Cada tomada tem um motivo. Repertório do modelo:

| Movimento | Quando |
|---|---|
| Na frente do rosto e gira até mostrar quem vem atrás (`k.segue`) | perigo que a pessoa não viu |
| Por cima do ombro de quem manda, avança até o rosto de quem pede e vira | conversa, pedido, resposta |
| De baixo, parada, avanço seco no grito, recuo quando o objeto vem na lente | bronca, ameaça |
| Cai junto com o objeto e sai de trás dele até achar o rosto | objeto do perigo |
| Desce com o que cai, sobe com o que derrama, termina no rosto | etapas de uma ação |

- Personagem fora do centro, câmera na altura do peito ou mais baixa, algo desfocado perto da lente (mato, caixote, ombro).
- Nada na frente do rosto no fim da tomada. Confira o último quadro.

## 2. Luz viva e sombra de cada pessoa

- Sol baixo, de lado, um pouco por trás: `SOL_VIVO`, `luz_viva(m)` **depois** de montar o cenário (troca céu e sol) e tons `viva_()`.
- Toda pessoa, bicho e objeto na mão tem sombra comprida no chão. O motor foi corrigido: a sombra sumia quando vinha na direção da lente e virava um risco com sol de lado.
- Cuidado: árvore entre o sol e a cena deixa tudo escuro. Uma mancha de sombra no canto basta; o chão da ação fica no sol.
- De noite ou dentro de casa: mesma ideia, com lua, janela ou lâmpada como fonte visível.

## 3. Rosto vivo

- `vivo("nome", caminho, {{q, "rosto"}, ...}, q0, q1, op, gestos, fala0, fala1)` no lugar de `atua`. Em `historia()`: `ROSTO_VIVO() = desenha_vivo;`.
- Pálpebra, sobrancelha, olhar, boca e cabeça mudam aos poucos, cada um no seu tempo, com piscada, olhar que passeia e boca que segue a voz.
- Rostos prontos: `folgado`, `ouve`, `pavor`, `exausto`, `implora`, `desdem`, `raiva`, `maroto`, `desconfia`, `nojo`, `engole`. Novo rosto: uma linha em `VIVAS()`.
- Menos é mais: olho meio fechado, sobrancelha torta e olhar de lado dizem mais que olho arregalado. Olho branco (`br`) só no susto.
- Efeito de desenho (veia, vapor, testa azul) só no ponto alto. Até 1 por cena.
- Duas ou três mudanças de rosto por tomada, sempre com causa na tela.

## 4. Do episódio 6

- **Plateia:** gente em 3D sentada (`plateia3`, em `modelos/maratona/corrida.hpp`). Desenho plano ele achou "de papel".
- **Bicho que corre para a câmera é desenhado de frente** (`cao_frente`); de lado, só em cena de lado.
- **Som de bicho e de carro é gravação de verdade**, sem eco e sem efeito: `au_a` a `au_f`, `fom_a`, `fom_b` em `vozes/` (domínio público, `licenca_cachorro_buzina.txt`). O mais forte cai na pausa da narração.
- **Narrador sempre em primeiro:** no mínimo 8 dB acima do resto em toda frase (`som` mostra).
- Deitado: `deitado(Q, q, ator, -88)`. Gesto sozinho não deita ninguém.
- Pausa antes da resposta da charada: 0,6 s. Tire a legenda durante o silêncio.
- Pergunta final com número para comentar (1, 2, 3 ou 4).

## 5. Conferir na folha de prova

Sombra de todos no chão; rosto legível no celular; começo e fim da tomada bem diferentes; chão da ação no sol; nada tapando rosto; legenda livre.
