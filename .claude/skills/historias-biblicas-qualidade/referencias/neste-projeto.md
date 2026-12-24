# Como aplicar neste projeto

O `SKILL.md` é o padrão enviado pelo usuário em 24/12/2026. Ele **vale mais** que `shorts-animados-3d` em todo vídeo bíblico. O estilo 3D de boneco só volta em vídeo bíblico se o usuário pedir.

## Quem faz o quê
| Parte | Onde |
|---|---|
| História, versículo, curiosidade | skill `biblia-em-contexto` |
| Visual, planos, capa, publicação | `SKILL.md` desta skill |
| Contribuição do autor e estrutura variada | `../shorts-animados-3d/referencias/monetizacao.md` e `variedade.py` |
| Voz e tempo por palavra | `../shorts-animados-3d/referencias/voz-e-som.md` e `tempos.py` |

## Paradas para aprovação
1. **Roteiro**, com a tabela de planos e o custo estimado.
2. **Folha do personagem** (frente, perfil, 3 expressões) e **uma cena curta em movimento**. No primeiro vídeo neste estilo, não gere o resto antes da reação do usuário.
3. **Prévia** do vídeo montado.

## Custo
Simulado na Magnific em 24/12/2026. Mudam: simule de novo com `simulate_cost` e só gere com o ok do usuário.

| Item | Créditos |
|---|---|
| Imagem 9:16 em 2k, Nano Banana 3 (aceita referência de personagem) | 65 |
| Cena animada de 5 s em 1080p, Kling 2.5 (parte de uma imagem) | 325 |
| Cena animada de 4 s em 720p, Seedance 2.0 Mini | 560 |
| Cena animada de 4 s em 1080p, Seedance 2.5 | 3.160 |
| Narração de cerca de 77 s | 192 |

**Caminho recomendado (misto):** gerar todas as imagens, animar com vídeo só as 4 a 6 cenas de ação e mover as demais por código, com personagem e fundo em **camadas separadas**, mais fogo, poeira ou vento. Zoom em imagem única não vale. Conte cerca de 30% a mais nas imagens para refazer as que saírem com defeito.

A montagem com cenas geradas (camadas, legenda dourada, mistura do som) **ainda não tem ferramenta pronta**: o `render.mjs` só desenha o mundo 3D. Crie-a no primeiro vídeo e guarde em `ferramentas/`.

## Lições do teste de 24/12/2026
- Nano Banana 3 com a folha como referência "SOMENTE para o estilo de traço" manteve o estilo e acertou a cena de primeira.
- **O gerador de vídeo inventa fato.** O Kling abriu a caixa e criou um rastro mágico de luz da estrela, que o texto não diz. Peça uma ação só e simples, diga o que fica igual ("a caixa continua fechada") e ponha `magic light, glowing trail, opening box, turning around` no `negativePrompt`. Confira o clipe quadro a quadro contra o versículo.
- O clipe sai em 24 fps: converta para 30 na montagem.
- Fichas aprovadas e folhas: `canal/apresentadores/estilo-anime/`.

## Decisões
- **Fidelidade:** opinião do autor, arqueologia e tradição podem entrar, desde que a narração diga que não são o texto bíblico.
- **Fontes externas:** ficam em `publicacao.md`, nunca como link na descrição. Se importar para a história, a narração cita o nome da fonte.
- **Citação literal** da Nova Bíblia Viva exige crédito na descrição (ver `biblia-em-contexto`). Prefira palavras próprias.
- **Legenda do Instagram não reconta a história** (pedido do usuário em 24/12/2026): detalhe que ficou de fora, debate ou identificação.
- **Capa:** modelo azul-marinho e dourado fixo; cena, reação e título mudam sempre. Confira o JPG abaixo de 2 MB.
- **Palavra-chave no comentário:** uma por vídeo, e só prometa o que será entregue.
- **Apresentadores:** o elenco e o tema de cada um continuam em `canal/apresentadores/LEIA.md`. Precisam ser redesenhados neste estilo e aprovados antes do uso. A Zefa usa **lacinho vermelho** (no 3D era um lenço).
- **Época:** nada de objeto moderno na história. Cena de hoje, como um presépio na sala, só quando o vídeo falar de hoje.
- **Marca:** escudo com Leão e Cordeiro enviado pelo usuário em `canal/marca/` (`logo-original.png` e `logo-transparente.png`, 805x952). Cores medidas: azul `#1a3f64`, dourado `#c7a255`, creme `#fff6e9`. Use o arquivo como está: não redesenhe nem gere outro por IA. Onde ele aparece (perfil, capa, fim do vídeo) é decisão do usuário.
- Voz, gancho e revisão: diga ao usuário que você não ouve o áudio.
