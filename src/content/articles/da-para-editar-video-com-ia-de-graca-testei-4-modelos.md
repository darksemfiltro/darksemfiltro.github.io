---
title: "Dá para Editar Vídeo com IA de Graça? Testei 4 Modelos (2 Grátis)"
description: "Testei a skill gratuita Editor V1 (NextPhase) em 4 modelos — GLM 5.3 Flash, DeepSeek 4.1 Flash, GPT-6.1 Sol e Claude Sonnet 5.5 — na mesma tarefa de vídeo educativo de 1 minuto, com tempos reais, prós, contras e consumo no OpenCode Go."
type: "video"
category: "edicao"
tags:
  - edicao
  - video-com-ia
  - skills
  - opencode
  - codex
  - claude-code
  - deepseek
  - glm
youtubeTitle: "Dá para editar vídeo com IA de graça? Testei 4 modelos (2 grátis)"
youtubeUrl: "https://www.youtube.com/watch?v=SOfTBm2ZY5s"
youtubeId: "SOfTBm2ZY5s"
youtubeThumbnail: "https://i.ytimg.com/vi/SOfTBm2ZY5s/hqdefault.jpg"
publishedAt: 2026-10-28
featured: false
draft: false
tools: []
relatedArticles:
  - "testei-5-automacoes-gratis-que-fazem-videos-para-canal-dark"
  - "a-melhor-assinatura-de-ia-se-voce-for-pobre-opencode"
  - "harness-engineering-e-skills-ia"
  - "tecnicas-reais-de-edicao-de-video-para-youtube"
gists: []
citedLinks:
  - title: "Vídeo original do Jad (OpenCode + GLM 5.3)"
    url: "https://www.youtube.com/watch?v=S5Y3Hp2P740"
    note: "Vídeo original que apresentou a edição gratuita com OpenCode e inspirou este comparativo."
    category: "video"
  - title: "Comunidade NextPhase (Skool)"
    url: "https://www.skool.com/nextphase-5790"
    note: "Comunidade do Jad onde o arquivo da skill Editor V1 é disponibilizado."
    category: "fonte"
  - title: "OpenCode"
    url: "https://opencode.ai"
    note: "Harness gratuito e open source usado para testar os dois modelos grátis (GLM 5.3 Flash e DeepSeek 4.1 Flash)."
    category: "ferramenta"
  - title: "OpenCode no Windows (WSL)"
    url: "https://opencode.ai/docs/windows-wsl"
    note: "Guia oficial para rodar o OpenCode no Windows usando WSL."
    category: "guia"
  - title: "Codex CLI (OpenAI)"
    url: "https://learn.chatgpt.com/docs/codex/cli"
    note: "Documentação do harness da OpenAI usado no teste com GPT-6.1 Sol."
    category: "guia"
  - title: "Claude Code (Anthropic)"
    url: "https://code.claude.com/docs/en/overview"
    note: "Documentação oficial do Claude Code usado no teste com Claude Sonnet 5.5."
    category: "guia"
  - title: "Google Antigravity"
    url: "https://antigravity.google"
    note: "IDE agêntica do Google onde a skill Editor V1 também foi instalada."
    category: "ferramenta"
  - title: "OmniVoice"
    url: "https://github.com/k2-fsa/OmniVoice"
    note: "Gerador de voz local detectado e utilizado automaticamente pelo Claude Sonnet 5.5."
    category: "ferramenta"
  - title: "GLM 5.3 (Documentação Z.ai)"
    url: "https://docs.z.ai"
    note: "Documentação oficial da família de modelos GLM testada gratuitamente no OpenCode."
    category: "guia"
  - title: "DeepSeek 4.1 (Documentação da API)"
    url: "https://api-docs.deepseek.com"
    note: "Documentação oficial dos modelos DeepSeek testados gratuitamente no OpenCode."
    category: "guia"
---

Editar vídeo com inteligência artificial virou a moda do momento — e, curiosamente, muitos dos mesmos gurus que no início do ano diziam que "edição não servia para nada" agora estão vendendo assinaturas caras de "estúdios completos de edição".

A pergunta prática é outra: **dá para editar vídeo com IA de graça, sem assinar estúdio nenhum?** Para responder com teste real e não com opinião solta, peguei uma [skill](/glossario/skill/) gratuita que está circulando forte lá fora, instalei nos meus [harnesses](/glossario/harness/) e coloquei **quatro modelos de IA** (dois totalmente gratuitos e dois pagos) para executar exatamente o mesmo vídeo. O próprio episódio no YouTube foi editado por IA usando essa lógica.

