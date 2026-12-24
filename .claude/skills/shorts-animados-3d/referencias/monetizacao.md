# Monetização no YouTube

Regras lidas nas páginas oficiais em 23/12/2026. **Mudam: releia antes de orientar.** Ninguém pode garantir aprovação; a análise é do YouTube.

- Políticas de monetização: https://support.google.com/youtube/answer/1311392
- Requisitos do Programa de Parcerias: https://support.google.com/youtube/answer/72851
- Shorts: https://support.google.com/youtube/answer/12504220
- Rótulo de IA: https://support.google.com/youtube/answer/14328491

## O que a regra diz
- Usar IA ou ferramenta automática **não** desqualifica. O resultado precisa mostrar a visão criativa de quem fez e entregar valor.
- **Barrado:** vídeos intercambiáveis dentro do canal; cara de modelo pronto; mesmo tipo de situação com o mesmo desfecho; conteúdo de IA em modelo genérico "sem a perspectiva original e autêntica do criador"; só leitura de texto alheio; imitar formatos ou histórias existentes a ponto de confundir.
- **Aceito:** série com os mesmos personagens, mesma abertura e mesmo encerramento, **desde que** cada episódio tenha história, foco ou conceito próprio.
- O canal é julgado **no conjunto**: tema principal, vídeos mais vistos, mais novos, maior tempo assistido, títulos, capas, descrições e a página "Sobre".
- Política de spam cita como exemplo a mesma música de fundo com imagens de IA repetitivas em muitos vídeos.
- **Rótulo de IA:** exigido para conteúdo que parece real. Animação claramente não realista não exige, e clonar a própria voz também não. Declarar não reduz alcance nem ganho.

## Números
- Entrada: 1.000 inscritos **e** 4.000 horas em 12 meses **ou** 10 milhões de visualizações qualificadas de Shorts em 90 dias. Horas vistas no feed de Shorts não contam para as 4.000.
- **A partir de 1/2/2027**, para receber a parte dos anúncios de Shorts em cada mês, o canal precisa ter 10 milhões de visualizações qualificadas nos 90 dias medidos.
- Conclusão prática: **o vídeo longo é o caminho de receita; o short é vitrine.**
- Short com mais de 1 minuto e música reivindicada é bloqueado. A trilha daqui é sintetizada, sem faixa de terceiros.
- Recusado: recurso em até 21 dias ou novo pedido após 30 dias (90 se já houve outra recusa).

## O que faz o vídeo ser do usuário
1. **Contribuição do autor**, em todo vídeo: opinião, comparação, dúvida ou descoberta dita por ele. Pergunte; **nunca invente uma e atribua a ele**.
2. **Pesquisa à vista:** pelo menos um momento do tipo "o texto diz X, mas os arqueólogos discutem Y", com a fonte na descrição (em vídeo bíblico, sem link: a narração cita o nome e o link fica em `publicacao.md`).
3. **Rosto do canal:** apresentador animado próprio, com nome, jeito e opinião, que reage e comenta. Não use o elenco padrão da skill sem mudar: o mesmo estilo é vendido em curso e aparece em outros canais.
4. **Voz:** de preferência a do usuário, gravada ou clonada com autorização dele. Voz de catálogo não é proibida, mas é a mesma de outros canais.
5. **Cada vídeo com sua estrutura, sua trilha e seu ambiente:** `variedade.py` confere.

## Estruturas (não repita a do vídeo anterior)
| Nome | Como anda |
|---|---|
| escalada | tentativa cada vez pior, até a virada |
| investigacao | pergunta, pistas, hipóteses, o que se sabe |
| mito-x-fonte | versão popular, o que o texto diz, onde nasceu o engano |
| dois-lados | a mesma cena vista por dois personagens |
| objeto | a história de uma coisa ao passar de mão em mão |
| contagem | começa no fim e volta para explicar |
| comparacao | dois casos parecidos com finais opostos |
| visita | o apresentador anda pelo lugar e mostra como era |

**Aberturas:** paradoxo, acao, regra-estranha, pergunta, objeto, confissao-do-autor.
**Fechos:** ironia, pergunta-ao-publico, opiniao-do-autor, duvida-em-aberto, gancho-proximo.

## Vídeo longo (6 a 10 min, deitado)
| Tempo | Parte |
|---|---|
| 0:00-0:20 | cena mais forte e a pergunta do episódio |
| 0:20-1:00 | apresentador diz por que a história importa e o que acha estranho nela |
| 1:00-3:00 | contexto e primeiro conflito |
| 3:00-5:30 | escalada, com uma pausa de fonte: o que o texto diz e o que se discute |
| 5:30-7:30 | virada e consequência que o short não conta |
| final | opinião do autor, dúvida em aberto e o próximo episódio |

De cada longo saem 2 ou 3 shorts, **cada um com gancho e fecho próprios**, não um corte seco. Use `--deitado` no `render.mjs`. O quadro é largo: encene lado a lado e planeje os planos para ele, sem reaproveitar câmera de short.

## Provas de autoria
Guarde por vídeo: roteiro com as versões, fontes, ficha, arquivos da animação e gravações. Servem para o recurso.

## Antes de pedir a monetização
- [ ] Os 10 vídeos mais recentes, vistos em sequência, parecem 10 histórias diferentes?
- [ ] Todos têm a contribuição do autor?
- [ ] A página "Sobre" diz quem faz, como pesquisa e como anima?
- [ ] Títulos e capas não seguem uma única fórmula?
- [ ] As fontes estão citadas no vídeo ou guardadas em `publicacao.md`?
- [ ] Nada de vídeo quase igual a outro no canal? Avise o usuário e deixe que ele decida o que fazer: o YouTube pede para não apagar vídeos durante a análise.
