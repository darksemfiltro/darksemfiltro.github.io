---
title: "Testei 5 Automações Grátis que Fazem Vídeos para Canal Dark"
description: "Benchmark real de 5 skills e automações open source do GitHub (huashu-art-motion, huashu-motion, cinetic, lanshu e MoneyPrinterTurbo) testadas em 5 modelos de IA com o mesmo roteiro, tempos anotados e prós e contras sem filtro."
type: "video"
category: "automacao"
tags:
  - automacao
  - skills
  - canal-dark
  - opencode
  - codex
  - claude-code
  - video-com-ia
  - benchmark
youtubeTitle: "Testei 5 Automações GRÁTIS que Fazem Vídeos para Canal Dark"
youtubeUrl: "https://www.youtube.com/watch?v=R8qGUfvIExc"
youtubeId: "R8qGUfvIExc"
youtubeThumbnail: "https://i.ytimg.com/vi/R8qGUfvIExc/hqdefault.jpg"
publishedAt: 2026-11-16
featured: true
draft: false
tools:
  - "automacao-catalogo"
  - "clonar-programa"
relatedArticles:
  - "pare-de-pagar-assinatura-clone-seu-proprio-studio-de-canal-dark"
  - "da-para-editar-video-com-ia-de-graca-testei-4-modelos"
  - "a-melhor-assinatura-de-ia-se-voce-for-pobre-opencode"
  - "studio-de-musica-completo-gratuito-ilimitado-yue2-studio"
gists:
  - title: "Prompts completos dos 5 testes + Bônus musical + Narração (Efeito Cobra)"
    url: "https://gist.github.com/darksemfiltro/3869af3c456c24701d8d5b3fcc2e789f"
    description: "Pacote multi-arquivo com o guia rápido, os prompts exatos usados nos 5 testes (huashu-art-motion, huashu-motion, cinetic, lanshu e MoneyPrinterTurbo), o bônus de clipe musical e o texto da narração."
    filesCount: 8
    kind: "gist"
citedLinks:
  - title: "huashu-art-motion"
    url: "https://github.com/alchaincyf/huashu-art-motion"
    note: "Skill open source com 35 estilos artísticos animados 100% em código."
    category: "ferramenta"
  - title: "huashu-motion"
    url: "https://github.com/alchaincyf/huashu-motion"
    note: "Skill de motion editorial, gráficos e tipografia cinética com ducking automático e fundo transparente."
    category: "ferramenta"
  - title: "cinetic"
    url: "https://github.com/Leonxlnx/cinetic"
    note: "Montagem orientada por BPM e batidas usando imagens e vídeos de domínio público."
    category: "ferramenta"
  - title: "lanshu (lanshu-create-ai-presenter-video)"
    url: "https://github.com/cclank/lanshu-create-ai-presenter-video"
    note: "Pipeline de 8 etapas com checagem automatizada, no modo com avatar ou explicador faceless."
    category: "ferramenta"
  - title: "MoneyPrinterTurbo"
    url: "https://github.com/harry0703/MoneyPrinterTurbo"
    note: "Automação clássica com interface web para vídeos de B-roll via Pexels e Pixabay (16:9 e 9:16)."
    category: "ferramenta"
  - title: "OpenCode"
    url: "https://opencode.ai"
    note: "Harness open source usado nos testes com OpenCode Go (US$ 10/mês) para GLM 5.3 Flash e DeepSeek V4.1 Flash."
    category: "ferramenta"
  - title: "Codex (OpenAI)"
    url: "https://chatgpt.com/codex"
    note: "Agente de código da OpenAI usado nos testes com GPT-6.1 Sol."
    category: "ferramenta"
  - title: "Claude Code"
    url: "https://www.claude.com/product/claude-code"
    note: "Harness da Anthropic usado nos testes com Claude Sonnet 5.5."
    category: "ferramenta"
  - title: "Google Antigravity"
    url: "https://antigravity.google"
    note: "Ambiente agêntico do Google usado no teste complementar com Gemini 3.8 Flash."
    category: "ferramenta"
  - title: "Google AI Studio"
    url: "https://aistudio.google.com"
    note: "Ferramenta usada para gerar o áudio padrão de narração compartilhado em todos os testes."
    category: "ferramenta"
  - title: "OpenMontage"
    url: "https://github.com/OpenMontageInc/OpenMontage"
    note: "Automação de estúdio citada como referência comparativa (não testada neste episódio)."
    category: "fonte"
  - title: "GitHub do Dark Sem Filtro (Curadoria em Estrelas)"
    url: "https://github.com/darksemfiltro"
    note: "Perfil oficial com a lista de repositórios favoritados (Stars) de skills, editores e ferramentas."
    category: "guia"