---

## O que é a skill Editor V1 (e de onde ela veio)

Antes de tudo, honestidade intelectual: a skill usada aqui **não é minha**. O **Editor V1** foi criado pelo **Jad**, da comunidade gringa **NextPhase** (hospedada no Skool, plataforma que virou o novo ponto de encontro de criadores internacionais). No vídeo original dele, o foco era editar com **OpenCode + GLM 5.3** de forma gratuita.

Para quem ainda não viu o [Curso Gratuito de IA para Criadores](/cursos/ia-para-criadores/), uma **skill** é um documento de texto estruturado que fica salvo no seu computador e ensina ao agente um passo a passo detalhado de execução, sem você precisar colar prompts gigantes toda vez.

Um detalhe importante sobre o experimento: o Editor V1 foi desenhado principalmente para vídeos em que alguém **aparece falando para a câmera** (*talking head*) ou com um personagem base. Neste teste, eu tirei a skill da zona de conforto e pedi para cada modelo **construir um vídeo educativo de 1 minuto do zero**, sem gravação de rosto, apenas com narração em português e fórmulas animadas sobre **equação do 2º grau** (`ax² + bx + c = 0`, Delta e Bhaskara).

---

## Instalação e teste inicial de 7 segundos

O processo de instalação levou literalmente **2 minutos**:

1. Baixei o arquivo da skill pela comunidade NextPhase para a pasta `Downloads`.
2. Abri o **Codex** (GPT-6.1 Sol — mas qualquer modelo dá conta dessa etapa) e pedi para ele instalar a skill de uma vez em todos os harnesses que uso: **OpenCode**, **Claude Code**, **Codex** e **Antigravity**.
3. Pedi dois prompts simples de teste: primeiro, renderizar a **prévia de 7 segundos** que já vem na skill para instalar dependências e validar o ambiente; depois, gerar o vídeo real de 1 minuto.

No teste de 7 segundos — rodado **100% grátis** no OpenCode com **GLM 5.3 Flash** — o processo todo levou cerca de **4 minutos** e já entregou um clipe bem promissor.

---

## Os 4 modelos na mesma tarefa: tabela comparativa

Todos os quatro modelos receberam o mesmo pedido simples (sem refinamento avançado de prompt e em uma única tentativa): criar um vídeo educativo de 1 minuto em português sobre equação do 2º grau aplicando os recursos visuais do Editor V1.

| Modelo | Harness | Plano | Esforço | Tempo total | Comportamento e destaque |
|---|---|---|---|---:|---|
| **GLM 5.3 Flash** | OpenCode | **Grátis** | Default (padrão) | **~1 h** | Janela de 200k tokens encheu rápido e exigiu **2 compactações de sessão**. Funcional, mas mais lento e simples. |
| **DeepSeek 4.1 Flash** | OpenCode | **Grátis** | Máximo | **39 min** | Criou **storyboard** antes de montar e organizou arquivos encadeados; também compactou a sessão. **Melhor entre os grátis.** |
| **GPT-6.1 Sol** | Codex | Pago | Alto | **15 min** | Ativou **modo plano** (apresentou roteiro antes). Mais rápido, limpo, quase sem erros e com bons cliques de SFX. |
| **Claude Sonnet 5.5** | Claude Code | Pago | Alto | **38 min** *(5 min plano + 33 min voz/render)* | Apresentou plano, detectou sozinho meu **OmniVoice** local e criou identidade visual mais forte e dinâmica. |

---

## Análise honesta de cada modelo

### 1. GLM 5.3 Flash (OpenCode — Grátis)

- **Tempo:** cerca de **1 hora** para 1 minuto de vídeo.
- **Ressalva justa:** por distração minha, deixei o esforço no modo **default** (provavelmente `low`) em vez de colocar em `max`. Se você testar no máximo, tende a conseguir um resultado melhor que o exibido no vídeo.
- **O gargalo do plano gratuito:** a [janela de contexto](/glossario/janela-de-contexto/) grátis no OpenCode é de **200 mil tokens**. No meio da tarefa eu já tinha batido 170 mil tokens, obrigando o sistema a **compactar a sessão duas vezes** — algo que costuma degradar um pouco a memória de detalhes. Ainda assim, terminou o vídeo de graça.

