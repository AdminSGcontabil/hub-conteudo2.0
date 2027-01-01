---
name: historias-biblicas-qualidade
description: Produzir vídeos verticais animados de histórias bíblicas no padrão visual de referência (personagem 2D chapado com contorno preto grosso, cabeça redonda gigante, corpo cápsula, mão de bolinha preta, colado sobre cenário 3D realista detalhado; legenda branca grossa em fragmentos curtos; corte a cada 2-5 segundos), do roteiro fiel ao texto bíblico até o pacote de publicação. Use quando o usuário pedir vídeo, roteiro, storyboard, capa ou publicação de história bíblica animada para Shorts/Reels/TikTok.
---

# Histórias Bíblicas — Padrão de Qualidade

**Neste repositório:** leia antes `referencias/neste-projeto.md` (ferramentas, custos, paradas para aprovação e o que já foi decidido com o usuário). **Padrão desde 29/12/2026 ("Eu quero o novo modelo"):** a imagem sai do motor `../shorts-animados-cpp/` (luz, sombra, rosto, câmera). O ritmo, os cortes, as palavras que saltam, os ganchos e as estruturas continuam os de `referencias/nivel-2.md`. O `referencias/nivel-3.md` (trailer de suspense) foi testado e recusado: não usar, salvo pedido do usuário.

Referência de nível: vídeo de história animada analisado quadro a quadro
e por prints do usuário em 24/12/2026. O estilo é **mídia mista**:
personagem 2D chapado sobre cenário 3D realista. Não é anime detalhado,
não é 3D chibi fofo, não é ilustração pintada. Errar essa mistura é o
defeito mais grave possível.

## O visual alvo, em detalhe

### Personagem (2D chapado)
- **Contorno preto grosso e limpo** em tudo: cabeça, corpo, roupa, objetos
  que ele segura.
- Cabeça redonda gigante (quase metade do corpo), corpo curto em forma de
  cápsula/tubo, braços e pernas finos tipo tubo, **mãos de bolinha preta**,
  pés simples pretos.
- Cores chapadas e saturadas, com **um único tom de sombra cel** simples
  (uma faixa mais escura), sem gradiente, sem textura na roupa.
- Rosto simples e expressivo: olhos ovais pretos com brilho branco,
  sobrancelha curta, boca pequena, nariz ausente ou mínimo. Barba/cabelo
  como forma sólida chapada com contorno.
- Roupa legível por cor e silhueta, quase sem detalhe: manto azul, véu
  azul, turbante vermelho. Um detalhe marcante por personagem.

### Cenário (3D realista)
- **Cenário renderizado em 3D com textura real**: pedra, madeira, tecido,
  chão, arquitetura da época, interiores com móveis, paisagem com
  profundidade e perspectiva real.
- Iluminação realista e suave no cenário, sombras reais no chão —
  inclusive a sombra do personagem 2D projetada no chão 3D, que é o que
  "cola" o personagem na cena.
- Multidão, quando houver, como massa ao fundo; objetos de cena (baú,
  manjedoura, placa, pergaminho) podem ser 3D ou 2D com contorno, desde
  que combinem com o plano.
- Época certa sempre. Nada de objeto moderno fora de contexto.
- O contraste é a identidade: **personagem simples e chapado, mundo rico
  e realista atrás dele.**

### Cor e luz
- Paleta saturada e limpa; azul-marinho e dourado como identidade do canal.
- Cena de passado/tensão: cenário mais quente, escuro ou dessaturado.
- Personagem sempre legível contra o fundo; se o fundo competir, escurecer
  ou desfocar o fundo, nunca detalhar o personagem.

### Câmera, movimento e ritmo
- Câmera virtual suave sobre o cenário 3D: zoom de aproximação, pan,
  travelling curto, plano de detalhe em objeto, plano aberto mostrando o
  personagem pequeno no cenário grande.
- Animação limitada: personagem desliza, gira, balança, levanta o braço,
  aponta; expressão troca por desenho do rosto. Nada de animação complexa.
- **Corte seco a cada 2–5 segundos**, sincronizado com a narração. A
  imagem ilustra literalmente o que a narração diz.
- Alternar plano aberto, médio, close no rosto, detalhe e reação.
- Personagem centralizado com margem segura, parte inferior livre para a
  legenda.

### Legenda e texto na tela
- Legenda queimada, inferior central acima da interface: fonte sans-serif
  arredondada e grossa, **branca com contorno preto grosso**, tamanho
  grande, sem caixa de fundo, em **fragmentos curtos de 1–4 palavras**
  sincronizados com a fala. Não é karaokê.