---

Está cheio de guru vendendo "estúdio próprio de canal dark" por **R$ 300 por mês**, jurando que contratou programadores para construir uma tecnologia exclusiva. Na prática, boa parte dessas plataformas pega [skills](/glossario/skill/) e automações abertas que já existem de graça no GitHub, troca a fachada da interface e cobra assinatura mensal em cima disso.

Neste benchmark, testei **5 automações gratuitas do GitHub** na mesma bancada — mais um teste bônus de clipe musical — rodando modelos pagos e acessíveis no **Codex**, **Claude Code**, **OpenCode Go** (US$ 10/mês) e **Antigravity**. Tudo foi entregue cru na tela, sem edição manual posterior, com os tempos exatos anotados e os erros expostos.

> As cinco automações são gratuitas e abertas. O único custo envolvido é a assinatura (ou cota) da IA que você usa para executá-las.

---

## Como o teste foi montado (metodologia)

Para a comparação fazer sentido, todos os modelos receberam a mesma base:

- **Roteiro padrão (1 minuto):** gerado no Gemini (modelo Hidrogênio) explicando o **Efeito Cobra** na Déli colonial britânica — quando o governo pagou recompensa por cobras mortas, a população passou a criá-las em segredo e, após o cancelamento do prêmio, soltou milhares delas na natureza.
- **Mesma narração (`voice.wav`):** áudio único gerado no **Google AI Studio**, compartilhado entre todos os testes (exceto no bônus musical).
- **Prompts genéricos e execução sem intervenção:** um prompt simples para cada skill, sem ficar corrigindo cena por cena no meio do caminho. A ideia foi ver o que cada combinação de skill + modelo entrega de primeira.
- **Modelos e harnesses avaliados:**
  - **GPT-6.1 Sol** no Codex (esforço alto);
  - **Claude Sonnet 5.5** no Claude Code (esforço alto — não foi usado Opus);
  - **GLM 5.3 Flash** no OpenCode Go (esforço máximo);
  - **DeepSeek V4.1 Flash** no OpenCode Go (esforço máximo);
  - **Gemini 3.8 Flash** no Antigravity (esforço alto, incluído de última hora no Teste 1 porque o Gemini Hidrogênio ainda não estava disponível na IDE).

---

## Como instalar qualquer skill do GitHub

Você não precisa saber programar para instalar nenhuma das cinco ferramentas. Existem dois caminhos diretos:

1. **Instalação via agente (mais prática):** copie a URL do repositório no GitHub, abra seu [harness](/glossario/harness/) (OpenCode, Codex, Claude Code ou Antigravity) na pasta do projeto e peça: *"Baixe esta skill, instale no meu computador e me ensine a usar"*.
2. **Download manual:** clique no botão verde **Code → Download ZIP** no GitHub, extraia os arquivos em uma pasta local e abra o agente dentro dela.

