---
title: "Outlier (Vídeo Fora da Curva)"
description: "Vídeo que performa muito acima da mediana histórica do próprio canal; métrica essencial para validar temas de alta demanda sem cair em distorções da média ou fatores externos."
---

## O que é um Outlier no YouTube

Um **Outlier** (**vídeo fora da curva**) é um vídeo que entrega muito mais visualizações do que o padrão habitual do próprio canal onde foi publicado. Em pesquisa de mercado, encontrar outliers em **canais pequenos e médios** (por exemplo, entre 1.000 e 50.000 inscritos, ou até menores) é uma das formas mais confiáveis de identificar temas com forte [Topic Interest](/glossario/topic-interest/), porque o resultado não pode ser explicado apenas pela autoridade acumulada de um canal gigante.

Copiar o vídeo de 5 milhões de visualizações de um canal com 2 milhões de inscritos raramente prova que o tema funciona para quem está começando: canais consolidados há anos têm base fiel e outra régua de distribuição. Já um canal de 2 mil inscritos que normalmente faz 500 views por vídeo e bate 450 mil em um tema específico acende um sinal concreto de demanda.

---

## As duas fórmulas práticas (sempre com mediana)

Na análise quantitativa de concorrentes (via planilha ou script na YouTube Data API v3), o outlier caminha junto com a **tração do canal**:

```text
Fator Outlier   = Visualizações do vídeo / Mediana de views dos últimos 10 vídeos do canal
Tração do canal = Mediana de views dos últimos 10 vídeos / Número de inscritos
```

Na leitura de tração do canal:

- **Em torno de `0,05` ou menos:** sinal de alerta — o consumo está praticamente restrito aos inscritos, com pouca descoberta para criadores novos.
- **Acima de `3`:** sinal forte — a mediana de visualizações supera 3x o número de inscritos, indicando distribuição intensa do algoritmo para pessoas fora da base inscrita.

---

## Por que usar mediana em vez de média aritmética

A **média aritmética** soma todos os valores e divide pela quantidade, o que a torna vulnerável a extremos. A **mediana** ordena os vídeos do menor para o maior e pega o valor central (ou a média dos dois centrais, quando o total é par), medindo o **piso real** do canal.

Veja a diferença em um canal de 10 vídeos onde nove ficam entre 400 e 1.000 views e um único vídeo viraliza com 200.000 views:

| Métrica | Valor calculado | O que acontece na análise |
|---|---|---|
| **Média aritmética** | ~20.600 views | Inflada por um único vídeo; faz um vídeo ótimo de 10.000 views parecer "abaixo da média" e esconde outros outliers reais |
| **Mediana** | ~700 views | Ignora o extremo e mostra o piso real do canal; tanto o vídeo de 200 mil (~285x) quanto o de 10 mil (~14x) aparecem corretamente como outliers |

---

## Como evitar falsos positivos

Nem todo vídeo com múltiplo alto sobre a mediana é um tema replicável. Antes de modelar um outlier, cheque quatro armadilhas frequentes:

1. **Impulso externo (reacts e lives):** um único *react* de um grande criador pode gerar um pico que não se repete organicamente. Em um dos estudos do canal, cerca de 60 vídeos quase idênticos de inscrição em um campeonato tiveram mediana de **98 views**, enquanto um único vídeo passou de **116 mil views** depois que um grande streamer reagiu a ele em live. Em outro caso, um vídeo teve desempenho comum nos primeiros 8 dias e só disparou após ser reagido.
2. **Viral antigo já sem tração:** cruze o fator outlier com o [VPH](/glossario/vph/) e a data de publicação. Priorize outliers publicados nos **últimos 15 a 30 dias** que ainda mantêm boa velocidade de views por hora.
3. **Manipulação ou maquiagem de histórico:** canais podem privar ou apagar vídeos antigos ruins, alterar títulos/capas retroativamente ou usar tráfego pago/impulsionamento — tudo isso distorce a análise de fora.
4. **Saturação imediata após o pico:** um outlier famoso que foi exibido por vários canais de dicas perde vantagem rápido. Valide sempre na busca quantos concorrentes publicaram o mesmo ângulo no último mês (em português e em inglês) antes de produzir.

---

## Veja Também

- [Por Que Seu Canal Não Pega Impressão (e o Que Fazer)](/artigos/por-que-seu-canal-nao-pega-impressao-e-o-que-fazer/)
- [A Métrica Mais Importante do YouTube Não Aparece no Seu Studio](/artigos/a-metrica-mais-importante-do-youtube-nao-aparece-no-seu-studio/)
- [VPH (Visualizações por Hora)](/glossario/vph/)
- [Topic Interest (Interesse no Tema)](/glossario/topic-interest/)
- [CTR (Click-Through Rate)](/glossario/ctr/)
