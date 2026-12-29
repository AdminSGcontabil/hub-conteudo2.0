# Como aplicar neste projeto

O `SKILL.md` é o padrão enviado pelo usuário em 24/12/2026. Ele **vale mais** que `shorts-animados-3d` em todo vídeo bíblico. Substituiu a versão anime/comic do mesmo dia. O mundo 3D toon antigo só volta em vídeo bíblico se o usuário pedir.

## Motor C++ (padrão desde 29/12/2026)
Depois de ver a cena de Gideão lado a lado com os quatro heróis, o usuário escolheu: **"Eu quero o novo modelo."** Todo vídeo novo usa `../../shorts-animados-cpp/`. Corrigir o que o teste tinha de fraco: variar cor e cenário entre as cenas, multidão mais cheia, um corte a cada 1,5 s, palavras que saltam. Rascunho aprovado antes do final (50 s: perto de 2 h 10 de render). O nível 2 abaixo segue valendo para ritmo, gancho e estrutura; o motor antigo fica só como reserva.

## Nível 2 (pedido em 28/12/2026): leia `nivel-2.md`
O usuário enviou dois vídeos de referência e pediu que os próximos fiquem nesse nível de câmera, personagem, fundo, gráfico e gancho. **Aprovado pelo usuário em 28/12/2026 ("Perfeito!")**: o nível 2 é o padrão de todo vídeo novo e substitui o estilo de 25/12 abaixo.

## Estilo fixo, aprovado pelo usuário em 25/12/2026
"Perfeito. Mantenha sempre esse estilo", sobre o short do presépio refeito. **Todo vídeo novo sai assim, sem propor outro visual:** personagem chapado com volume, cenário realista por imagem e objetos em 3D. Padrão a igualar: `estilo-aprovado.jpg` e o código em `canal/roteiros/burro-do-presepio/`. O que muda de um vídeo para o outro é história, cenários, personagens, luz e estrutura, para não virar molde. O gasto de créditos continua pedindo ok a cada vídeo.

Capa: `capa.mjs QUADRO "TÍTULO|*CURTO*" capa.jpg --cor '#f2c14e' --fundo '#0f2a4a' --faixa .36`, com o rosto inteiro abaixo do título.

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
| Realeza e Oriente: `coroa`, `cabeloRei`, `turbante`, `gorro`, `manto`; pose `joelho: 0..1` ajoelha. Objetos: `trono` (o assento esconde as pernas; personagem com `y` .3), `presentes`, `estrela`. Exemplo: `canal/roteiros/magos/historia.js` (usa `sala_antiga.jpg` e `campo.jpg` do presépio) | `../shorts-animados-3d/motor/chapado.js` e `objetos.js` |
| Jonas: `alga`, `mitra` (assíria), `saco`, `lanca`, `lagarta`, `peixao`, `bicho({ manta })`. Objetos: `abrigo`, `planta` (`userData.estado(cresce, murcha)`), `monteCinza`. Exemplo com chuva e facho de luz: `canal/roteiros/jonas/historia.js`. Cabelo volumoso precisa subir para não esconder a sobrancelha de raiva | `../shorts-animados-3d/motor/chapado.js` e `objetos.js` |
| Arca e festa: objetos `arca({ vara })` e `carroca()` (`userData.rodas`); itens `lira`, `pandeiro`, `trombeta`; `mao` (braço de quem assiste, perto da câmera) e `xis`. Exemplo com arca no ombro, na carroça e tombando: `canal/roteiros/uza/historia.js` | `../shorts-animados-3d/motor/chapado.js` e `objetos.js` |
| Imagem projetada em chão e parede, com sombra do personagem no chão | `../shorts-animados-3d/motor/fundo.js` |
| Legenda em fragmentos e título no topo | `legenda: { modo: 'fragmentos' }` na história; `titulo: [[texto, cor], ...]` no plano |
| Exemplo completo, 8 cenários | `canal/roteiros/burro-do-presepio/` (`historia.js` e `cenarios/`, copiados para a raiz da pasta do vídeo) |
| Exemplo curto | `exemplo/presepio-teste/historia.js` |

**Cenário:** pedir em inglês "Empty background plate ... NO people, NO animals", câmera na altura dos olhos, chão livre na metade de baixo. Medir na imagem `horizonte` e `base` (onde o chão encontra a parede), em frações da altura. A câmera pode andar cerca de 1 unidade para a frente e 0,5 para os lados: além disso a borda aparece repetida. Mire em y≈0,95 para os pés ficarem acima da legenda.

Gerar a cena inteira por IA (com `referencia-estilo.jpg` como referência) só quando o código não der conta.

## Volume: o que faz o boneco parecer real (pedido do usuário em 25/12/2026)
O usuário reprovou o primeiro teste, de cor lisa, por parecer colado. Referência: quadros do canal Pior que é Verdade. Isto **vale mais** que o "um tom de sombra, sem gradiente" do `SKILL.md`:

- **Rosto como bola:** escurece aos poucos do lado oposto à luz, aquece do lado da luz e recebe um reflexo frio na borda. `LUZ` em `chapado.js` define direção e cores; ajuste em cada cenário para bater com a imagem.
- **Sombra de contato:** queixo sobre o corpo, chapéu sobre a testa, corpo sobre as pernas.
- **Brilho e fio:** risco claro em cabelo, véu e tecido; bochecha corada; dobras na roupa.
- **Objeto que toca o personagem é 3D de verdade**, sem contorno: `motor/objetos.js` (`cocho`, `palha`, `jarro`, `madeira`, `barro`). Um pedaço dele fica na frente do personagem.
- **Sombra comprida no chão**, no sentido contrário à luz do cenário.
- **Legenda a 74% da altura**, sem cobrir a boca.

- **Primeiro plano:** alguém de costas (`costas: true` com `nuca()`) cortado pela borda, a z≈-3 e x≈±0,7.
- **Rostos diferentes:** `curto`, `cacheado`, `tonsura`, `veu`, `pano`; varie pele e barba.
- **O mesmo personagem só aparece uma vez por plano.** Para repetir (miniatura), crie outra entrada no `elenco`.

Use a técnica, nunca os personagens, o detetive ou o texto deles.

## Duração e abertura (métricas do canal, 27/12/2026)
A média assistida ficou quase igual em vídeos de 61 a 80 s. Por isso: **35 a 45 segundos** (cerca de 100 palavras), a primeira frase já é o conflito, sem apresentação, e o último plano volta ao primeiro. Cite histórias anteriores do canal quando houver continuação. Números do canal não entram aqui: o repositório é público.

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
