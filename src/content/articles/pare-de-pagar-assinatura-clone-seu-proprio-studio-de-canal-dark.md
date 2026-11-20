---
title: "Pare de Pagar Assinatura: Clone seu Próprio Studio de Canal Dark"
description: "Conheça a skill gratuita Clonar Programa (com REA e Playwright): como funciona a engenharia reversa com IA, passo a passo de instalação, o teste real do Dark Spider (50 min e US$ 0,37), cuidados legais e limites práticos."
type: "video"
category: "automacao"
tags:
  - automacao
  - engenharia-reversa
  - rea
  - skills
  - clonar-programa
  - opencode
  - playwright
  - canal-dark
youtubeTitle: "PARE DE PAGAR ASSINATURA! Clone seu próprio Studio de Canal Dark"
youtubeUrl: "https://www.youtube.com/watch?v=Fsg7kkCIUFY"
youtubeId: "Fsg7kkCIUFY"
youtubeThumbnail: "https://i.ytimg.com/vi/Fsg7kkCIUFY/hqdefault.jpg"
publishedAt: 2026-11-01
featured: true
draft: false
tools:
  - "clonar-programa"
relatedArticles:
  - "testei-5-automacoes-gratis-que-fazem-videos-para-canal-dark"
  - "da-para-editar-video-com-ia-de-graca-testei-4-modelos"
  - "a-melhor-assinatura-de-ia-se-voce-for-pobre-opencode"
  - "pare-de-baixar-ferramentas-premium-de-canal-dark"
gists:
  - title: "Prompt oficial de instalação — Clonar Programa (INSTALL-LLM.md)"
    url: "https://github.com/darksemfiltro/clonar-programa/blob/main/prompts/INSTALL-LLM.md"
    description: "Cole como primeira mensagem no OpenCode, Claude Code ou Codex para instalar a skill, checar dependências e iniciar a entrevista."
    kind: "prompt"
citedLinks:
  - title: "Clonar Programa (Repositório Oficial)"
    url: "https://github.com/darksemfiltro/clonar-programa"
    note: "Skill gratuita do Dark Sem Filtro com fluxo estruturado de engenharia reversa e reconstrução."
    category: "ferramenta"
  - title: "Prompt de Instalação (INSTALL-LLM.md)"
    url: "https://github.com/darksemfiltro/clonar-programa/blob/main/prompts/INSTALL-LLM.md"
    note: "Prompt completo para colar no agente, instalar dependências e iniciar a entrevista guiada."
    category: "guia"
  - title: "REA — Reverse Engineer Anything (morluto)"
    url: "https://github.com/morluto/rea"
    note: "Ferramenta open source de engenharia reversa com IA que serve de base para a skill."
    category: "ferramenta"
  - title: "OpenCode Go"
    url: "https://opencode.ai/go"
    note: "Plano utilizado na demonstração prática do vídeo com DeepSeek."
    category: "ferramenta"
  - title: "Guia Completo — Clonar Programa"
    url: "https://github.com/darksemfiltro/clonar-programa/blob/main/GUIA-COMPLETO.md"
    note: "Conceitos de engenharia reversa, papel do REA e visão geral do fluxo da skill."
    category: "guia"
  - title: "Guia de Segurança — Clonar Programa"
    url: "https://github.com/darksemfiltro/clonar-programa/blob/main/GUIA-SEGURANCA.md"
    note: "Material teórico sobre guardrails de LLMs, segurança e limites legais/éticos."
    category: "guia"
  - title: "ArtCraft"
    url: "https://getartcraft.com/"
    note: "Projeto citado no vídeo como exemplo de reconstrução inspirada em softwares da Adobe com REA."
    category: "fonte"
  - title: "huashu-art-motion"
    url: "https://github.com/alchaincyf/huashu-art-motion"
    note: "Skill aberta chinesa citada como exemplo de ferramenta gratuita frequentemente empacotada por gurus."
    category: "ferramenta"
---

O mercado de canais dark virou uma feira de assinaturas mensais. Muita gente pega [skills](/glossario/skill/) abertas criadas lá fora — principalmente por desenvolvedores chineses e japoneses, como a `huashu-art-motion` —, coloca uma interface por cima e vende como se fosse um estúdio exclusivo desenvolvido do zero.

Em vez de ficar refém dessas mensalidades, eu criei e liberei gratuitamente a skill **[Clonar Programa](/ferramentas/clonar-programa/)**, construída em cima do **REA (Reverse Engineer Anything)** e do **Playwright**, para você observar como um software funciona, reunir evidências e reconstruir uma solução própria com ajuda de IA.

---

## O que é engenharia reversa e o que o REA faz

