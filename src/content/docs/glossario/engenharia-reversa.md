---
title: "Engenharia Reversa (e REA)"
description: "Processo de analisar o comportamento, os fluxos e as regras de negócio de um programa ou site em execução para especificar e reconstruir uma solução própria do zero."
---

## O que é Engenharia Reversa

**Engenharia reversa** é o processo de partir de um software, site ou sistema já pronto e em execução — sem acesso ao seu código-fonte — e trabalhar de trás para frente para entender como ele funciona por dentro: telas, estados, fluxos de uso, integrações e regras de negócio.

Na engenharia de software e na segurança da informação, essa prática existe há décadas para auditoria, interoperabilidade e reconstrução de sistemas legados. Com agentes de código rodando dentro de um [harness](/glossario/harness/), o processo passou a ser acessível também para criadores que querem montar suas próprias ferramentas e estúdios locais em vez de depender de assinaturas fechadas.

---

## O papel do REA e do método em 4 etapas

O **REA** (*Reverse Engineer Anything*, projeto aberto em `github.com/morluto/rea`) equipa agentes de IA com ferramentas para inspecionar programas e aplicações web em execução, reunir evidências reais de comportamento e documentar a arquitetura observada.

Na skill gratuita **[Clonar Programa](/ferramentas/clonar-programa/)** do Dark Sem Filtro, o REA e o Playwright são combinados em um fluxo estruturado de quatro fases:

```text
evidência  →  spec  →  código próprio  →  paridade
```

1. **Evidência:** o agente abre o alvo em execução, registra telas (com Playwright), mapeia fluxos reais, estados e comportamentos observáveis.
2. **Spec (Especificação):** antes de escrever código, o agente consolida o que foi observado em uma especificação clara de requisitos e regras de negócio — aplicando [Spec-Driven Development](/glossario/spec-driven-development/).
3. **Código próprio:** a partir da especificação, o agente implementa uma aplicação nova do zero, com arquitetura e arquivos próprios.
4. **Paridade:** as funcionalidades essenciais são testadas e comparadas ao comportamento esperado, corrigindo lacunas em ciclos iterativos.

---

## Reimplementação limpa vs. cópia de código e assets

Há uma diferença técnica e jurídica fundamental entre observar um comportamento para reconstruir uma solução própria e simplesmente copiar arquivos de terceiros:

| Critério | Reimplementação limpa (*clean-room* / comportamento) | Cópia direta de código ou assets |
|---|---|---|
| **O que aproveita do alvo** | Regras de negócio, fluxos e comportamento observável | Código-fonte extraído, binários, imagens, áudios ou marcas proprietárias |
| **Código final** | Escrito do zero a partir da especificação | Reaproveitado ou descompilado diretamente de terceiros |
| **Identidade e assets** | Interface, textos, ícones e mídia próprios | Clonagem visual literal e reutilização de ativos com direitos autorais |
| **Risco legal e ético** | Respeita código-fonte e ativos de terceiros (mantendo atenção a patentes, marcas, termos de serviço e uso pessoal/não comercial) | Violação direta de direitos autorais e propriedade intelectual |

---

## Limites reais e cuidados práticos

- **Não é um prompt mágico de um clique:** projetos pequenos podem ficar funcionalmente utilizáveis rápido (no teste do *Dark Spider*, inspirado em Paciência Spider, o agente levou cerca de 50 minutos e gastou US$ 0,37 de uso de IA, gerando um aplicativo web funcional, mas não idêntico ao original). Já um estúdio completo para canal dark exige horas ou dias de iteração, ajustes de interface e testes de paridade.
- **Privacidade nos modelos gratuitos:** muitos planos gratuitos de LLMs usam prompts e arquivos enviados para treinar futuros modelos. Evite expor credenciais, chaves de API ou dados privados durante sessões de análise.
- **Uso responsável:** a skill Clonar Programa é voltada para estudo e **uso pessoal e não comercial**; consulte sempre o guia de segurança do projeto e respeite licenças, marcas e direitos de terceiros.

---

## Veja Também

- [Clonar Programa — Skill com REA e Playwright](/ferramentas/clonar-programa/)
- [PARE DE PAGAR ASSINATURA! Clone Seu Próprio Studio de Canal Dark](/artigos/pare-de-pagar-assinatura-clone-seu-proprio-studio-de-canal-dark/)
- [Spec-Driven Development (Desenvolvimento por Especificação)](/glossario/spec-driven-development/)
- [Harness (AI Harnessing)](/glossario/harness/)
- [Skill](/glossario/skill/)
