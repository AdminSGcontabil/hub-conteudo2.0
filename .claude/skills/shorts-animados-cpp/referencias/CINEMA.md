# Câmera, takes e cenários do Mentireal

## O teste aprovado, take a take (24/12/2026, `modelos/cacareco`)

| Take | Quadros | Câmera | Atuação | Efeito |
|---|---|---|---|---|
| 1. Palanque, praça de 1959 | 0–126 | `revela`: cola no rosto a 3,3 m, faz arco para a esquerda, recua e sobe até 3,7 m de altura | neutro → esperto → susto → orgulho → feliz. Mastiga, mexe orelha e rabo, joga a cabeça | plateia pula no 48, confete no 52 |
| troca | 126 | objeto cruza a lente: `cortina`, para a esquerda | | |
| 2. Mesa de apuração | 126–206 | `rasante`: nasce a 0,85 m do chão, sobe com o monte de votos e chega | foco → susto → medo → bravo → confuso → cansado; mulher ao fundo reage: dúvida → uau → confuso | votos chovem, título "QUASE 100 MIL" no 138, carimbo FATO no 186 com tranco de câmera |
| troca | 206 | `poste`, para a direita | | |
| 3. Caminhão para o Rio | 206–299 | `acompanha`: anda ao lado e sobe | eleitor corre: grita → susto → confuso → triste; ela segue calma, depois orgulhosa | poeira da roda, "?" no 262 |

O que fez funcionar e vale para todos: rosto no primeiro quadro; 3 lugares em 10 s; figurante que reage; número grande antes do carimbo; carimbo 1 vez por vídeo.

## Movimentos (`cpp/cameras.hpp`)

| Nome | O que faz | Quando usar |
|---|---|---|
| `revela` | rosto → lugar inteiro | gancho, abrir o vídeo |
| `rasante` | baixo → alto, chegando | número, monte que cresce |
| `acompanha` | anda junto (use `.segue`) | fuga, viagem |
| `sobrevoa` | desce de longe até a pessoa | lugar novo |
| `aproxima` | chega no rosto | a palavra que pesa |
| `afasta` | larga a pessoa sozinha | solidão, vergonha, fim |
| `cumplice` | perto, quase parada | fofoca para quem assiste |
| `orbita` | volta em torno | pensar, paixão |
| `gigante` | de baixo | poder, raiva |
| `pequeno` | de cima | medo, tristeza |
| `mergulho` | cai do alto até o rosto | desespero |
| `vertigem` | rosto parado, fundo se abre | choque |
| `gira` | horizonte tomba | tontura, riso |
| `tranco` | chega torto | dor, erro |

**Câmera inteligente, na ordem:** 1) qual palavra pesa? A câmera chega nela. 2) a emoção tem câmera sugerida em `EMOCOES.md`. 3) o take anterior veio do mesmo lado, da mesma distância ou do mesmo movimento? Troque (`lado` -1). 4) tem algo na frente, no meio e atrás? 5) rode `medir`: nenhum trecho parado.

Pessoa sozinha: escala .5 a .6 em `revela`, `rasante`, `acompanha` e `sobrevoa`. Bicho grande: escala 1.

## Cenários (`cpp/cenarios.hpp`)

`praca`, `sala`, `deserto`, `noite`, `salao`, `floresta`, `tarde`. São base vazia: **toda história precisa vestir** com 3 a 6 objetos dela (veja `PECAS.md`) e com gente. Prontos em `modelos/cacareco`: comício, apuração e estrada com caminhão.

**Regra da variedade:** antes de montar, olhe `historias/` e não repita a combinação lugar + hora do dia + cor dominante das 3 últimas. Dentro de um vídeo, no mínimo 4 lugares ou horas diferentes.

![21 takes do modelo minuto](takes.jpg)
