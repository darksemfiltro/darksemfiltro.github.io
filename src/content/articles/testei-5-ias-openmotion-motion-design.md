---
title: "OpenMotion: testei 5 IAs em 5 estilos de motion design"
description: "Comparativo de cinco IAs no OpenMotion com 23 demonstrações, custos de API, tempos, tokens, prompts e os WAVs usados nos testes."
type: "video"
category: "edicao"
tags:
  - openmotion
  - motion-design
  - video-com-ia
  - benchmark
  - canal-dark
youtubeTitle: "Testei 5 IAs fazendo motion design no OpenMotion (e quanto custa cada vídeo)"
youtubeUrl: "https://www.youtube.com/watch?v=dn_E8VxF8TM"
youtubeId: "dn_E8VxF8TM"
youtubeThumbnail: "https://darksemfiltro.github.io/downloads/openmotion-40/capa-openmotion-40.jpg"
publishedAt: 2026-11-23
featured: true
draft: false
tools:
  - "automacao-catalogo"
  - "darkniche"
relatedArticles:
  - "testei-5-automacoes-gratis-que-fazem-videos-para-canal-dark"
  - "da-para-editar-video-com-ia-de-graca-testei-4-modelos"
  - "pare-de-pagar-assinatura-clone-seu-proprio-studio-de-canal-dark"
gists:
  - title: "OpenMotion: prompts, roteiros e resultados dos testes"
    url: "https://gist.github.com/darksemfiltro/e6bface78245648569c809b2e7cff4a7"
    description: "Cinco estilos principais, três estilos bônus, três clipes e a tabela das 23 demonstrações, com link para os WAVs de narração."
    filesCount: 5
    kind: "gist"
citedLinks:
  - title: "OpenMotion no GitHub"
    url: "https://github.com/nexu-io/openmotion"
    note: "Repositório do Studio mostrado na abertura."
    category: "ferramenta"
  - title: "Codex"
    url: "https://openai.com/codex/"
    note: "Agente das rodadas do GPT-6.2 Sol."
    category: "ferramenta"
  - title: "Claude Code"
    url: "https://code.claude.com/docs/en/overview"
    note: "Agente das rodadas de Opus e Sonnet."
    category: "ferramenta"
  - title: "Google Antigravity"
    url: "https://antigravity.google/"
    note: "Agente das rodadas do Gemini 4 Neon."
    category: "ferramenta"
  - title: "OpenCode"
    url: "https://opencode.ai/"
    note: "Agente das rodadas do DeepSeek."
    category: "ferramenta"
  - title: "Google AI Studio (voz)"
    url: "https://aistudio.google.com/generate-speech"
    note: "Playground de voz dos roteiros."
    category: "ferramenta"
  - title: "Artificial Analysis"
    url: "https://artificialanalysis.ai/leaderboards/models"
    note: "Índice de modelos mostrado no episódio."
    category: "fonte"
  - title: "EPE · Balanço Energético Nacional 2025"
    url: "https://www.epe.gov.br/pt/imprensa/noticias/epe-publica-o-relatorio-sintese-do-balanco-energetico-nacional-2025"
    note: "Ano-base 2024, referência do editorial de dados."
    category: "fonte"
  - title: "NASA · Apollo 13"
    url: "https://www.nasa.gov/mission/apollo-13/"
    note: "Contexto histórico da missão retratada."
    category: "fonte"
  - title: "NASA · Ilusão da Lua"
    url: "https://science.nasa.gov/solar-system/moon/the-moon-illusion-why-does-the-moon-look-so-big-sometimes/"
    note: "Referência científica do bônus de colagem."
    category: "fonte"
  - title: "Banco Central · PTAX"
    url: "https://ptax.bcb.gov.br/ptax_internet/consultarTodasAsMoedas.do?method=consultaTodasMoedas"
    note: "Cotação de venda de 19/11/2026 usada na comparação."
    category: "fonte"
---

Três versões do mesmo documentário da Apollo 13 colocam a diferença de custo em perspectiva. O DeepSeek levou 2h30 e saiu por R$ 2,04 na estimativa de API. O GPT-6.2 Sol levou 13min10s e saiu por R$ 9,67. O Gemini 4 Neon com Swarm levou 2h e ficou perto de R$ 324,68. Os três receberam o mesmo roteiro e a mesma narração.

