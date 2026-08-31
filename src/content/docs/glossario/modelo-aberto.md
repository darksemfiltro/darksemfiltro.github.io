---
title: "Modelo Aberto (Open Weights)"
description: "Modelo cujos pesos são públicos e podem ser baixados, inspecionados e rodados na sua máquina. É a base de qualquer arquitetura que não quebra quando a política muda."
---

## O que significa aberto

Um **modelo aberto** é aquele em que se sabe como ele foi construído e cujos **pesos** estão disponíveis para download. Você pode rodar na sua máquina, inspecionar e, se quiser, contribuir.

Nos modelos fechados (Anthropic, OpenAI, Google) você só consegue usar o resultado. Não se sabe como foram treinados nem otimizados.

## Pesos e parâmetros

Você vê nomes como `GLM-300B`. Aquele `300B` são os pesos ou parâmetros, com **B de bilhões**, **T de trilhões** e **M de milhões**.

Parâmetro não é a informação em si: é a **estrutura** que recebe os dados do treinamento. A analogia: 30 livros cabem numa prateleira; 300 pedem cinco estantes; 3 mil pedem um cômodo inteiro.

E aqui está a notícia boa. Modelos abertos de ponta hoje ficam por volta de 300 bilhões de parâmetros, enquanto os fechados provavelmente já passaram de 2 trilhões. Os modelos estão ficando **menores e melhores ao mesmo tempo**, porque passaram a ser especialistas: treinar para ser muito bom em uma coisa só, como código, supera um modelo generalista muito maior.

Isso significa que modelos na faixa de 50 bilhões de parâmetros, que já cabem em máquinas domésticas mais fortes, podem superar gigantes em tarefas específicas.

## Aberto x fechado

**Vantagens do aberto**

- Roda na sua infraestrutura, no seu PC ou numa VPS
- Sem *rate limit* diário, semanal ou mensal
- Privacidade real, obrigatória para quem lida com dado sensível, compliance ou cibersegurança
- O custo é o hardware, não a assinatura

**Vantagens do fechado**

- Muito mais fácil de começar e de escalar
- Infraestrutura pronta, sem exigência de máquina boa

**Desvantagens do fechado**

- Preço alto e contratos
- Mudanças de política no meio do caminho, internas ou forçadas por governo

## A regra

> Se o modelo é aberto, use. Se é fechado, não construa dependência desnecessária.

O objetivo é uma **arquitetura substituível**: se um harness parar, se um serviço sumir, se um modelo for bloqueado, o seu processo não pode ser impactado.

O [Hugging Face](https://huggingface.co) é onde vivem esses modelos, filtráveis por tarefa, muitas vezes com versões quantizadas feitas pela comunidade para caber em máquinas menores.

## Veja Também

- [Inferência](/glossario/inferencia/)
- [VRAM](/glossario/vram/)
- [Roteador de Modelos](/glossario/roteador-de-modelos/)
- [Módulo 9 do curso: Geopolítica, modelos abertos e custo real](/cursos/ia-para-criadores/modulo-09/)
