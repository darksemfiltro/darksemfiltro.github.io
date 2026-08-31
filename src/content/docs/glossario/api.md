---
title: "API (Application Programming Interface)"
description: "A forma padronizada de um programa conversar com outro. No mundo da IA, é também a terceira forma de pagar por modelo, e frequentemente a mais barata."
---

## O que é

**API** significa *Application Programming Interface*, interface de programação de aplicação. É a forma que programas usam para conversar com outros programas de um jeito rápido, estruturado e seguro.

A analogia clássica é o restaurante. Você está na mesa, a cozinha está cheia de gente que você não conhece fazendo coisas que você não sabe fazer, e quem faz a ponte é o **garçom**. Você só precisa saber o nome do prato. A cozinha não precisa saber nada sobre você. O garçom dita as regras: como servir, em quanto tempo, com quais cuidados.

No mundo da IA isso resolve um problema concreto: você não precisa entender matriz, estatística nem programação para usar um modelo. A empresa expõe uma API e você consome.

Inclusive é o que acontece quando você digita no ChatGPT: a interface manda uma requisição para a API da OpenAI, que consulta o modelo, que responde para a API, que responde para a tela.

## Chave de API

O fluxo é sempre o mesmo, e você vai repetir dezenas de vezes:

1. Criar conta no serviço.
2. Ir na seção de desenvolvedores, geralmente chamada de **API Keys**.
3. Gerar uma chave, que é um código alfanumérico longo.
4. Colar essa chave dentro do seu programa.

> **Chave de API é senha.** Quem tiver a sua chave usa como se fosse você, e quem paga a conta é você. Sempre que a plataforma permitir, configure data de expiração e teto de gasto com reset diário, semanal ou mensal.

## As três formas de pagar por IA

| Forma | Como funciona | Limite |
|---|---|---|
| **Interface gratuita** | Você usa o site, com créditos gratuitos | Sim, e costuma ser apertado |
| **Assinatura** | Valor fixo por mês | Sim: tipicamente por janela de 5 horas, mais um teto semanal |
| **API, por demanda** | Você paga o que consumir | Não |

A terceira é a menos comentada e frequentemente a mais barata para quem produz pouco.

## Assinatura não é chave de API

Assinatura funciona só dentro daquele ecossistema. **Chave de API é descentralizada:** se você contrata a API da OpenAI, pode usar aquela chave dentro do Claude Code, do OpenCode ou do seu próprio programa. É essa portabilidade que permite montar uma [arquitetura substituível](/glossario/modelo-aberto/).

## Veja Também

- [MCP (Model Context Protocol)](/glossario/mcp/)
- [Roteador de Modelos](/glossario/roteador-de-modelos/)
- [Token](/glossario/token/)
- [Módulo 3 do curso: API, assinatura e o preço real](/cursos/ia-para-criadores/modulo-03/)
