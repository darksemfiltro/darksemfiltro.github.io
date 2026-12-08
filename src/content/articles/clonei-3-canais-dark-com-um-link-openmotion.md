---
title: "Clonei 3 canais dark com um link no OpenMotion"
description: "Teste da função de clonar vídeo do OpenMotion com o Codex em Bygone Philosophy, Ember & Shadow e Deep Primate: tempo das cópias, erros, previews novos no mesmo estilo e quanto de limite gastou."
type: "video"
category: "edicao"
tags:
  - openmotion
  - clonar-video
  - codex
  - motion-design
  - canal-dark
youtubeTitle: "A Melhor Ferramenta de Clonagem que Já Usei (de Graça)"
youtubeUrl: "https://www.youtube.com/watch?v=2B-wQrSkwLg"
youtubeId: "2B-wQrSkwLg"
youtubeThumbnail: "https://i.ytimg.com/vi/2B-wQrSkwLg/hqdefault.jpg"
publishedAt: 2026-12-08
featured: true
draft: false
tools: []
relatedArticles:
  - "testei-5-ias-openmotion-motion-design"
  - "pare-de-pagar-assinatura-clone-seu-proprio-studio-de-canal-dark"
  - "testei-5-automacoes-gratis-que-fazem-videos-para-canal-dark"
gists: []
citedLinks:
  - title: "OpenMotion no GitHub"
    url: "https://github.com/nexu-io/openmotion"
    note: "Studio de código aberto com a função de clonar a partir de uma referência."
    category: "ferramenta"
  - title: "Codex"
    url: "https://openai.com/codex/"
    note: "Agente usado nos três testes, com o GPT-6.2 Sol no esforço alto."
    category: "ferramenta"
  - title: "Bygone Philosophy"
    url: "https://www.youtube.com/@BygonePhilosophy"
    note: "Canal do teste 1. Vídeo usado: https://youtu.be/G5ORE_8TTBo"
    category: "video"
  - title: "Ember & Shadow"
    url: "https://www.youtube.com/@emberwithshadow"
    note: "Canal do teste 2. Vídeo usado: https://youtu.be/H1pd5DV_cv4"
    category: "video"
  - title: "Deep Primate"
    url: "https://www.youtube.com/@DeepPrimate"
    note: "Canal do teste 3. Vídeo usado: https://youtu.be/3NGL3K6_iEk"
    category: "video"
  - title: "Meu teste de 5 IAs no OpenMotion"
    url: "https://www.youtube.com/watch?v=dn_E8VxF8TM"
    note: "Episódio anterior sobre a ferramenta."
    category: "video"
---

Passei para o Codex só o link de um vídeo e pedi uma cópia. Depois pedi um vídeo novo de 1 minuto no mesmo estilo, com outro tema. Repeti isso em três canais de estilos bem diferentes: Bygone Philosophy (pinturas clássicas), Ember & Shadow (animação 2D) e Deep Primate (aquarela com legenda). Tudo saiu da função de clonar referência do OpenMotion, com o GPT-6.2 Sol no esforço alto e o mesmo pedido nos três testes.

| Canal | Estilo | Cópia | O que deu errado | Preview novo |
| --- | --- | --- | --- | --- |
| Bygone Philosophy | Pinturas clássicas com traço que vira pintura | 26 min, 166 planos | Nenhum erro; a voz neural do preview é o ponto fraco | Nietzsche e *Além do Bem e do Mal* |
| Ember & Shadow | Animação 2D desenhada | Cópia agradável, nível ok | A personagem anda como um pombo; o lápis do início não se mexe | *A frequência da chuva*, em 11 min |
| Deep Primate | Aquarela, narração em inglês, legenda palavra por palavra | 23 min, 185 cenas | Nenhum erro que eu tenha achado | Um dia difícil de um professor na escola |

## Como instalar o OpenMotion

O OpenMotion tem código aberto. Para instalar, copie o link do [repositório](https://github.com/nexu-io/openmotion) e peça para a sua IA: "instale esse aplicativo ou instale essa skill para mim". Eu não usei o formulário do Studio. Operei tudo pelo Codex, conversando com o agente.

Antes do primeiro teste, pedi só que ele abrisse o servidor do OpenMotion e me explicasse a função de clonar a partir de uma referência. O agente analisa cortes, efeitos, transições, movimento e ritmo do vídeo e reconstrói tudo como um projeto editável no editor do OpenMotion. Não existe prompt mágico: o pedido foi executar o sistema e clonar o vídeo do link. Para o preview, pedi 1 minuto sobre outro assunto e uma explicação da metodologia.

Se você ainda não conhece a ferramenta, o [teste de 5 IAs no OpenMotion](/artigos/testei-5-ias-openmotion-motion-design/) mostra como ela gera motion design por código.

## Teste 1: Bygone Philosophy

A cópia levou 26 minutos. O agente comparou quadros vizinhos e separou o vídeo em 166 planos. Ele reaproveitou as imagens e a voz original (que veio junto com a música, numa faixa só) e reconstruiu a montagem, os efeitos e as transições em HTML editável. Para mim, parecia o mesmo vídeo.

No preview, sobre Nietzsche, ele foi buscar imagens no acervo do Metropolitan Museum (The Met), incluindo uma foto do filósofo, sem eu pedir. Também repetiu o rascunho em traço que vira pintura e as linhas pretas cortando a tela, como no canal original. O ponto fraco foi a voz neural (Antônio, da Microsoft). Para modelar um canal de verdade, eu daria mais fontes e mais direção.

## Teste 2: Ember & Shadow

Aqui apareceu o único erro dos três testes. Na cópia, a personagem anda como um pombo: o corpo vai para um lado e a cabeça para o outro. No início, o lápis que escreve não se mexe; só o som aparece.

O preview, *A frequência da chuva*, ficou pronto em 11 minutos. Os cenários são SVG, o movimento é JavaScript com GSAP e os sons (chuva, passos, chiado de rádio e música) foram sintetizados em Python. Dei um feedback genérico: faltava animação na escrita, nas mãos e na caminhada, a cabeça estava desalinhada e o monstrinho não tinha a aura de rabisco. Com essa única rodada, o vídeo melhorou bastante. As mãos ainda tinham falhas e a chuva ficou um pouco irritante, mas o monstrinho ganhou movimento e chegou perto do original.

A única ferramenta externa foi um script meu, em Python, que transcreve vídeos do YouTube.

## Teste 3: Deep Primate

A cópia levou 23 minutos e mapeou 185 cenas. O agente identificou ilustração em aquarela, narração em inglês e legenda com destaque por palavra, e copiou a legenda, a voz, as transições e o tempo entre as imagens. Não achei erro.

O preview conta o dia difícil de um professor na escola. Ele gerou cenas novas de sala de aula no mesmo estilo, com movimentos discretos como o relógio e a dobradura de papel, e a legenda saiu em português.

## Quanto de limite gastou

Os três testes couberam numa sessão de cinco horas do Codex. Bati o limite no meio do Deep Primate, e o agente terminou um minuto depois que retomei. Sem as conversas de explicação, daria para fazer os três clones nesse tempo. No esforço médio talvez saísse o mesmo resultado com menos tokens, mas não testei.

## Sobre as cópias

As cópias reaproveitam as imagens e a voz dos vídeos originais, e o episódio mostra só trechos curtos delas. Os previews, que são vídeos novos, aparecem inteiros, ao lado de cada cópia.

Já estou usando o OpenMotion num canal novo. Devo gravar o registro desse canal, talvez só para os membros.
