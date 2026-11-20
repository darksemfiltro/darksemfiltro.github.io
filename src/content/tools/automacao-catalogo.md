---
title: "Automação Catálogo"
description: "Guia e motor gratuitos do Dark Sem Filtro para produzir vídeos explicativos no formato 'todos os tipos de X' em português: roteiro, narração, tempos por palavra, cenas animadas e render com HyperFrames."
status: "active"
githubUrl: "https://github.com/darksemfiltro/automacao-catalogo"
category: "dsf"
tags:
  - automacao
  - hyperframes
  - video
  - python
  - canal-dark
  - tts
language: "Python"
featured: true
publishedAt: 2026-10-27
---

## O que é a Automação Catálogo

A **Automação Catálogo** é um guia completo e um motor gratuito desenvolvido para a comunidade do **Dark Sem Filtro** para criar vídeos explicativos em português no formato sequencial **"todos os tipos de X"**.

Você escreve ou aprova o roteiro, e o pipeline cuida de toda a engenharia de montagem:
- Geração da **narração** (usando modelos locais ou via API);
- Extração dos **tempos por palavra** (alinhamento preciso de áudio e legenda/animação);
- Construção das **cenas animadas** com painéis de dados e unidades;
- Renderização final do MP4 via **HyperFrames**.

O projeto inclui um episódio de demonstração completo (`EP05-tipos-de-tempestade-final-v2.mp4`) produzido de ponta a ponta pelo próprio motor.

---

## Como começar em 10 minutos

### Instalação assistida por IA (recomendada)

Em qualquer agente com acesso ao terminal (Claude Code, Codex, OpenCode ou Cursor), cole o comando de instalação guiada:

```text
Instala pra mim o projeto https://github.com/darksemfiltro/automacao-catalogo
Baixe numa pasta que eu escolher (pergunte qual), leia o README.md e o
prompts/00-instalacao.md do projeto e instale tudo. Eu não programo: fale simples e
peça o meu OK antes de instalar qualquer programa.
```

O diretório [`prompts/`](https://github.com/darksemfiltro/automacao-catalogo/tree/main/prompts) traz variações prontas tanto para criadores de conteúdo que não programam quanto para desenvolvedores.

---

## Licença e regras de uso

O projeto é **gratuito e aberto** para usar, estudar, modificar e publicar vídeos no seu próprio canal no YouTube (inclusive monetizado). A única proibição expressa na licença é **revender** o projeto, derivados dele ou empacotá-lo como serviço pago para terceiros.

---

## Repositório oficial

- **Código no GitHub:** [github.com/darksemfiltro/automacao-catalogo](https://github.com/darksemfiltro/automacao-catalogo)
- **Artigo relacionado:** [Testei 5 Automações GRÁTIS que Fazem Vídeos para Canal Dark](/artigos/testei-5-automacoes-gratis-que-fazem-videos-para-canal-dark/)