### 2. DeepSeek 4.1 Flash (OpenCode — Grátis)

- **Tempo:** **39 minutos** (cerca de 20 minutos mais rápido que o GLM), rodando no esforço **máximo**.
- **Diferencial:** antes de sair renderizando, montou um **storyboard** completo e estruturou uma sequência limpa de arquivos dependentes entre si. Também precisou compactar a sessão por causa do teto de 200 mil tokens.
- **Veredito:** foi o **meu favorito entre os dois gratuitos**. Trabalhou melhor a trilha, o som, as transições e a clareza da explicação. Como GLM e DeepSeek têm níveis próximos de inteligência em benchmarks, boa parte dessa diferença pode ter vindo do esforço máximo ativado aqui.

### 3. GPT-6.1 Sol (Codex — Pago)

- **Tempo:** **15 minutos** — o mais rápido com folga.
- **Diferencial de harness:** mesmo com permissão total liberada, o Codex primeiro entrou em **modo de planejamento** e mostrou o roteiro para eu aprovar antes de sair executando.
- **Veredito:** o famoso **"café com leite bem feito"**. Praticamente não errou nada, escolheu uma voz bem aceitável e, embora sem trilha sonora, colocou efeitos sonoros de digitação coerentes e sem exagero. Ficou acima dos dois modelos gratuitos — lembrando sempre que aqui estamos comparando uma assinatura paga contra modelos de custo zero.

### 4. Claude Sonnet 5.5 (Claude Code — Pago)

- **Tempo:** **5 minutos** para plano e roteiro + **33 minutos** para geração de voz e renderização (**38 minutos no total**). Segundo o próprio relatório de execução, o maior tempo foi gasto na síntese de voz.
- **Diferencial de contexto:** além de montar plano e storyboard, o Claude leu o ambiente muito mais fundo que os outros. Enquanto os três anteriores usaram vozes automáticas padrão do sistema, o Claude detectou sozinho a minha central local de voz (**Voice Lab** com **OmniVoice**), identificou que eu tinha mudado pastas de lugar e sugeriu corrigir o caminho para gerar a narração por lá.
- **Veredito:** o Claude é aquele "funcionário que quer fazer mais do que foi pedido". Trouxe muito mais movimento, identidade visual marcante, originalidade e dinamismo — **o melhor resultado geral** nesses critérios. O lado ruim do excesso de capricho é errar em detalhes simples de vez em quando (sobreposições, fundos de caixas e ritmo agitado demais para um explicador curto).

> **Lição prática sobre áudio:** como eu só cliquei em "OK" no Claude sem pedir música de fundo, ele entregou sem trilha sonora. Inteligência artificial não adivinha sua direção: **você continua sendo a cabeça do projeto** e precisa especificar voz, trilha e estilo.

---

## Grátis ou pago: vale a pena assinar o OpenCode Go?

A resposta curta é: **sim, dá para editar vídeo com IA de graça.** Com OpenCode + DeepSeek 4.1 Flash ou GLM 5.3 Flash você já consegue produzir resultados muito acima do que a maioria dos iniciantes entrega manualmente — só precisa aceitar tempos maiores (30 a 60 minutos), filas de servidor e a compactação da janela de 200 mil tokens.

Agora, se você puder investir cerca de **R$ 50/mês** (metade do valor de uma assinatura padrão de US$ 20), o plano **OpenCode Go** entrega o melhor custo-benefício que testei até hoje (veja a análise completa no artigo sobre [a melhor assinatura de IA no OpenCode](/artigos/a-melhor-assinatura-de-ia-se-voce-for-pobre-opencode/)).

Para não ficar na teoria, abri na tela o meu painel real de uso após **uma semana completa** de assinatura renovada:

- **Consumo na semana:** aproximadamente **500 milhões de tokens**;
- **Impacto no limite mensal:** apenas **3% do total do mês** (com 23 dias ainda restantes até o reset).

Você ganha janelas maiores, modelos mais rápidos e folga de sobra para testar e ajustar sem ficar travado em compactação a cada vídeo.

---

## O ponto central

O Editor V1 é apenas uma ferramenta de entrada — e já demonstra por que não faz sentido pagar caro em "estúdios milagrosos" vendidos por quem ontem dizia que edição não importava. Baixe um harness gratuito como o OpenCode, teste com uma skill aberta, observe onde a IA acerta e onde precisa de direção humana e vá adaptando o fluxo para o seu canal.
