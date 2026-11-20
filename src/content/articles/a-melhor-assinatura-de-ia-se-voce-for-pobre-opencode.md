---
title: "A Melhor Assinatura de IA se Você for Pobre: OpenCode e OpenCode Go na Prática"
description: "Por que o OpenCode virou peça fixa na minha produção de canais dark: modelos gratuitos (DeepSeek V4.1 Flash e Stealth), Zen vs. Go vs. Go Plus, 2,5 bilhões de tokens sem estourar cota, acesso remoto pelo celular e as erratas obrigatórias."
type: "video"
category: "inteligencia-artificial"
tags:
  - youtube
  - sem-filtro
  - canal-dark
  - ia
  - opencode
  - harness
  - deepseek
  - custos
  - ferramentas
youtubeTitle: "A melhor assinatura de IA se você for pobre"
youtubeUrl: "https://www.youtube.com/watch?v=imkNNpO6Tko"
youtubeId: "imkNNpO6Tko"
youtubeThumbnail: "https://i.ytimg.com/vi/imkNNpO6Tko/hqdefault.jpg"
publishedAt: 2026-10-16
featured: false
draft: false
tools: []
relatedArticles:
  - "da-para-editar-video-com-ia-de-graca-testei-4-modelos"
  - "testei-5-automacoes-gratis-que-fazem-videos-para-canal-dark"
  - "harness-engineering-e-skills-ia"
  - "curso-completo-de-ia-para-criadores-de-canais-dark"
gists: []
citedLinks:
  - title: "OpenCode (Site Oficial e Download)"
    url: "https://opencode.ai/"
    note: "Harness open source e agnóstico de modelo para terminal, desktop e editores."
    category: "ferramenta"
  - title: "OpenCode Go — Assinatura Mensal"
    url: "https://opencode.ai/go"
    note: "Plano mensal de US$ 10/mês mostrado e recomendado no vídeo."
    category: "ferramenta"
  - title: "OpenCode Zen — Pagamento por Uso"
    url: "https://opencode.ai/zen"
    note: "Modelo pré-pago para rodar modelos abertos e chineses pagando conforme o consumo."
    category: "ferramenta"
  - title: "Documentação e Instalação do OpenCode"
    url: "https://opencode.ai/docs/"
    note: "Guia oficial de instalação no Windows, macOS, Linux, app desktop e IDEs."
    category: "guia"
  - title: "Regras e Limites do OpenCode Go"
    url: "https://opencode.ai/v2/docs/console/go/"
    note: "Tabela oficial de limites por janela de 5 horas, semanal e teto mensal por modelo (em dólares)."
    category: "fonte"
  - title: "Artificial Analysis — Leaderboard de Modelos"
    url: "https://artificialanalysis.ai/leaderboards/models"
    note: "Ranking independente usado no vídeo para comparar DeepSeek, Muse Spark, Mimo e fronteira."
    category: "fonte"
---

O estopim para gravar este episódio foi a entrada do **DeepSeek V4.1 Flash** gratuitamente dentro do **OpenCode**. Eu já citava a ferramenta no [curso gratuito de IA para criadores](/cursos/ia-para-criadores/), mas aqui abri meu painel real de uso para mostrar o que dá para rodar de graça, por que pago o **OpenCode Go (US$ 10/mês)** e quais modelos escolher para não queimar a cota à toa.

Antes de seguir, leia com atenção os **dois avisos obrigatórios** publicados na descrição e nos comentários fixados do vídeo:

> **Aviso importante de privacidade:** os modelos **gratuitos** usam seus dados para treinamento da IA — isso está nos termos de uso (não é exclusividade do OpenCode; quase toda empresa faz o mesmo em planos grátis). Evite enviar chaves privadas, documentos sigilosos ou dados sensíveis nesses modelos sem estar ciente disso.

> **Errata oficial sobre a tabela de limites:** o plano **OpenCode Go custa US$ 10/mês** e **todos os valores da tabela de limites estão em dólares (US$)**, não em reais. Em alguns momentos da gravação falei "reais" por engano ao ler a tabela (ex.: "15 reais", "60 reais", "80 reais") — o correto é **US$ 15, US$ 60 e US$ 80**. O valor cobrado em reais no seu cartão varia conforme câmbio e taxas. Além disso, as opções gratuitas listadas refletem o cenário de **15/10/2026** e podem mudar.

---

## O que é o OpenCode (e por que sair dos chatbots web)

