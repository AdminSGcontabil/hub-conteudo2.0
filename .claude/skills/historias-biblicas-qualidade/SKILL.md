---
name: historias-biblicas-qualidade
description: Produzir vídeos verticais animados de histórias bíblicas em alto padrão visual (personagem consistente estilo anime/comic detalhado, cenário rico, câmera em movimento, legenda palavra a palavra, narração e som cinematográficos), do roteiro fiel ao texto bíblico até o pacote de publicação. Use quando o usuário pedir vídeo, roteiro, storyboard, capa ou publicação de história bíblica animada para Shorts/Reels/TikTok.
---

# Histórias Bíblicas — Padrão de Qualidade

Objetivo: cada vídeo deve parecer produção profissional, não imagem parada com zoom.
Referência de nível: animação 2D detalhada estilo anime/comic, personagem com
identidade fixa, cenário com profundidade, luz e sombra marcadas, legenda
palavra a palavra sincronizada e roteiro que prende nos 2 primeiros segundos.

**Neste repositório:** leia antes `referencias/neste-projeto.md` (ferramentas, custos, paradas para aprovação e o que já foi decidido com o usuário).

## Regras que nunca quebram

1. **Fidelidade ao texto.** Contar só o que a passagem diz, em palavras próprias.
   Não inventar detalhe, diálogo, nome ou fato que o texto não traz. Quando algo
   é tradição posterior (ex.: burro no presépio, magos na manjedoura), dizer que
   é tradição — nunca apresentar como texto bíblico. Citar livro e capítulo.
2. **Personagem consistente.** Antes de gerar qualquer cena, criar a ficha do
   personagem (rosto, cabelo, barba, roupa, cores, idade aparente, traço
   marcante) e reutilizar a MESMA descrição literal em todos os prompts.
   Se uma cena mudar o rosto ou a roupa, descartar e refazer.
3. **Nada de cena morta.** Toda cena tem movimento: câmera (push-in, pan,
   parallax entre fundo e personagem), personagem agindo ou reagindo, ou
   elemento do cenário se mexendo (vento, fogo, água, poeira, multidão).
   Zoom lento em imagem parada não conta como animação.
4. **Gancho nos 2 primeiros segundos.** Começar pela pergunta ou pelo momento
   mais estranho/forte da história. Nunca começar com "Era uma vez" ou contexto.
5. **Descrição e legenda curtas, sem link externo e sem invenção.** Só o que o
   vídeo diz, a referência bíblica, um CTA e as hashtags.

## Padrão visual (o nível a atingir)

- Formato vertical 1080x1920 (9:16), 30fps, exportação em alta qualidade.
- Estilo: ilustração 2D detalhada estilo anime/comic, contorno limpo e grosso,
  sombreamento cel-shading com luz direcional forte (rim light dourada),
  cores saturadas mas harmoniosas, fundo azul-marinho/dourado como identidade
  do canal quando a cena permitir.
- Personagem grande no quadro, expressão exagerada e legível em miniatura.
- Cenário detalhado e com profundidade: primeiro plano, personagem, fundo com
  arquitetura/paisagem da época e época certa (roupa, objetos, construções).
  Nada de objeto moderno fora de contexto.
- Composição pensada para celular: assunto centralizado com margem segura,
  nada importante cortado nas bordas nem atrás da interface do app
  (evitar texto nos 15% inferiores e laterais).
- Cada cena é um plano novo: alternar plano aberto, médio, close no rosto,
  detalhe de objeto e reação. Corte a cada 2–4 segundos, no ritmo da narração.

### Especificação gráfica detalhada (obrigatória em toda cena)

O visual alvo é o de animação 2D profissional estilo anime/comic ocidental:
personagem desenhado com traço firme, cenário pintado com detalhe e luz
cinematográfica. Não é stickman, não é 3D, não é foto, não é desenho infantil
simplificado.

- **Traço:** contorno preto limpo, espessura variável (grosso no personagem,
  fino nos detalhes), linhas fechadas, sem rabisco nem traço tremido.
- **Personagem:** proporções heroicas levemente exageradas (ombros largos,
  cabeça um pouco maior que o real), rosto expressivo com olhos grandes e
  sobrancelha marcada, cabelo com mechas desenhadas, roupa com dobras e
  textura do tecido, mãos com dedos corretos.
- **Cor e sombra:** cel-shading em 2–3 tons por superfície, sombra dura e
  direcional, rim light dourada contornando o personagem, cores saturadas
  (azul-marinho, dourado, vermelho, terracota) sem estourar.
- **Cenário:** pintado com o mesmo capricho do personagem — arquitetura da
  época com textura (pedra, madeira, palha), multidão ou elementos ao fundo
  quando a cena pede, céu com nuvens desenhadas, profundidade com
  primeiro plano desfocado ou emoldurando a cena.
- **Luz:** uma fonte de luz clara por cena (sol, tocha, estrela, janela),
  brilho e partículas no ar nos momentos de clímax, contraste alto entre
  personagem e fundo para leitura instantânea em miniatura.
- **Acabamento:** imagem nítida em 1080x1920, sem borrão, sem marca d'água,
  sem texto embutido na imagem (texto só na legenda e na capa).

### Prompt-base de imagem (usar literalmente, trocando só a cena)

Toda cena é gerada a partir deste molde, nesta ordem, sem resumir:

