# Voz e som

## Voz
Pergunte uma vez qual o usuário prefere:
1. **A própria voz.** Um arquivo por frase (`trechos/01.wav`, `02.wav`...) ou tudo num arquivo só. Celular num quarto com cortina e roupa serve.
2. **Voz sintética** por conector ou conta dele (ElevenLabs ou outra). Costuma ser paga: diga o custo antes. Gere **uma frase por arquivo**, com a mesma voz e os mesmos ajustes. Para clonar voz, só a do próprio usuário ou com autorização.
3. **Rascunho grátis** (`espeak-ng -v pt-br -s 165 -w trechos/01.wav "..."`). Robótica: serve para testar tempo, não para publicar.

Um áudio por frase dá fronteira de frase exata, e trocar uma frase não mexe nas outras. Dentro da frase, a palavra é estimada pelas sílabas. Com `faster-whisper` ou com o alinhamento da ElevenLabs ou da Magnific (`audio_timing_get`, salvo como `{"words": [...]}`), o tempo é por palavra; nesse caso gere a narração inteira de uma vez, que soa mais natural. `--alinhamento` funciona até sem `--voz`, para animar antes de o áudio chegar. Se `tempos.py` avisar que os tempos são aproximados, não prometa sincronia exata.

`som.py` iguala o nível da voz e nunca muda sua velocidade. Acelerou ou regravou a voz? Rode `tempos.py`, a folha, o render e `som.py` de novo.

## Efeitos
Declare em `sons` da história, sempre ancorados: `{ t: T.palavra(6,'sino'), som: 'sino', db: -7 }`.

`whoosh impacto clique sino ting passo rangido explosao pop ronco virada cadeado vento mar grilos metralha motor correria emu mugido zurro galo fogo` e `corta-musica` (silencia a trilha por `dura` segundos).

- Toda ação visível tem som. Passagem rápida de câmera: `whoosh`. Objeto que surge: `pop`.
- Ambiente (`mar`, `grilos`, `vento`, `fogo`) entre -13 e -18 dB, com `dura`.
- Corte a música um instante antes da virada. O silêncio vende a surpresa.
- Efeito forte não cai em cima de palavra importante.

## Música
`--clima misterio|alegre|tenso` sintetiza uma trilha simples, livre de direitos. `--musica arquivo.mp3` usa a do usuário: confirme que ele tem licença. A trilha fica 13 dB abaixo da voz.