Usar IA só pelo navegador (`chatgpt.com`, `gemini.com`) já ficou para trás para quem produz canais dark com roteiros estruturados, pesquisa e automação. Para o agente ler arquivos, rodar scripts e executar tarefas no seu computador, você precisa de um **[harness](/glossario/harness/)** — exatamente a categoria do **Claude Code**, do **Codex** e do **OpenCode**.

Abri os três lado a lado no terminal para deixar a diferença evidente:

| Harness | Preço da ferramenta | Quais modelos aceita |
|---|---|---|
| **Claude Code** | Exige assinatura paga da Anthropic | Apenas modelos da Anthropic (Opus, Fable, Haiku, Sonnet) |
| **Codex** | Exige assinatura paga da OpenAI | Apenas modelos da OpenAI (Luna, Sol, Terra, Astra) |
| **OpenCode** | **Gratuito e open source** | **Agnóstico de modelo** — dezenas de provedores e modelos gratuitos |

Não ficar preso a uma única empresa importa por um motivo prático: preços sobem, limites mudam e modelos oscilam. No OpenCode você troca de modelo ou provedor no mesmo fluxo sem refazer sua esteira.

---

## Modelos gratuitos: DeepSeek V4.1 Flash e modelos Stealth

Sem pagar assinatura nenhuma, basta digitar `free` no seletor de modelos para acessar o catálogo gratuito do momento.

### DeepSeek V4.1 Flash de graça (200k vs. 1M de contexto)
No ranking do **Artificial Analysis**, o DeepSeek V4.1 Flash aparece na casa dos **39–40 pontos** (enquanto os modelos de ponta ficam perto de 55). Não é o modelo mais inteligente do mercado, mas é muito rápido, manda bem em escrita e resolve a maioria das tarefas de produção — ou poupa os [tokens](/glossario/token/) das suas assinaturas caras nas tarefas rotineiras.

No teste ao vivo de velocidade:
- **Modo gratuito:** respondeu em **2,4–2,5 segundos**.
- **Dentro do OpenCode Go:** respondeu em **2,0 segundos**.

A principal diferença prática entre o DeepSeek gratuito e o DeepSeek dentro do plano Go é a **[janela de contexto](/glossario/janela-de-contexto/)**:

- **Gratuito:** janela de **200.000 tokens** por agente — o que até poucos meses atrás era o teto dos melhores modelos pagos e já resolve muito bem o dia a dia se você organizar o trabalho com subagentes.
- **OpenCode Go:** janela de **1.000.000 de tokens**, ideal quando você precisa jogar contextos enormes (como analisar 100 roteiros de uma vez) reduzindo chance de alucinação.

Como qualquer oferta gratuita, o acesso grátis também tem limites de uso e pode sofrer fila ou lentidão em dias de pico.

### Modelos Stealth (testes temporários a custo zero)
Um dos maiores trunfos do OpenCode é receber com frequência modelos em modo **Stealth** (invisível): laboratórios liberam um modelo novo com codinome por cerca de **7 a 10 dias** para testar a reação do público.

Na prática, você ganha acesso temporário a modelos fortes sem gastar nada (em alguns casos sem nem ter assinatura; em outros, usando dentro da conta sem descontar créditos):

- **Step Five:** disponível de graça durante a gravação, pontuando acima do próprio DeepSeek.
- **Space Bunny:** modelo que rodou grátis no mês anterior — no meu painel, gastei **17 milhões de tokens de input e 3 milhões de output com custo zero**.

Além deles, o ecossistema do OpenCode reúne modelos fortes do meio para o topo da tabela no Artificial Analysis, como **Muse Spark** (da Meta, encostando nos modelos de fronteira), **Mimo**, **Qwen**, **GLM Flash** e **Kimi K3**.

---

## Zen, Go e Go Plus: qual faz sentido pagar

O OpenCode oferece três caminhos pagos além do uso gratuito:

| Plano | Como funciona | Veredito |
|---|---|---|
| **OpenCode Zen** | Pré-pago (pagamento por uso; recarga inicial na casa de US$ 20). Focado em modelos abertos/chineses baratos — pode durar meses dependendo do volume. | Boa opção para uso esporádico. |
| **OpenCode Go (US$ 10/mês)** | Assinatura mensal com orçamento equivalente por modelo + limites de 5h, semanal e mensal. | **Recomendado.** Melhor custo-benefício. |
| **OpenCode Go Plus (US$ 40/mês)** | Versão mais cara da assinatura. | **Não recomendado.** Caro demais para o retorno; o Go de US$ 10 já sobra. |

### Como funcionam os limites do OpenCode Go (valores em US$)
Diferente de planos com cota "opaca", o Go define um teto mensal em **dólares de uso equivalente** para cada modelo, além de limites de requisições em janelas de 5 horas e semanais:

