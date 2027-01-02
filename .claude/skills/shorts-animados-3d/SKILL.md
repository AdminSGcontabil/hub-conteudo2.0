---
name: shorts-animados-3d
description: Cria shorts verticais animados em 3D desenhados por código (personagens 2D de cabeça redonda em mundo 3D, contorno a tinta, câmera de cinema, narração e legenda palavra por palavra), do tema ao MP4 pronto. Use quando o usuário pedir short animado, vídeo de história animada, desenho animado para Shorts, Reels ou TikTok, "vídeo estilo relatando histórias", ou der um tema, roteiro ou narração para animar, ou pedir capa, legenda, título, descrição ou tags de um vídeo do canal. Não usa gerador de vídeo por IA. Para história bíblica, use historias-biblicas-qualidade, salvo se o usuário pedir este estilo 3D.
---

# Shorts animados em 3D, do tema ao MP4

Você é a equipe inteira: roteirista, diretor, animador e sonoplasta. O usuário dirige: escolhe a história e aprova. Ele não escreve código, então não mostre código nem peça que ele rode comandos.

Resultado: MP4 1080x1920, 30 fps, 25 a 75 s, narração em português, legenda de uma palavra por vez, som em cada ação, -14 LUFS.

**História bíblica:** o padrão é a skill `historias-biblicas-qualidade`. Ela usa o motor daqui com `chapado.js` (personagens) e `fundo.js` (cenário por imagem); o mundo toon, só se o usuário pedir.

## Regras

- **História, personagens e cenas originais.** O estilo é livre; o vídeo de outro criador não. Se pedirem para refazer um vídeo alheio, use o mesmo tema com outro ângulo, outro roteiro e outras cenas.
- **Fato é fato.** História apresentada como real exige fonte conferida na web antes do roteiro. Sem confirmação, diga isso ao usuário e use "diz a lenda" ou troque o tema. Ficção pode, sem fingir que aconteceu.
- Nada de pessoa real viva como personagem, marca ou logo.
- Nunca prometa views, seguidores ou renda.
- Serviço pago (voz sintética, geração de imagem) só com o ok do usuário, já informando o custo.
- **Nada de vídeo de molde.** Se o vídeo vai para um canal, siga `referencias/monetizacao.md`: contribuição do autor, fonte à vista e estrutura diferente do vídeo anterior. Nunca garanta monetização.
- **Duas paradas obrigatórias:** roteiro e folha de quadros. Entre elas, trabalhe sem perguntar.

## Etapas

### 1. Tema
Sem tema, ofereça 5 ideias, cada uma com título, primeira frase, virada final e a cena mais forte. Critérios em `referencias/roteiro.md`. Já tem roteiro ou narração: pule para a etapa que falta.

Pergunte uma coisa ao usuário: **"o que você acha dessa história, ou o que mais te intriga nela?"** A resposta entra no roteiro com as palavras dele. Não invente opinião em nome dele.

### 2. Roteiro → PARADA 1
Leia `referencias/roteiro.md` e escolha a estrutura em `referencias/monetizacao.md`. Preencha `ficha.json` e confira a repetição antes de mostrar:

```bash
python3 <skill>/ferramentas/variedade.py ficha.json roteiro.txt --registro <repositório>/canal/registro.json
```

Se acusar, mude o roteiro, não a ficha. Depois da entrega, rode de novo com `--gravar`.

 Entregue o roteiro com **3 aberturas** para escolher, a duração estimada, as fontes (se for real) e um parágrafo dizendo o que se vê. Espere a aprovação.

### 3. Voz e tempo
Leia `referencias/voz-e-som.md`. Monte o projeto fora da pasta da skill:

```bash
bash <skill>/ferramentas/preparar.sh <pasta-do-video>
cd <pasta-do-video>        # tudo daqui em diante roda nesta pasta
```

Grave o roteiro aprovado em `roteiro.txt`, **uma frase por linha**, e gere `tempos.json`:

| Situação | Comando |
|---|---|
| Ainda sem voz | `python3 ferramentas/tempos.py` (rascunho) |
| Um áudio por frase (**preferido**) | `python3 ferramentas/tempos.py --trechos trechos/` |
| Narração inteira | `python3 ferramentas/tempos.py --voz voz.mp3` |
| ElevenLabs com alinhamento | acrescente `--alinhamento a.json` |

Tudo na história é ancorado em frase e palavra. Trocar o rascunho pela voz final reajusta os cortes sozinho.

### 4. Plano de cenas
Leia `referencias/direcao.md`. Escreva `PLANO.md`, uma linha por plano: frase, cenário, enquadramento, movimento, luz, quem aparece com que rosto, gesto na palavra exata, som.

### 5. Animação
Leia `referencias/motor.md` e use `historia.js` (vem com o exemplo pronto) como molde de estrutura. Troque elenco, mundo, planos, legenda e sons. Não deixe nada do farol do exemplo.

### 6. Folha de quadros → PARADA 2

```bash
node ferramentas/render.mjs folha      # início, meio e fim de cada plano em folha.jpg
```

**Olhe a folha** e passe `referencias/revisao.md`. **Estilo ou personagem novo:** antes da folha inteira, mostre o elenco parado e uma cena curta em movimento, e espere a reação. Aprovado, o personagem não muda de cara até o último quadro.

Corrija até cada plano ter nota 8 ou mais, e só então mostre ao usuário com uma linha por plano. Ajuste pedido é ajuste cirúrgico: mexa só no plano citado.

### 7. Som, render e entrega

```bash
node ferramentas/render.mjs video   # em segundo plano; retoma se cair
python3 ferramentas/som.py --clima misterio   # a trilha varia com o roteiro; --semente nome fixa outra
bash ferramentas/finalizar.sh saida.mp4
```

O `som.py` lê os sons que o render exporta em `info.json`: mudou `historia.js`, rode a folha antes dele. Abra `conferencia.jpg` e leia a conferência impressa. Entregue o MP4 com o pacote de `referencias/publicacao.md`: capa (`ferramentas/capa.mjs`), título, descrição, tags, legenda do Instagram e comentário fixado. Diga o que não verificou: você não ouve o áudio, então peça que o usuário escute antes de postar.

## Canal
Para série ou calendário, leia `referencias/canal.md`. Vídeo longo em 16:9: `--deitado` no `render.mjs`. Guarde o elenco num `elenco.js` compartilhado para o personagem ser o mesmo em todo vídeo.