## Onde baixar os materiais

- [Oito WAVs de narração usados no teste, em um ZIP](https://darksemfiltro.github.io/downloads/openmotion-40/narracoes-openmotion-40.zip).
- Os prompts, roteiros e direções de voz estão no Gist vinculado acima.
- [Resultados das 23 demonstrações em CSV](https://darksemfiltro.github.io/downloads/openmotion-40/resultados-openmotion.csv).

## Como o OpenMotion entra no fluxo

O OpenMotion é um estúdio de código aberto para criar vídeos com HTML, CSS e JavaScript e exportar o resultado para MP4. BYOA significa usar o seu agente. BYOK significa usar as suas chaves quando a integração precisa de acesso à API. O Studio abre a composição para revisão. A tela do editor aparece no tour e as rodadas foram executadas a partir de Codex, Claude Code, OpenCode e Antigravity. [Repositório oficial do OpenMotion](https://github.com/nexu-io/openmotion)

Os cinco desafios compartilham o procedimento de teste. Cada desafio tem seu próprio roteiro e reaproveita a mesma narração nas rodadas daquele estilo. O teste compara as combinações de modelo, esforço e agente usadas no vídeo. Mudanças nessas configurações podem alterar tempo, custo e acabamento.

## O que saiu em cada estilo

| Estilo | O que o prompt pedia | O que pesou no comparativo |
| --- | --- | --- |
| Quadro branco | Desenhar os pares para explicar o paradoxo dos aniversários. | O Opus deixou o raciocínio mais fácil de seguir para quem chega ao tema agora. O GPT custou R$ 13,30 pela estimativa de API e o Opus, R$ 48,04. |
| Estações em 3D | Explicar a inclinação da Terra e as estações nos hemisférios. | O Opus ficou em primeiro no ranking visual do episódio. O Gemini teve mais dinamismo que o GPT, embora tenha levado 4h40. |
| Editorial de dados | Explicar os percentuais de renováveis na matriz elétrica e na matriz energética do Brasil. | O GPT teve o acabamento preferido na bancada. O Opus entregou em 16 min, frente a 40 min do GPT, com custo estimado quase igual. |
| Didático 2D | Fazer a fila crescer à vista do espectador a partir de entradas e saídas. | GPT e Sonnet empataram na preferência visual. O GPT terminou em 12min19s e teve custo estimado em R$ 8,19. |
| Apollo 13 | Contar como a tripulação adaptou um filtro para remover CO₂. | Claude Sonnet 5.5 teve o acabamento preferido. No Antigravity, o Swarm levou 37 minutos a mais e custaria cerca de 5,4 vezes o Gemini individual. |

O editorial usa o BEN 2025, ano-base 2024. Os 88,2% são a participação de renováveis na matriz elétrica e os 50% se referem à matriz energética. O episódio tem seis versões da Apollo 13 porque o Gemini entrou em duas configurações. Em 52:28, a fala anuncia ChatGPT e a demonstração seguinte é a do DeepSeek, identificado na tela. [Balanço Energético Nacional da EPE](https://www.epe.gov.br/pt/imprensa/noticias/epe-publica-o-relatorio-sintese-do-balanco-energetico-nacional-2025) · [Apollo 13 na NASA](https://www.nasa.gov/mission/apollo-13/)

## Quanto custaram as 23 demonstrações

O cálculo estima quanto custaria pela API a inferência observada em cada rodada. Foram usadas as tarifas públicas consultadas em 22/11/2026 e a PTAX de venda de R$ 5,8889 por US$ 1, de 19/11/2026. A conta exclui assinatura, render, geração de mídia, voz e impostos.

**Tokens anotados** são a leitura registrada durante o teste. **Tokens processados** somam as chamadas da sessão, incluindo releituras de contexto em cache. A fatura depende da tarifa de cada categoria de token. As contagens de Gemini 3D e Swarm têm lacunas, sinalizadas com ~ nos custos. As rodadas de DeepSeek usaram a tarifa fora do pico.

Fontes para o cálculo: [PTAX de referência](https://ptax.bcb.gov.br/ptax_internet/consultarTodasAsMoedas.do?method=consultaTodasMoedas), [OpenAI](https://developers.openai.com/api/docs/models/gpt-6.2-sol), [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing#model-pricing), [Google](https://aistudio.google.com/docs/pricing#gemini-4-neon) e [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing/).

| Estilo | Modelo e esforço | Tempo de geração | Tokens anotados | Tokens processados | API estimada |
| --- | --- | --- | ---: | ---: | ---: |
| Quadro branco | GPT-6.2 Sol · Médio | 21min31s | 160.000 | 17.007.080 | R$ 13,30 |
| Quadro branco | Claude Opus 5.5 · Alto | 27min | 346.000 | 15.196.962 | R$ 48,04 |
| 3D | Gemini 4 Neon · Extra alto | 4h40 | — | 10.460.283 | ~R$ 79,06 |
| 3D | GPT-6.2 Sol · Médio | 40min | 183.000 | 30.264.871 | R$ 22,59 |
| 3D | Claude Opus 5.5 · Alto | 36min | 411.000 | 20.823.810 | R$ 62,83 |
| Dados | Claude Opus 5.5 · Alto | 16min | 266.000 | 12.453.036 | R$ 33,57 |
| Dados | GPT-6.2 Sol · Médio | 40min | 237.000 | 43.644.745 | R$ 33,73 |
| Didático 2D | GPT-6.2 Sol · Médio | 12min19s | 175.628 | 8.237.347 | R$ 8,19 |
| Didático 2D | DeepSeek V4.1 Flash 1017 · Máximo | 2h00 | 517.000 | 70.213.424 | R$ 2,67 |
| Didático 2D | Claude Sonnet 5.5 · Extra alto | 50min | 466.200 | 25.277.181 | R$ 46,19 |
| Didático 2D | Claude Opus 5.5 · Alto | 41min | 399.300 | 18.147.072 | R$ 59,50 |
| Documentário | Gemini 4 Neon · Extra alto | 1h23 | — | 11.837.723 | R$ 59,80 |
| Documentário | Gemini 4 Neon · Swarm | 2h00 | — | 22.917.019 | ~R$ 324,68 |
| Documentário | DeepSeek V4.1 Flash 1017 · Máximo | 2h30 | 411.000 | 58.487.829 | R$ 2,04 |
| Documentário | GPT-6.2 Sol · Médio | 13min10s | 190.683 | 9.876.336 | R$ 9,67 |
| Documentário | Claude Sonnet 5.5 · Extra alto | 42min | 433.500 | 19.511.995 | R$ 32,13 |
| Documentário | Claude Opus 5.5 · Alto | 43min | 434.100 | 27.912.087 | R$ 69,54 |
| Tipografia cinética | GPT-6.2 Sol · Médio | 10min | 151.000 | 6.134.715 | R$ 6,51 |
| Colagem e recorte | GPT-6.2 Sol · Médio | 13min | 158.000 | 5.481.091 | R$ 6,30 |
| Hiperdinâmico | GPT-6.2 Sol · Médio | 16min | 200.000 | 11.160.538 | R$ 10,74 |
| Clipe PT-BR | GPT-6.2 Sol · Médio | 20min | 165.000 | 10.881.894 | R$ 10,17 |
| Clipe inglês | GPT-6.2 Sol · Médio | 45min | 220.000 | 33.104.845 | R$ 27,16 |
| Clipe instrumental | GPT-6.2 Sol · Médio | 45min | 259.000 | 22.462.229 | R$ 20,65 |

O DeepSeek teve os dois menores custos estimados e levou duas horas ou mais em ambas as rodadas. No Codex Plus, o apresentador observou quatro a cinco curtos por janela de cinco horas no lote que gravou. A cota pode variar com o uso da conta, a complexidade do vídeo e o plano. O vídeo dá ao GPT-6.2 Sol a preferência geral de custo-benefício e ao Sonnet a preferência no acabamento do documentário.

## Bônus

A partir de **1:05:14**, o corte exibe tipografia cinética, colagem e recorte, um curta hiperdinâmico e três clipes musicais. As seis peças foram feitas com GPT-6.2 Sol em esforço médio. O mesmo Gist reúne os prompts dessas rodadas.
