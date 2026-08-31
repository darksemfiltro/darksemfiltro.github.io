---
title: "Loop Engineering (Engenharia de Loops)"
description: "A disciplina de arquitetura de software que estrutura ciclos iterativos autônomos de execução, crítica e refinamento para agentes de inteligência artificial."
---

## O Que É Loop Engineering?

**Loop Engineering** é a metodologia de desenvolvimento de sistemas agênticos que substitui o padrão tradicional de perguntas e respostas isoladas (*Single-Prompt*) por **ciclos iterativos e autônomos** nos quais o agente gera uma solução, valida o resultado contra regras predeterminadas e corrige seus próprios erros até que uma condição matemática ou lógica de parada seja atingida.

Enquanto um prompt simples devolve a primeira versão gerada pelo modelo (frequentemente repleta de pequenos erros ou alucinações), um *loop* bem desenhado força o sistema a passar por múltiplas rodadas de crítica e aprimoramento antes de entregar o produto final.

---

## A Anatomia Tripartite de um Loop Agêntico

Qualquer loop agêntico confiável é composto rigorosamente por três elementos:

```mermaid
graph LR
    A[1. Gerador Generator] --> B[2. Verificador Verifier]
    B --> C{3. Critério de Parada}
    C -->|Falha: Erros Detectados| A
    C -->|Sucesso: Validação 100%| D[Resultado Final Homologado]
```

1. **O Gerador (*Generator*)**: O modelo ou subagente encarregado de produzir o código, roteiro, design ou análise.
2. **O Verificador (*Verifier / Critic*)**: Uma entidade separada (outro modelo com prompt de auditoria, ou testes determinísticos automatizados como compilação, linters e testes unitários) cuja única função é procurar falhas, inconsistências e desalinhamentos com o briefing.
3. **O Critério de Parada (*Stop Condition*)**: Uma condição booleana rígida (ex.: `testes == passados` ou `score_critica >= 9/10` ou `max_iteracoes == 5`) que decide se o ciclo termina com sucesso ou se retorna para o gerador com a lista de correções.

---

## Os 4 Tipos Principais de Loops

### 1. Loop de Reflexão / Crítica Cruzada (*Critique Loop*)
Dois agentes com personas opostas interagem: o *Criador* escreve o roteiro ou código, e o *Auditor Crítico* aponta 5 pontos fracos. O criador reescreve até que o auditor não encontre falhas graves.

### 2. Loop de Execução com Testes Determinísticos (*Test-Driven Loop*)
O agente escreve o código e executa uma suíte de testes unitários no terminal. Se ocorrer erro (`exit code != 0`), o log é reinyetado no prompt para correção autônoma.

### 3. Loop de Gauntlet / Anti-Slop de Design (*Gauntlet Loop*)
O agente constrói a interface ou layout, renderiza a imagem ou código e submete a uma checklist de 10 regras estritas (contraste, espaçamento, hierarquia, ausência de clichês visuais).

### 4. Loop de Autoaprendizado e Memória (*Self-Learning Loop*)
A cada tarefa concluída com sucesso ou corrigida pelo usuário, o agente sintetiza o aprendizado em um arquivo de regras locais (`rules/` ou memória persistente) para não repetir o mesmo erro em sessões futuras.

---

## Riscos e Boas Práticas: Prevenindo Loops Infinitos

- **Limite de Iterações (*Max Retries*)**: Todo loop deve ter um teto máximo de tentativas (tipicamente 3 a 5 iterações) para evitar consumo descontrolado de tokens de API.
- **Isolamento de Contexto**: Cada rodada de correção deve receber apenas o erro específico e o trecho afetado, em vez de acumular histórico infinito que degrade a memória do modelo.

---

## Veja Também

- [Harness (AI Harnessing)](/glossario/harness/)
- [Graph Engineering](/glossario/graph-engineering/)
- [Loop Engineering: Agentes Autônomos em Produção](/artigos/loop-engineering-agentes-autonomos-producao/)
- [Gauntlet Loop](/glossario/gauntlet-loop/)
- [Spec-Driven Development](/glossario/spec-driven-development/)
- [Módulo 7 do curso: Gauntlet Loop e Graph Engineering](/cursos/ia-para-criadores/modulo-07/)
