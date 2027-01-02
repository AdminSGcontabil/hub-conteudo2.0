---
name: biblia-em-contexto
description: Base de conhecimento do app "Bíblia em Contexto" do usuário (66 livros, 1.189 capítulos, personagens, lugares, curiosidades, arqueologia, perguntas difíceis e imagens de cada capítulo) para criar vídeos bíblicos. Use quando o usuário pedir vídeo, short, roteiro, série ou ideia sobre história, personagem, lugar ou curiosidade da Bíblia, ou citar o app, o atlas ou o guia bíblico.
---

# Bíblia em Contexto: fonte para vídeos

O app publicado é a fonte. Esta pasta guarda como lê-lo, o que ele tem e como transformar em vídeo. O conteúdo em si não fica aqui: baixe a versão atual a cada sessão.

App: https://claude.ai/artifact/YMWs454GDT39iUXFoDhApk (slug `fde893dc-0447-4756-b05f-894134b9be55`)

## 1. Carregar o conteúdo
1. Com a ferramenta de artefatos, `read_file` com `paths: ["index.html"]`. O arquivo é salvo em disco (cerca de 9 MB).
2. `node ferramentas/extrair.cjs <arquivo salvo> <pasta temporária>` gera `dados.json`.
3. Consulte:
   - `python3 -I ferramentas/consultar.py dados.json capitulo Dn5` (`--texto` traz os versículos)
   - `... buscar "leões"` · `... pessoa davi` · `... lugar gate` · `... livro 1Sm`
   - `... imagem x-dn05` diz onde está a imagem. Se estiver em pacote, baixe `img/pk-NNN.js` com `read_file` e use `--pacote` e `--saida`.

Só leia o app. Não o altere a partir daqui sem pedido: ele é público e é montado a partir de arquivos no computador do usuário.

## 2. Escolher a história
Veja `referencias/historias.md` (seleção pronta) e `referencias/conteudo.md` (o que existe em cada parte). Se o usuário não deu tema, ofereça 3 opções com título, primeira frase e virada.

## 3. Escrever
- Leia o capítulo com `--texto`. **O versículo manda**; resumo, cenas e curiosidades são apoio.
- **Não misture relatos.** Os magos chegam a uma casa (Mt 2), não à manjedoura de Lucas 2. O que o texto não diz é tradição ou encenação: diga qual.
- Conte com palavras próprias. Cite no máximo uma frase curta do texto por vídeo.
- Diga de onde vem cada coisa: "o texto conta", "uma inscrição mostra", "estudiosos discutem". Nunca transforme hipótese em certeza.
- Em tema disputado entre tradições, mostre as leituras sem escolher a certa.
- Confira na web qualquer data, medida ou achado arqueológico que entre na narração: o conteúdo do app não passou por revisão humana completa.
- Tom respeitoso. Humor cabe na situação, nunca na fé de quem assiste. Violência e abuso (Jz19, 2Sm11, 2Sm13) pedem outro tratamento ou outro tema.

## 4. Produzir
- **Para canal que quer monetizar:** leia `../shorts-animados-3d/referencias/monetizacao.md`. Recontar o capítulo não basta: junte a leitura do usuário, o contexto histórico e o que se discute.
- **Short animado:** siga a skill `historias-biblicas-qualidade` (personagem 2D chapado sobre cenário 3D realista). O estilo toon de `shorts-animados-3d` só quando o usuário pedir.
- **Vídeo com as imagens do app:** são cenas horizontais e retratos em estilo de documentário. As de pacote medem cerca de 1024x572; em vídeo vertical, faça movimento sobre recorte e confira a nitidez.
- Imagem do app é ilustração por IA. Mantenha a marca "reconstrução hipotética" ou avise na descrição.

## 5. Entregar
Siga a seção 9 de `../historias-biblicas-qualidade/SKILL.md`. Na descrição: referência bíblica (ex.: Daniel 5) e, se houver citação literal, o crédito:

> Texto bíblico: Biblica® Open Nova Bíblia Viva™, © 2007, 2010 Biblica, Inc. Licença CC BY-SA 4.0 (creativecommons.org/licenses/by-sa/4.0)

A licença permite uso comercial com crédito e exige a mesma licença em obra derivada do texto. Por isso a narração usa palavras próprias.