**[Engenharia reversa](/glossario/engenharia-reversa/)** é uma prática antiga de desenvolvimento e segurança da informação que consiste em analisar um programa, site ou sistema já em execução "de trás para frente", sem acesso ao código-fonte. A analogia é simples: olhar o corpo humano pronto e descer camada por camada para entender articulações, órgãos e regras de funcionamento.

O **REA (*Reverse Engineer Anything*)**, criado por `morluto`, empacotou essa lógica para agentes de IA em um projeto gratuito e de código aberto que ultrapassou **400 mil estrelas no GitHub** (ficando atrás apenas do OpenClaw em popularidade no ano). O fluxo central do REA funciona em três tempos:

1. Você informa o **alvo** (um site ou um programa instalado no computador);
2. O kit de ferramentas analisa o comportamento, as telas e a estrutura do alvo;
3. A partir das evidências coletadas, o agente especifica funcionalidades, escreve **código próprio do zero** e testa o resultado.

Um exemplo citado no vídeo do alcance dessa abordagem é o **ArtCraft**, um projeto que usou o próprio REA para reconstruir fluxos equivalentes a aplicativos clássicos da suíte Adobe (como Photoshop, Premiere, After Effects e Acrobat).

---

## Para que serve a skill Clonar Programa

Depois de passar dias testando o REA na prática, percebi que o processo bruto ainda tem atritos técnicos demais para quem não é programador. A skill [Clonar Programa](/ferramentas/clonar-programa/) nasceu para organizar o trabalho em um **fluxo guiado de 8 passos**:

- **Checagem e setup automático** das dependências necessárias (incluindo Playwright e Chromium);
- **Entrevista inicial estruturada** para definir alvo, pasta, escopo e restrições antes de qualquer linha de código;
- **Inspeção visual e funcional** tirando capturas de tela e interagindo com o programa sempre que possível;
- **Mapeamento de funcionalidades e arquitetura** seguido de reconstrução em código limpo;
- **Validação iterativa** com relatório do que foi construído, tempo gasto e custo.

> **Escopo importante:** eu removi o suporte a aplicativos **mobile** da skill para mantê-la focada em **web** e **desktop** (especialmente Windows; provavelmente funciona em Mac e Linux, mas não foi testado neles). Se você quiser analisar apps de celular, use o REA diretamente.

---

## Como instalar (e o aviso sobre privacidade em modelos grátis)

Existem duas formas de instalar a skill:

### 1. Via prompt oficial (recomendada)