Se não quiser depender de vídeo novo para descobrir projetos abertos de vídeo, áudio e edição, acompanhe a aba de **estrelas (Stars)** em [github.com/darksemfiltro](https://github.com/darksemfiltro), onde mantenho uma curadoria contínua.

---

## Visão geral: prós, contras e onde cada skill faz sentido

Antes de olhar os tempos, vale entender o perfil de cada ferramenta para não aplicar o estilo errado no roteiro errado.

### 1. `huashu-art-motion` (35 estilos artísticos em código)

Skill chinesa focada em motion graphics com estética artística desenhada **100% em código** (gravura/xilogravura, estilo Van Gogh, pintura rupestre, 8-bit, anos 1890 e referências inspiradas em canais como Kurzgesagt, Vox e 3Blue1Brown).

- **Prós:** zero risco de conteúdo reutilizado (tudo é gerado do zero via código), identidade visual forte e consistente, e nenhum custo com geradores de imagem ou vídeo.
- **Contras:** prompts internos escritos em chinês (mais difíceis de ler e menos otimizados para modelos menores); renderização feita via navegador simulado consome **muita memória RAM** e não usa a placa de vídeo.
- **Onde encaixa melhor:** canais de história, filosofia, mitologia e psicologia.

### 2. `huashu-motion` (motion editorial, gráficos e tipografia)

Do mesmo autor da anterior, mas voltada a apresentações limpas e didáticas com mais de 15 a 20 estilos de texto cinético, zooms, gráficos e destaques visuais.

- **Prós:** sincronização precisa com a narração, **ducking automático** (abaixa a trilha quando a voz entra) e **exportação com fundo transparente**, permitindo gerar apenas as animações para montar em um editor manual se quiser.
- **Contras:** não gera cenas realistas — é 100% design gráfico, geometria e tipografia.
- **Onde encaixa melhor:** finanças, tecnologia, geopolítica e curiosidades científicas.

### 3. `cinetic` (montagem rítmica com domínio público)

Mais recente e menos manjada que as outras, a `cinetic` funciona como um editor de montagem e finalização guiado pelo som: primeiro analisa o áudio para detectar **BPM e batidas fortes**, depois corta as cenas em cima da onda sonora.

- **Prós:** cortes extremamente precisos na batida; puxa material de acervos gratuitos e de domínio público (**Wikimedia Commons, NASA, Met Museum, Mixkit e Openverse**), reduzindo o risco de copyright; arquitetura muito determinística com scripts Python de verificação (`copy-check.py`, `grammar-score.mjs`), o que permite rodar bem mesmo em modelos mais baratos.
- **Contras:** cerca de 70% do material costuma ser imagem estática animada (há menos vídeos livres que fotos); a busca de assets é otimizada para **inglês** — traduções literais de termos em português podem trazer imagens fora de contexto; estética mais previsível.
- **Onde encaixa melhor:** mini-documentários históricos, astronomia, clipes musicais/visualizadores e shorts de impacto rítmico.

### 4. `lanshu` (`lanshu-create-ai-presenter-video` — linha de montagem em 8 etapas)

Skill chinesa estruturada como uma máquina de estados com **8 etapas verificadas de ponta a ponta** ("juízes" automatizados checam código, áudio, volume e integridade visual antes de avançar). Possui duas rotas: com apresentador/avatar (lip-sync estilo HeyGen, que exige API paga) e sem rosto (*Styled Explainer*, gratuito — usado no teste).

- **Prós:** processo rigoroso de validação etapa por etapa e temas visuais prontos (ficou famosa pelo estilo *casefile*, estilo quadro de investigação policial).
- **Contras:** prompts em chinês; rota de avatar exige API paga; se o tema escolhido não conversar com o roteiro, a tela fica visualmente poluída.
- **Onde encaixa melhor:** mistérios, investigações, casos mal resolvidos e explicadores estruturados (desde que o tema seja escolhido com critério).

### 5. `MoneyPrinterTurbo` (B-roll automático clássico)

Diferente das anteriores, não é apenas uma skill de instruções — é uma aplicação completa com **interface web** (mais próxima de estúdios como o OpenMontage) que gera voz, legendas dinâmicas, trilha e busca clipes reais no **Pexels** e no **Pixabay**.

- **Prós:** extremamente rápida, trabalha sempre com fotos e vídeos reais e já entrega ótimo suporte para **vídeos verticais (9:16)**; excelente base de código para estudar se você pretende construir um estúdio próprio.
- **Contras:** resultado bem mais genérico e defasado frente às skills mais novas; exige cadastrar chave gratuita de API do Pexels/Pixabay, não integra Wikimedia/NASA/Openverse e sofre quando termos traduzidos do português não encontram boas cenas nos bancos.
- **Onde encaixa melhor:** conversão rápida de textos em vídeos curtos/verticais de B-roll ou ponto de partida técnico para adaptação.

---

## Tabela completa do benchmark: tempos e resultados reais

Todos os tempos abaixo foram anotados durante a execução real dos testes (vídeo padrão de 1 minuto sobre o Efeito Cobra; no MoneyPrinterTurbo, a saída final teve 45 segundos).

| Teste / Skill | Modelo (Harness) | Esforço | Tempo | Consumo / Observação principal |
|---|---|---|---:|---|
| **1. huashu-art-motion** | GPT-6.1 Sol (Codex) | Alto | **22 min** | ~20% da janela de 5h. Mais rápido e consistente; pequenos bugs quase imperceptíveis e falta de efeitos sonoros. |
| **1. huashu-art-motion** | Gemini 3.8 Flash (Antigravity) | Alto | **40 min** | Bom para um modelo mais antigo, mas rodou por último e ficou suspeitamente parecido com o resultado do Claude. |
| **1. huashu-art-motion** | Claude Sonnet 5.5 (Claude Code) | Alto | **1 h** | Melhor design, iluminação e incluiu SFX (moedas, transições); pequenos erros de sobreposição (poste na frente da cobra). |
| **1. huashu-art-motion** | GLM 5.3 Flash (OpenCode Go) | Máx. | **1h30** | ~400 mil tokens. Aceitável pelo custo de US$ 10/mês, mas sem SFX, com mais erros e estética mais artificial. |
| **1. huashu-art-motion** | DeepSeek V4.1 Flash (OpenCode Go) | Máx. | **3 h** | Tempo inviável (possível lentidão/overthinking no esforço máximo). Direção de profundidade interessante, mas colocou legenda. |
| **2. huashu-motion** | GPT-6.1 Sol (Codex) | Alto | **26 min** | Mais rápido e estética limpa/séria; novamente pecou por quase não adicionar efeitos sonoros. |
| **2. huashu-motion** | Claude Sonnet 5.5 (Claude Code) | Alto | **38 min** | **Melhor resultado nesta skill**: sem trilha, mas com SFX bem colocados nos gráficos, moedas e porcentagens. |
| **2. huashu-motion** | DeepSeek V4.1 Flash (OpenCode Go) | Máx. | **2h50** | Caprichou em trilha e efeitos sonoros (o oposto do GPT), resultado OK, mas quase 3h de espera. |
| **3. cinetic** | GPT-6.1 Sol (Codex) | Alto | **50 min** | **Melhor resultado no cinetic**: imersão forte e sincronia precisa entre narração e imagens de domínio público (colocou legenda com faixa preta). |
| **3. cinetic** | DeepSeek V4.1 Flash (OpenCode Go) | Máx. | **2h50** | Melhor direção de som e transições suaves, mas falhou no básico: cenas desalinhadas com a narração. |
| **3. cinetic** | Claude Sonnet 5.5 (Claude Code) | Alto | **3 h** | Visual bonito e boas transições entre blocos, mas repetiu muitas imagens e falhou na busca — não justificou 3 horas. |
| **4. lanshu (casefile)** | GPT-6.1 Sol (Codex) | Alto | **36 min** | **Melhor resultado e mais rápido**: mais minimalista, melhores zooms e puxou imagens mais reais (moedas, locais, cobras). |
| **4. lanshu (casefile)** | Claude Sonnet 5.5 (Claude Code) | Alto | **1h07** | Poluído e sobrecarregado demais para este roteiro. |
| **4. lanshu (casefile)** | DeepSeek V4.1 Flash (OpenCode Go) | Máx. | **2h50** | Muito poluído, legenda ruim e excesso de elementos simultâneos. |
| **5. MoneyPrinterTurbo** | Claude Sonnet 5.5 (Claude Code) | Alto | **6 min** | Gerou 45s de vídeo de B-roll (Pexels/Pixabay). Muito rápido e com trilha razoável, porém visual genérico. |

> **Nota sobre a lentidão no OpenCode:** os tempos de 2h50 a 3h no DeepSeek V4.1 Flash provavelmente sofreram com sobrecarga local (vários testes rodando em paralelo), horário de pico nos servidores chineses ou excesso de raciocínio (*overthinking*) no esforço máximo. Vale testar no seu computador com esforço menor para comparar.

---

## Bônus: clipe musical na batida com `cinetic`

Para explorar o ponto mais forte do `cinetic`, rodei um teste extra no **Codex (GPT-6.1 Sol)** usando uma faixa estilo anime produzida no [YuE2 Studio](/artigos/studio-de-musica-completo-gratuito-ilimitado-yue2-studio/) (o estúdio gratuito de música local mostrado no episódio anterior).

- Como acervos públicos (Mixkit, NASA, Wikimedia) não têm clipes de anime, o tema visual não casou com a letra — erro meu na escolha da música para esse tipo de banco.
- Mesmo assim, o teste provou duas coisas importantes: ele usou praticamente **100% de vídeo real em movimento** e cravou os cortes no ritmo da bateria (como cenas de relâmpagos piscando em sincronia exata com o clímax da faixa). Para canais de visualizadores musicais, astronomia ou montagens rítmicas, o potencial é absurdo.

---

## O que aprendi olhando os 5 testes lado a lado

### 1. O tempo de produção não escala de forma linear

Um erro comum é olhar *"22 minutos para 1 minuto de vídeo"* e concluir que um vídeo de 10 minutos levaria quase 4 horas. **Não funciona assim.**

Boa parte da execução tem tempo quase fixo (instalação, setup, transcrição e estruturação). O maior gargalo em todos os modelos é a fase de **auditoria visual no navegador** — quando o agente abre o render, tira capturas de tela e confere se há textos sobrepostos ou erros de acentuação.

Na prática, com uma assinatura padrão de US$ 20/mês (Codex ou Claude Code):

- **Vídeos longos (15 a 20+ minutos):** dá para gerar cerca de **1 vídeo por janela de 5 horas** (3 a 4 vídeos por dia com dedicação).
- **Vídeos curtos / Shorts:** facilmente na faixa de **10 vídeos por dia** (e ainda mais se você reduzir o esforço de alto para médio ou baixo).

### 2. GPT-6.1 Sol vs. Claude Sonnet 5.5 vs. OpenCode Go

- **GPT-6.1 Sol (Codex):** campeão em velocidade, economia de [tokens](/glossario/token/) e consistência. Tem estética mais minimalista e contida, errando menos em tarefas diretas. Ponto fraco recorrente: quase sempre ignora [sound design](/glossario/sound-design/) (efeitos sonoros) quando o prompt não exige explicitamente.
- **Claude Sonnet 5.5 (Claude Code):** mais refinado em design, iluminação e efeitos sonoros. Em compensação, tem tendência a *overengineering* (tenta colocar elementos demais na mesma tela) e consome mais da cota.
- **OpenCode Go (US$ 10/mês):** limites muito mais folgados e metade do preço dos planos tradicionais — o gargalo nesses testes foi velocidade, não cota.

### 3. Curadoria de estilo e direção de som ainda são trabalho seu

No Teste 4 (`lanshu`), o resultado ficou desconfortável de assistir não porque a skill é ruim, mas porque eu apliquei um tema de dossiê investigativo (*casefile*) em uma parábola econômica curta. Nenhuma IA substitui bom senso de direção de arte.

O mesmo vale para **trilha sonora e efeitos sonoros**: a maioria dos criadores negligencia essa camada e deixa a IA decidir no automático. É justamente o cuidado com ritmo, som e coerência visual que separa um canal assistível de mais um lote de [IA slop](/glossario/ia-slop/).

---

## Por que testar antes de assinar qualquer "estúdio" de R$ 300/mês

Você não precisa comprar caixa-preta de ninguém para começar a automatizar partes do seu canal. Todas as cinco ferramentas acima — além de projetos abertos do próprio Dark Sem Filtro, como a [Automação Catálogo](/ferramentas/automacao-catalogo/) e a skill [Clonar Programa](/ferramentas/clonar-programa/) — permitem ler o código, entender como a montagem funciona e adaptar o fluxo exatamente ao estilo do seu canal.

Se você ainda não domina conceitos como harness, skills e janela de contexto, comece pelo [Curso Gratuito de IA para Criadores](/cursos/ia-para-criadores/) antes de sair instalando tudo de uma vez.

Os prompts exatos usados nos cinco testes (incluindo o bônus musical e a narração padrão do Efeito Cobra) estão reunidos no **GitHub Gist multi-arquivo** no topo desta página e também no comentário fixado do vídeo. Teste em estilos e níveis de esforço diferentes — e use o tempo economizado para melhorar o que realmente retém público: roteiro, direção e curadoria.
