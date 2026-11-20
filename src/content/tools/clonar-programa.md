---
title: "Clonar Programa"
description: "Skill gratuita do Dark Sem Filtro com REA e Playwright para observar, especificar e reconstruir sites, estúdios e apps desktop com método e código próprio."
status: "active"
githubUrl: "https://github.com/darksemfiltro/clonar-programa"
category: "dsf"
tags:
  - engenharia-reversa
  - rea
  - playwright
  - skills
  - automacao
  - opencode
language: "JavaScript"
featured: true
publishedAt: 2026-11-01
---

## O que é o Clonar Programa

O **Clonar Programa** é uma skill gratuita criada para a comunidade do **Dark Sem Filtro** que guia agentes de código (como OpenCode, Claude Code e Codex) em um fluxo estruturado de engenharia reversa e reconstrução própria, apoiado pelo **REA (Reverse Engineer Anything)** e pelo **Playwright**:

> **evidência → spec → código próprio → paridade**

Em vez de depender de um prompt solto ou pagar assinaturas recorrentes por estúdios fechados, a skill conduz uma entrevista inicial de cinco perguntas, inspeciona o alvo em execução, documenta arquitetura e fluxos e constrói uma implementação própria do zero — verificando paridade passo a passo.

---

## Como funciona o fluxo da skill

1. **Checagem automática do ambiente:** o prompt de instalação verifica dependências (Git, Node, Playwright, REA) e instala o que estiver faltando dentro do ambiente.
2. **Entrevista guiada:** define o alvo (site web ou programa desktop), nome do projeto, pasta de destino, escopo e restrições técnicas.
3. **Coleta de evidências:** o agente abre o alvo, captura telas com Playwright e mapeia telas, estados e regras de negócio.
4. **Especificação e reconstrução limpa:** a partir das evidências, o agente redige a especificação técnica e implementa a nova aplicação em código próprio, sem copiar binários ou assets proprietários.
5. **Paridade e revisão iterativa:** valida funcionalidades essenciais e registra o que funcionou, o que precisa de ajuste e quanto custou em tokens e tempo.

---

## Como instalar em 1 minuto

### Opção 1: Via agente de código (recomendada)

1. Abra um agente com acesso ao terminal (OpenCode, Claude Code ou Codex) dentro da pasta desejada.
2. Copie o [prompt oficial de instalação (`prompts/INSTALL-LLM.md`)](https://github.com/darksemfiltro/clonar-programa/blob/main/prompts/INSTALL-LLM.md) e cole como primeira mensagem.
3. Responda às perguntas iniciais da entrevista para iniciar o projeto.

### Opção 2: Sem Git (via ZIP da release)

Baixe o pacote `clonar-programa.zip` em [Releases no GitHub](https://github.com/darksemfiltro/clonar-programa/releases/latest/download/clonar-programa.zip), extraia em uma pasta local e abra o agente dentro dela colando o `INSTALL-LLM.md`.

---

## Documentação e cuidados

O repositório traz dois materiais de referência essenciais antes de sair testando:

- **[Guia Completo](https://github.com/darksemfiltro/clonar-programa/blob/main/GUIA-COMPLETO.md):** explica engenharia reversa, o papel do REA e como adaptar a skill para diferentes projetos.
- **[Guia de Segurança](https://github.com/darksemfiltro/clonar-programa/blob/main/GUIA-SEGURANCA.md):** conceitos teóricos sobre guardrails de LLMs, limites legais e boas práticas de uso responsável.

A skill é distribuída sob licença de **uso pessoal e não comercial**.

---

## Repositório e vídeo tutorial

- **Código no GitHub:** [github.com/darksemfiltro/clonar-programa](https://github.com/darksemfiltro/clonar-programa)
- **Análise e teste completo no site:** [PARE DE PAGAR ASSINATURA! Clone seu próprio Studio de Canal Dark](/artigos/pare-de-pagar-assinatura-clone-seu-proprio-studio-de-canal-dark/)
- **Vídeo no YouTube:** [Assistir ao tutorial completo](https://www.youtube.com/watch?v=Fsg7kkCIUFY)
