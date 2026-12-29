# Linguagem nova: emoção, vício e riso

Vale do episódio 3 em diante. Nasceu da leitura de 3 Shorts escolhidos pelo dono do canal (25/12/2026). Pegamos o princípio, nunca o personagem, o cenário, a frase ou a piada deles.

## As 7 regras, por ordem de peso

1. **O objeto tem arco.** Escolha UM objeto (dinamite, corda, carro) e mostre ele mudando de estado 3 vezes ou mais. Quem assiste sabe do perigo antes do personagem.
2. **Alguém debocha cedo e paga no fim.** Plante até os 10 s, cobre nos últimos 5 s. O final é uma volta, não um resumo.
3. **Plano que viaja.** 14 a 18 planos em 1:10 (4 a 6 s cada), com 2 a 4 paradas: rosto, objeto, reação. Cada parada chega na palavra forte.
4. **A emoção vira dentro do plano.** Confiança que vira dúvida, alívio que vira choque. Segure a cara nova por 15 quadros.
5. **Uma piada visual a cada 8 s.** Exagero de corpo, cor ou tamanho, sempre mostrando o fato. Quem está atrás reage.
6. **Pare no pior momento.** Perto dos 60 a 68 % do tempo, congele a tensão e explique o porquê em 8 a 12 s com um objeto do dia a dia. Depois devolva a queda.
7. **Um respiro.** Um momento quieto antes do golpe: 10 a 20 quadros sem música. O silêncio faz o riso e o susto.

Relógio ajuda: contagem, altura, dias ou caixas que diminuem ou crescem na tela.

## Troca de cena

- Mesmo assunto: não corte. Use `viagem(...)`.
- Passou o tempo no mesmo lugar: `"funde"` (16 quadros).
- Mudou o lugar: `"chicote"` (câmera varre borrada) ou `"corte"` (seco, no golpe).
- Objeto na lente (`poste`, `coluna`...): no máximo 3 por vídeo. Dois seguidos, nunca.

```cpp
k.cam = viagem(q0, q1, {{0, ROSTO, 1.75, 12}, {56, BALEIA, 15, 13, 1.7}, {100, DINAMITE, 2.3, 4, .55}, {146, OUTRO, 1.75, -20}});
//                       quadro, ponto, distancia, volta em graus, altura, quadros parada, lente
k.fo = foco(k.cam);  k.ab = [](double) { return 4.5; };     // foco acompanha; 4.5 deixa o fundo legivel
```

Deixe 24 quadros ou mais entre paradas e confira na prova o quadro do MEIO de cada viagem: ninguém pode tapar a lente.

## Conferir antes do rascunho

- [ ] O objeto do perigo aparece até o segundo 2?
- [ ] Quem debocha paga no fim?
- [ ] Há 14 a 18 planos e no máximo 3 objetos na lente?
- [ ] Em cada plano, a cara do fim é diferente da cara do começo?
- [ ] Dá para entender a história sem som?
- [ ] O fato continua com duas fontes e o carimbo FATO aparece 1 vez?

Exemplos prontos: `modelos/baleia3` (padrão atual, 19,5 s) e `modelos/baleia` (primeiro teste, 15 s).