- **Kimi K3 (exemplo caro):** ~110 requisições a cada 5 horas e teto mensal de **US$ 15** equivalentes (ou seja, se usar só ele, bate o teto rápido).
- **DeepSeek V4.1 Flash (exemplo barato):** até **34.000 requisições a cada 5 horas** e teto mensal de **US$ 80** equivalentes — pagando **US$ 10/mês**.

---

## Meu consumo real: 2,5 bilhões de tokens sem estourar cota

Abri meu painel de 30 dias (assinatura ativa desde 19 de setembro, gravação em 15 de outubro) para mostrar uso real, não teoria:

- **Total consumido:** **2,5 bilhões de tokens** no mês (~US$ 30 de custo equivalente pagando US$ 10).
- **Só no DeepSeek Flash:** mais de **40 milhões de tokens de input**, mais de **5 milhões de output** e **1 bilhão em cache** (que custaria cerca de US$ 16 se pago avulso).
- **Estouro de limite:** **zero**. Nunca bati o limite de 5 horas nem o limite semanal — faltando quatro dias para fechar o ciclo, ainda não tinha fechado 90% da cota mensal.

### O erro que quase queimou minha cota
Mesmo assim, meu consumo só encostou em 90% por um descuido: em três ocasiões, outro agente chamou o OpenCode sem que eu travasse o modelo, acionando opções caras (como Luna, Kimi K3 e variantes caras do GLM).

Mostrei o efeito disso ao vivo usando o **Gemini Argon** (recém-lançado e já disponível no Go): um simples *"oi"* levou ~6 segundos de raciocínio, gastou **12.000 tokens**, custou **US$ 0,05** e empurrou minha barra direto para 90%.

**A regra prática para o Go durar o mês inteiro:** trabalhe no dia a dia com os **4 modelos econômicos**:
1. **DeepSeek V4.1 Flash**
2. **GLM Flash**
3. **Mimo**
4. **Muse Spark**

Somando esses quatro com os modelos Stealth gratuitos que aparecem quase toda semana, é praticamente impossível estourar os limites do Go em produção normal de roteiro, pesquisa, edição e automação (como também mostrei no [teste de 4 modelos editando vídeo de graça](/artigos/da-para-editar-video-com-ia-de-graca-testei-4-modelos/)).

---

## Acesso remoto pelo celular, app desktop no Windows e plugins

A atualização v2 trouxe recursos práticos para quem não fica 100% do tempo na frente do terminal:

- **Controle remoto pelo celular:** você pode iniciar uma tarefa no PC e acompanhar/controlar pelo celular escaneando um QR Code. Dá para pedir direto no chat (*"crie um link remoto para essa sessão"*) ou iniciar a sessão pelo terminal com o comando `opencode pair remote` (confirmando a autorização solicitada para gerar o QR Code).
- **App desktop para Windows sincronizado:** quem não gosta de terminal pode baixar o aplicativo gráfico para Windows (também há versões para macOS e Linux). Agora a sessão do app desktop, do terminal e do celular conversam em tempo real — você começa num e continua no outro.
- **Plugins na interface:** dá para pedir ao próprio agente para criar pequenos plugins na tela (por exemplo, um cronômetro Pomodoro integrado ao terminal).

---

## Múltiplos provedores e instalação

Como o OpenCode é um [harness](/glossario/harness/) aberto, você também pode plugar chaves de API e contas de terceiros no mesmo painel — incluindo **[OpenRouter](/glossario/roteador-de-modelos/)**, **OmniRoute**, **Nvidia** (com tiers gratuitos), Perplexity, Token Router e até suas próprias assinaturas do Codex ou da Anthropic. Tudo aparece unificado na hora de trocar de modelo.

*(Nota que também deixei nos comentários: para quem perguntou sobre o Google AI Pro com Antigravity, continuo usando o Antigravity como IDE pelo custo-benefício de quem já tem conta, mas venho migrando tarefas para harnesses como o OpenCode por eficiência.)*

**Para instalar:**
1. Acesse [opencode.ai](https://opencode.ai/) e vá em **Download**.
2. No Windows, escolha entre copiar o comando de instalação direto no PowerShell/Prompt de Comando, baixar o **aplicativo desktop** (se preferir instalação visual) ou usar dentro do VS Code/Cursor seguindo a [documentação oficial](https://opencode.ai/docs/).

Se você ainda está dando os primeiros passos com agentes, tokens, skills e janela de contexto, comece pelo [curso gratuito de IA para criadores](/cursos/ia-para-criadores/) — o OpenCode fica muito mais útil quando você entende o que está acontecendo por baixo do capô.
