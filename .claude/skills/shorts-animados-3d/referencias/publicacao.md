# Pacote de publicação

> Vídeo bíblico: capa, descrição, tags e comentário seguem `../../historias-biblicas-qualidade/SKILL.md` (capa azul-marinho e dourado, descrição curta **sem links**, até 20 tags) e `../../historias-biblicas-qualidade/referencias/publicacao-canal.md`. Isto vale para os demais.

Entregue junto com o MP4 final e guarde em `canal/roteiros/<vídeo>/publicacao.md`: capa, título, descrição, tags, legenda do Instagram e comentário fixado.

## Capa
```bash
node ferramentas/capa.mjs 735 "O deus caiu|de *cara*" capa.jpg --cor '#ffd23f' --fundo '#2a0f3d'
```
- Usa um quadro do vídeo **sem legenda**. Escolha o de reação mais forte, com rosto grande e no máximo dois personagens.
- Título de 3 a 5 palavras, em 2 linhas. Uma palavra colorida. Não precisa ser igual ao título do vídeo.
- `--zoom 1.25 --y 0` desce a cena quando o título cobre um rosto.
- O título fica fora dos 12% do topo, para não sumir no corte da grade.
- Reduza a 150 px de largura e olhe: tem de dar para ler.
- **Troque cor, fundo e enquadramento a cada vídeo.** Fixos são só a fonte e a posição do título. Capas iguais dão cara de molde (`monetizacao.md`).

## Título
Até 60 caracteres, abre a curiosidade sem entregar o final. Se a história tem nome conhecido, ofereça uma variação com ele para a busca.

## Descrição do YouTube
Contexto em 2 ou 3 frases, referência (livro e capítulo), fontes externas, o que é ilustração e 3 a 5 hashtags. Fala só daquela história.

## Tags
Até 500 caracteres: nomes da história, personagens, referência, nicho e grafias sem acento. Pesam pouco, segundo o YouTube. Nunca cole a lista na descrição: conta como spam.

## Legenda do Instagram
**Não reconte a história: ela já está no vídeo** (pedido do usuário em 24/12/2026). Use um destes:
1. **Detalhe que ficou de fora**, conferido no texto ou na fonte.
2. **Debate:** pergunta com 2 ou 3 opções numeradas.
3. **Identificação:** "marca aquele amigo que...".

Curta, primeira linha forte, uma pergunta só, referência e até 5 hashtags.

## Comentário fixado
Uma pergunta diferente da que fecha o vídeo, ou o convite para sugerir a próxima história. Palavra-chave no comentário ("comente ARCA") só de vez em quando e quando houver algo a entregar: repetida em todo vídeo, vira molde.