> "Ilustração 2D detalhada estilo anime/comic profissional, contorno preto
> limpo e grosso, cel-shading com luz direcional forte e rim light dourada,
> cores saturadas, [FICHA LITERAL DO PERSONAGEM], [AÇÃO E EXPRESSÃO],
> [CENÁRIO DETALHADO DA ÉPOCA COM PROFUNDIDADE], [FONTE DE LUZ DA CENA],
> composição vertical 9:16, personagem grande e centralizado com margem
> segura, leitura instantânea em miniatura, sem texto, sem marca d'água,
> sem objetos modernos, mãos e olhos corretos, alta definição"

Regras do prompt:
- A ficha do personagem entra **palavra por palavra** em toda cena. Nunca
  parafrasear, nunca encurtar. É isso que mantém o mesmo rosto o vídeo todo.
- Antes da primeira cena, gerar a **folha de referência** do personagem
  (frente, perfil, 3 expressões) e aprovar com o usuário. Cenas seguintes
  usam essa folha como referência visual sempre que a ferramenta permitir.
- Se a ferramenta aceitar imagem de referência, passar a cena aprovada
  anterior junto do prompt para travar estilo e personagem.
- Cena que sair abaixo do padrão (traço fraco, cenário vazio, personagem
  diferente, cor lavada) é descartada e regenerada — nunca entra no vídeo.
- Manter a mesma paleta e o mesmo estilo do primeiro ao último quadro;
  mudança de estilo no meio do vídeo é defeito grave.

## Fluxo de produção

### 1. Roteiro
- Escolher a história e ler a passagem inteira antes de escrever.
- Estrutura: gancho (pergunta/tensão) → contexto mínimo → escalada →
  virada/clímax → desfecho → pergunta final para comentário.
- Narração em português brasileiro, frases curtas, uma ideia por frase.
  Alvo: 45–90 segundos (110–220 palavras). Vídeo longo só se a história pedir.
- Marcar no roteiro, frase a frase: o que aparece na tela, plano e movimento.

### 2. Ficha de personagens e cenários
- Para cada personagem: descrição fixa reutilizável (idade, rosto, cabelo,
  barba, roupa com cores exatas, acessório marcante).
- Para cada local: descrição fixa (arquitetura, materiais, luz, época).
- Personagens recorrentes do canal (ex.: Zefa, a jumenta de lacinho vermelho)
  mantêm sempre o mesmo visual.

### 3. Storyboard / lista de planos
Tabela com: nº da cena, frase da narração, plano (aberto/médio/close/detalhe),
ação do personagem, movimento de câmera, prompt da imagem.
Apresentar ao usuário e só gerar depois da aprovação.

### 4. Geração das cenas
- Prompt de imagem sempre com: estilo fixo + ficha literal do personagem +
  ação + cenário + luz + "vertical 9:16, sem texto na imagem".
- Gerar, conferir rosto/roupa/mãos/objetos e fidelidade à época. Cena com
  defeito não entra: refazer.
- Animar cada cena (ferramenta de vídeo ou código): movimento de câmera com
  parallax, ação curta do personagem, elementos vivos do cenário.
  Duração da cena = duração da frase narrada.

### 5. Narração e som
- Voz clara em pt-BR, ritmo de contador de história, pausas antes da virada.
- Música de fundo baixa e crescente no clímax; efeitos pontuais (vento, passos,
  sino, multidão) só onde reforçam a cena. Narração sempre na frente.
- Nunca cortar palavra no começo ou no fim; terminar com respiro e fade suave.

### 6. Legenda
- Palavra a palavra, sincronizada com a voz, fonte grossa com contorno escuro,
  palavra atual destacada em dourado/amarelo.
- Posição central-inferior com margem segura, 1–3 palavras por vez.

### 7. Revisão antes de entregar (obrigatória)
Conferir quadro a quadro e só entregar se passar em tudo:
- [ ] Personagem é o mesmo em todas as cenas (rosto, roupa, cores)
- [ ] Nenhuma cena parada sem movimento
- [ ] Nenhum objeto moderno ou detalhe inventado fora do texto
- [ ] Mãos, olhos e objetos sem deformação visível
- [ ] Legenda sincronizada, sem erro, sem cobrir o rosto
- [ ] Narração completa, sem corte, música sem cobrir a voz
- [ ] Gancho nos 2 primeiros segundos e pergunta final para comentário
Se algo falhar, refazer a cena — não entregar "mais ou menos".

### 8. Capa
- Modelo aprovado do canal: vertical 1080x1920, título-gancho gigante em
  creme/dourado com contorno escuro, centralizado com margem segura, cena
  central dramática com luz dourada sobre azul-marinho, reação exagerada.
- Entregar sempre em **JPG** (YouTube não aceita WebP), abaixo de 2 MB.

### 9. Pacote de publicação
Entregar junto, pronto para copiar:
- Título do YouTube (gancho + curiosidade, sem entregar o final)
- Descrição curta: gancho, referência bíblica, um CTA, hashtags. Sem links externos.
- Tags do YouTube (20, separadas por vírgula)
- Comentário fixado com pergunta e palavra-chave para comentar
- Legenda do Instagram curta, mesmo padrão, sem links externos

## Identidade do canal
- Marca: escudo azul-marinho/dourado com Leão e Cordeiro.
- Nome provisório: Bíblia em Cena (@bibliaemcena707 no Instagram).
- Promessa: histórias bíblicas animadas, cena por cena, fiéis ao texto.
- O app Bíblia em Contexto só entra na divulgação depois que o canal tiver
  audiência; até lá, o vídeo vende a próxima história, não o app.