1. Crie uma pasta vazia no seu computador para o projeto.
2. Abra seu [harness](/glossario/harness/) favorito (**OpenCode**, **Claude Code** ou **Codex**) dentro dessa pasta.
3. Copie o conteúdo integral do arquivo [`INSTALL-LLM.md`](https://github.com/darksemfiltro/clonar-programa/blob/main/prompts/INSTALL-LLM.md) e cole como primeira mensagem.

Essa é a forma mais segura porque a própria IA verifica o que já está instalado, baixa o que faltar (no teste gravado, atualizou o Chromium do Playwright sozinha) e corrige eventuais erros de ambiente antes de começar.

### 2. Download manual (ZIP)

Você também pode baixar o pacote pronto na aba **Releases** ou em **Code → Download ZIP** no repositório do GitHub, extrair na pasta e rodar o agente ali dentro.

### Atenção antes de rodar em modelos gratuitos

Na gravação, utilizei o modelo **DeepSeek** dentro do **OpenCode Go** (assinatura paga). Você pode rodar o mesmo modelo gratuitamente no OpenCode e obter um resultado bem parecido, mas precisa estar ciente de **duas diferenças reais**:

1. **Janela de contexto menor:** no modo gratuito, a [janela de contexto](/glossario/janela-de-contexto/) é limitada a **200 mil tokens** (contra janelas bem maiores no plano pago);
2. **Privacidade dos dados:** nos modelos gratuitos do OpenCode, seus prompts e interações são monitorados e compartilhados com o provedor para treinamento/melhoria. Não cole senhas, chaves privadas ou material sensível.

---

## A entrevista inicial da skill

Assim que conclui a checagem do ambiente, a skill apresenta um resumo das versões instaladas e faz cinco perguntas essenciais:

1. **Qual é o alvo?** (nome do programa instalado ou URL do site);
2. **Qual será o nome do projeto?**
3. **Onde salvar?** (se você deixar em branco, ela cria automaticamente uma subpasta `Clones` dentro do diretório atual);
4. **Reimplementação e escopo:** explicita o objetivo de reconstruir o comportamento em código próprio;
5. **Tipo de aplicação e restrições:** web ou desktop, tecnologias preferidas, o que priorizar ou deixar de fora.

---

## O teste na prática: Paciência Spider → Dark Spider

Como não seria adequado nem permitido clonar o estúdio pago de terceiros ao vivo no YouTube, fiz o teste gravado com o clássico **Paciência Spider** do Windows, batizando o clone de **Dark Spider**.

Após responder às perguntas iniciais, não interferi mais — o agente trabalhou sozinho, abriu o jogo, tirou capturas de tela com Playwright, se autocorrigiu quando encontrou obstáculos e decidiu transformar o clone em um **web app** (por conta de restrições do pacote nativo da Microsoft Store). No final, pedi apenas o relatório de tempo por etapa.

### Os números reais do teste

| Métrica | Resultado no teste (Dark Spider) |
|---|---|
| **Modelo / Harness** | DeepSeek no OpenCode Go |
| **Tempo total** | ~50 minutos (sem intervenção após a entrevista) |
| **Custo de uso de IA reportado** | **US$ 0,37** (menos de 40 centavos de dólar) |
| **Formato gerado** | Web app funcional (HTML/JS/CSS) |

### O que funcionou — e o que não ficou igual

- **Funcionando de primeira:** distribuição de cartas, regra de agrupamento do Ás ao Rei, botão de novo jogo, troca de quantidade de naipes (incluindo cartas vermelhas), painel de status, reinício, efeitos sonoros e seletor de temas visuais (*Meia-noite*, *Rio* e *Esmeralda*).
- **O que mudou:** o visual não ficou idêntico ao aplicativo da Microsoft, e algumas cartas tiveram pequenos desalinhamentos. Isso aconteceu justamente porque o agente **não copiou código nem imagens originais** — ele reescreveu tudo do zero com base no comportamento observado.

> **Transparência sobre os números:** os **50 minutos** e os **US$ 0,37** correspondem **exclusivamente ao teste do jogo Paciência Spider**, e não ao custo ou tempo de desenvolver um estúdio completo de canal dark. O trecho de vídeo exibido ao final do episódio veio do meu próprio estúdio em desenvolvimento, que envolve muito mais horas e iterações.

---

## Limites reais: esqueça a ilusão do "1 prompt mágico"

Preciso deixar isso muito claro para ninguém criar expectativa errada: **você não vai colar um único prompt e acordar com um Duolingo ou um estúdio comercial pronto.**

- Para um aplicativo simples ou protótipo inicial, menos de uma hora já coloca algo funcional de pé.
- Para um estúdio completo de canal dark (com roteiro, narração, busca de mídia, legendas e renderização), o processo leva **horas, dias ou semanas** de testes, ajustes e conversas iterativas com o agente.
- Modelos mais fortes (como Claude Opus 5.5) costumam entregar maior refinamento, mas modelos econômicos como o DeepSeek no OpenCode já provaram entregar resultados muito sólidos — inclusive nos projetos que o pessoal da comunidade tem montado no Discord.

---

## Os dois guias do repositório e cuidados legais

O repositório do [Clonar Programa](https://github.com/darksemfiltro/clonar-programa) traz dois documentos de leitura obrigatória antes de sair testando:

- **[Guia Completo (`GUIA-COMPLETO.md`)](https://github.com/darksemfiltro/clonar-programa/blob/main/GUIA-COMPLETO.md):** explica sem excesso de jargão o que é engenharia reversa, como o REA trabalha e como extrair o melhor da skill.
- **[Guia de Segurança (`GUIA-SEGURANCA.md`)](https://github.com/darksemfiltro/clonar-programa/blob/main/GUIA-SEGURANCA.md):** aborda de forma **estritamente teórica** (sem prompts de ataque) conceitos como guardrails de LLMs, *prompt injection* e *jailbreak*, para você entender por que modelos às vezes bloqueiam pedidos lícitos de análise.

### Onde termina o uso legítimo e começa o problema

- **Reimplementação limpa (o foco da skill e do REA):** observar como um fluxo funciona, mapear regras de negócio e escrever um software **próprio, com código e assets originais**, para uso pessoal ou estudo.
- **O que não fazer:** copiar código-fonte proprietário, extrair assets protegidos de terceiros ou cair na conversa de "comprar um estúdio pago, clonar em 7 dias e pedir reembolso". Além de antiético, isso abre margem real para denúncia e problemas jurídicos — não é recomendação deste canal.

A skill é distribuída gratuitamente para **uso pessoal e não comercial**. Baixe, teste com um programa simples primeiro, aprenda como a arquitetura de automações funciona por baixo dos panos e só então avance para montar o seu próprio estúdio sob medida. Se quiser dominar a base de agentes e skills antes, vale passar pelo [Curso Gratuito de IA para Criadores](/cursos/ia-para-criadores/).
