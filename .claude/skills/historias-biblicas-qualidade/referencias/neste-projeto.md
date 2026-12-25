# Como aplicar neste projeto

O `SKILL.md` é o padrão enviado pelo usuário em 24/12/2026. Ele **vale mais** que `shorts-animados-3d` em todo vídeo bíblico. Substituiu a versão anime/comic do mesmo dia. O mundo 3D toon antigo só volta em vídeo bíblico se o usuário pedir.

## Quem faz o quê
| Parte | Onde |
|---|---|
| História, versículo, curiosidade | skill `biblia-em-contexto` |
| Visual, planos, capa, publicação | `SKILL.md` desta skill |
| Contribuição do autor e estrutura variada | `../shorts-animados-3d/referencias/monetizacao.md` e `variedade.py` |
| Voz e tempo por palavra | `../shorts-animados-3d/referencias/voz-e-som.md` e `tempos.py` |

## Como o visual é produzido (recomendado)
**Cenário por imagem, personagem por código.** Só o cenário vazio é gerado (65 créditos cada); personagens, legenda e câmera saem do motor de `../shorts-animados-3d`, sem custo. O personagem fica idêntico em todas as cenas e nada é inventado no movimento.

| Peça | Arquivo |
|---|---|
| Personagens chapados: `humano`, `bicho` (burro, boi), `manjedoura`, véu, pano, faixa, cajado | `../shorts-animados-3d/motor/chapado.js` |
| Imagem projetada em chão e parede, com sombra do personagem no chão | `../shorts-animados-3d/motor/fundo.js` |
| Legenda em fragmentos e título no topo | `legenda: { modo: 'fragmentos' }` na história; `titulo: [[texto, cor], ...]` no plano |
| Exemplo completo | `exemplo/presepio-teste/historia.js` |

**Cenário:** pedir em inglês "Empty background plate ... NO people, NO animals", câmera na altura dos olhos, chão livre na metade de baixo. Medir na imagem `horizonte` e `base` (onde o chão encontra a parede), em frações da altura. A câmera pode andar cerca de 1 unidade para a frente e 0,5 para os lados: além disso a borda aparece repetida. Mire em y≈0,95 para os pés ficarem acima da legenda.

Gerar a cena inteira por IA (com `referencia-estilo.jpg` como referência) só quando o código não der conta.

## Paradas para aprovação
1. **Roteiro**, com a tabela de planos e o custo estimado.
2. **Quadro-teste** do estilo, antes do lote. Personagem novo também passa por aqui.
3. **Prévia** do vídeo montado.

## Custo
Simulado na Magnific em 24/12/2026. Mudam: simule de novo com `simulate_cost` e só gere com o ok do usuário.

| Item | Créditos |
|---|---|
| Cenário 9:16 em 2k, Nano Banana 3 | 65 |
| Narração de cerca de 77 s | 192 |
| Clipe de 5 s em 1080p, Kling 2.5 | 325 |

Conte 5 a 8 cenários por short e 30% a mais para refazer.

**Gerador de vídeo inventa fato.** No teste de 24/12/2026 o Kling abriu a caixa dos magos e criou um rastro mágico de luz, que o texto não diz. Se for usado: uma ação só, dizer o que fica igual e conferir quadro a quadro.

## Decisões
- **Fidelidade:** opinião do autor, arqueologia e tradição podem entrar, desde que a narração diga que não são o texto bíblico.
- **Fontes externas:** ficam em `publicacao.md`, nunca como link na descrição. Se importar para a história, a narração cita o nome da fonte.
- **Citação literal** da Nova Bíblia Viva exige crédito na descrição (ver `biblia-em-contexto`). Prefira palavras próprias.
- **Legenda do Instagram não reconta a história** (pedido do usuário em 24/12/2026): detalhe que ficou de fora, debate ou identificação.
- **Capa:** modelo azul-marinho e dourado fixo; cena, reação e título mudam sempre. Confira o JPG abaixo de 2 MB.
- **Palavra-chave no comentário:** uma por vídeo, e só prometa o que será entregue.
- **Apresentadores:** o elenco e o tema de cada um continuam em `canal/apresentadores/LEIA.md`. Precisam ser redesenhados neste estilo e aprovados antes do uso. A Zefa usa **lacinho vermelho** (no estilo antigo era um lenço); já está desenhada em `chapado.js`.
- **Época:** nada de objeto moderno na história. Cena de hoje, como um presépio na sala, só quando o vídeo falar de hoje.
- **Marca:** escudo com Leão e Cordeiro enviado pelo usuário em `canal/marca/` (`logo-original.png` e `logo-transparente.png`, 805x952). Cores medidas: azul `#1a3f64`, dourado `#c7a255`, creme `#fff6e9`. Use o arquivo como está: não redesenhe nem gere outro por IA. Onde ele aparece (perfil, capa, fim do vídeo) é decisão do usuário.
- Voz, gancho e revisão: diga ao usuário que você não ouve o áudio.
