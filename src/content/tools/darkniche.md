---
title: "DarkNiche"
description: "Skill gratuita (analise-mercado-yt) e notebook no Google Colab para analisar nichos do YouTube com dados reais da API e pesquisa web, entregando relatório HTML com veredito GO, TESTAR ou EVITAR."
status: "active"
githubUrl: "https://github.com/darksemfiltro/darkniche"
demoUrl: "https://colab.research.google.com/github/darksemfiltro/darkniche/blob/main/analise-mercado-yt/extras/colab/DarkNiche.ipynb"
category: "dsf"
tags:
  - youtube
  - pesquisa-de-mercado
  - nichos
  - skills
  - colab
  - analise-de-mercado
language: "Python"
featured: true
publishedAt: 2026-10-30
---

## O que é o DarkNiche

O **DarkNiche** (instalado nos agentes como a skill `analise-mercado-yt`) é um analisador de nichos e concorrência para YouTube — pensado para canais dark e faceless, mas útil para qualquer criador que queira sair do achismo antes de abrir um canal.

Você fornece um nicho, uma ideia, um canal de referência ou um vídeo. A ferramenta coleta dados reais via **YouTube Data API** (além de sinais como autocomplete, Wikipédia e tendências), cruza com pesquisa web datada e gera um **relatório HTML interativo** em português com veredito claro para cada oportunidade: **GO**, **TESTAR** ou **EVITAR**.

---

## Perguntas que o relatório responde

1. **Demanda real:** existe procura medida em visualizações por dia, e não apenas em views acumuladas de anos atrás?
2. **Porta de entrada:** quem ocupa o espaço e ainda existe margem real para canais pequenos entrarem?
3. **País e idioma:** o tema tem fit melhor em português, inglês ou outro mercado?
4. **Receita e risco:** qual a faixa estimada de monetização e quais políticas do YouTube pesam para aquele formato?
5. **Custo e viabilidade de produção:** dá para produzir de forma sustentável com as suas ferramentas e horas disponíveis?

Cada número medido vem separado do que é julgamento editorial, com data de coleta, URL das fontes externas e link clicável para todo vídeo ou canal citado.

---

## Como usar

### Opção 1: Como skill no seu agente de código

Compatível com **Claude Code**, **Codex**, **OpenCode** e **Google Antigravity**. Basta apontar o repositório para o agente instalar a skill `analise-mercado-yt`.

### Opção 2: Direto no navegador via Google Colab

Se você não usa agentes locais, pode rodar a análise diretamente no notebook pronto do projeto:

- **[Abrir DarkNiche no Google Colab](https://colab.research.google.com/github/darksemfiltro/darkniche/blob/main/analise-mercado-yt/extras/colab/DarkNiche.ipynb)**

---

## Recursos do relatório gerado

- Arquivo HTML único (funciona offline no navegador, com tema claro e escuro automático).
- Filtros por idioma e tier, busca interna, exportação para **CSV** e impressão limpa em **PDF**.
- Exemplo real incluso no repositório (`exemplos/relatorio-exemplo.html` e `exemplos/relatorio-exemplo.pdf`).
- Licença **MIT** (100% gratuito e open source).

---

## Repositório oficial

- **Código no GitHub:** [github.com/darksemfiltro/darkniche](https://github.com/darksemfiltro/darkniche)
- **Artigo relacionado:** [Por que seu canal não pega impressão (e o que fazer)](/artigos/por-que-seu-canal-nao-pega-impressao-e-o-que-fazer/)
