# Revisão

Dê nota de 0 a 10 a cada plano na folha. Abaixo de 8, corrija antes de mostrar.

## Por plano
- [ ] Sem som e sem legenda, dá para entender o que acontece?
- [ ] O rosto está inteiro, legível e com a emoção certa?
- [ ] Nada cortado sem querer, objeto atravessado ou pé flutuando?
- [ ] A legenda não cobre rosto nem o objeto da vez?
- [ ] Personagem se destaca do fundo em cor e claridade?
- [ ] O começo e o fim do plano são diferentes? Se são iguais, falta movimento.
- [ ] É diferente do plano anterior em tamanho ou ângulo?

## Vídeo inteiro
- [ ] O primeiro quadro funciona como capa?
- [ ] O último quadro emenda no primeiro?
- [ ] O mesmo personagem tem a mesma ficha em tudo?
- [ ] `finalizar.sh` não acusou `freeze` nem `black` sem intenção, e ficou perto de -14 LUFS?
- [ ] A última fala termina inteira e a imagem segura um respiro antes do fim?
- [ ] Nenhum objeto dá margem a confusão sobre o que é?
- [ ] Capa lida em 150 px, com título fora dos rostos?
- [ ] Gesto e palavra batem? Confira com `render.mjs quadros` nos quadros da palavra (segundos × 30).

## "Não gostei" → ajuste
| O usuário diz | Mexa em |
|---|---|
| Parado, sem graça | câmera, gesto na palavra, mais cortes |
| Confuso | um assunto por plano; aproxime do objeto |
| Escuro | `ambiente`, `cartao` |
| Feio, vazio | textura, 3 objetos, fundo com profundidade |
| Rápido demais | `--pausa 0.4` em `tempos.py`, menos palavras |
| Voz robótica | trocar a voz; o restante se reajusta |
| Não prende | reescrever o gancho, não a animação |