- Data/local importante aparece como título grande no topo, branco com a
  palavra-chave ou o ano em amarelo/dourado, contorno preto.
- Texto dentro da cena (placa, pergaminho, nome) só quando a história pede.

### Gancho e final
- Primeiros 3 segundos: mistério/momento forte já na tela, sem vinheta.
- Final: fechamento épico e pergunta grande na tela como CTA.

## Prompt-base de imagem (em inglês, literal)

Gerador entende estilo muito melhor em inglês. Prompt em português cai
para ilustração pintada — proibido.

> "Copy ONLY the visual style of the reference image, not its content.
> Single full-frame vertical 9:16 scene: flat 2D cartoon characters with
> thick black outlines, huge round heads, capsule-shaped bodies, thin
> tube arms and legs, small black ball hands, flat solid colors with one
> simple darker cel-shade tone, simple expressive faces with oval black
> eyes with white highlight, short eyebrows, small mouth, no nose,
> [CHARACTER SHEET, LITERAL], [ACTION AND EXPRESSION], composited over a
> detailed realistic 3D-rendered environment: [PERIOD SETTING WITH REAL
> TEXTURES, DEPTH AND REALISTIC LIGHTING], realistic ground shadow under
> the flat characters, saturated clean colors, characters large and
> centered with safe margins, free space at the bottom for captions.
> NOT 3D characters, NOT Pixar, NOT cute chibi render, NOT anime, NOT
> painterly, NOT storybook, NOT watercolor, NOT realistic people, no
> text, no watermark, no logos, no grid, no panels, no collage, no
> modern objects"

Regras:
- **Imagem de referência obrigatória:** esta skill acompanha
  `referencia-estilo.jpg`. Passar como referência de estilo em toda
  geração que a ferramenta permitir.
- **Uma cena por imagem, quadro único cheio.** Nunca grade ou painéis.
- Ficha do personagem colada **palavra por palavra** em toda cena.
- **Portão do quadro-teste:** gerar UM quadro, mostrar ao usuário, só
  continuar depois da aprovação do estilo.
- Cena fora do padrão (personagem 3D, pintada, sem contorno, cenário
  chapado) é descartada e regenerada.

## Regras que nunca quebram

1. **Fidelidade ao texto.** Só o que a passagem diz, em palavras próprias.
   Tradição posterior é dita como tradição. Citar livro e capítulo.
2. **Personagem consistente.** Mesma cabeça, roupa, cores e traço em
   todas as cenas. Recorrentes (ex.: Zefa, a jumenta de lacinho vermelho)
   mantêm o mesmo visual.
3. **Nada de cena morta.** Movimento de câmera, ação simples ou elemento
   vivo do cenário em toda cena.
4. **Descrição e legenda curtas, sem link externo e sem invenção.**

## Fluxo de produção

1. **Roteiro:** passagem lida inteira; gancho em 2s → contexto mínimo →
   escalada → virada → desfecho → pergunta final. Narração pt-BR, frases
   curtas, 45–90s. Marcar frase a frase o que aparece na tela.
2. **Fichas** de personagens e cenários.
3. **Storyboard** em tabela, aprovado antes de gerar.
4. **Quadro-teste** aprovado antes do lote.
5. **Cenas** geradas e animadas no padrão acima, duração = frase narrada.
6. **Narração e som:** voz de contador, música baixa crescente no clímax,
   efeitos pontuais, sem cortar palavra, fade suave.
7. **Legenda** em fragmentos, padrão acima.
8. **Revisão quadro a quadro:** estilo misto mantido, mesmo personagem,
   nenhuma cena parada, nenhum objeto moderno, legenda sem cobrir o rosto.
9. **Capa:** modelo aprovado do canal, JPG 1080x1920 abaixo de 2 MB.
10. **Pacote de publicação:** título, descrição curta sem links externos,
    até 20 tags, comentário fixado, legenda do Instagram curta. Siga
    `referencias/publicacao-canal.md` (título, hashtags, horário e abertura,
    a partir dos dados do canal).

## Identidade do canal
- Marca: escudo azul-marinho/dourado com Leão e Cordeiro.
- Nome provisório: Bíblia em Cena (@bibliaemcena707 no Instagram).
- Promessa: histórias bíblicas animadas, cena por cena, fiéis ao texto.
- App Bíblia em Contexto só entra na divulgação depois da audiência.
