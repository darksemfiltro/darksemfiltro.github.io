---
title: "VPH (Visualizações por Hora)"
description: "Velocidade recente de visualizações de um vídeo no YouTube; métrica usada junto com a idade da publicação e a mediana para separar vídeos em tração de virais antigos já mortos."
---

## O que é VPH

**VPH** (*Views Per Hour* ou **Visualizações por Hora**) mede quantas visualizações um vídeo está recebendo **agora**, na janela recente, e não quanto ele acumulou desde que foi publicado.

Olhar apenas o total de visualizações de um concorrente é um dos erros mais comuns na pesquisa de mercado do YouTube. Um vídeo pode mostrar centenas de milhares de views totais e já estar completamente parado no algoritmo há meses — ou seja, modelar aquele ângulo hoje significa chegar depois que a onda acabou.

No exemplo mostrado na pesquisa prática do canal, dois vídeos postados na mesma época (há 3 meses) tinham desempenhos opostos no momento da coleta:

- Vídeo A: **147 mil views totais**, mas apenas **3 VPH** — viral esgotado, sem tração atual.
- Vídeo B: mesma idade, rodando a **160 VPH** — ainda sendo distribuído ativamente pelo YouTube.

---

## Como cruzar VPH, idade do vídeo e mediana

O VPH isolado também engana: um vídeo postado há 2 horas pode ter VPH alto apenas pelo disparo inicial de notificações aos inscritos. A leitura confiável sempre combina **três sinais**: VPH atual, idade da publicação e comparação com a mediana dos últimos 10 vídeos do canal ([outlier](/glossario/outlier/)).

| Situação | Idade do vídeo | VPH atual | Diagnóstico prático |
|---|---|---|---|
| **Tração ativa (Hero / tendência)** | Últimos 15 a 30 dias | Alto (dezenas ou centenas de VPH) + acima da mediana do canal | Sinal forte de demanda viva agora; vale estudar tema, emoção e formato |
| **Demanda evergreen (Help / busca)** | 3 meses ou mais | Constante (ex.: 10 a 140+ VPH sustentados meses depois) | Pauta pesquisável com tráfego recorrente — costuma ultrapassar virais antigos com o tempo |
| **Viral antigo já morto** | Meses ou anos | Muito baixo (0 a 5 VPH), mesmo com 200 mil+ views totais | O pico passou; não use como prova de demanda atual |
| **Disparo inicial de base grande** | Poucas horas ou 1–2 dias | Alto apenas pela base de inscritos de um canal gigante | Espere estabilizar e compare com a mediana histórica antes de concluir que o tema é forte |

---

## Como medir VPH na prática

1. **Extensões de navegador (ex.: vidIQ):** exibem uma estimativa de VPH direto na grade do YouTube, útil para triagem rápida visual de canais concorrentes.
2. **Coleta própria via YouTube Data API v3:** como a API oficial retorna o contador acumulado (`viewCount`) e não o VPH instantâneo, basta salvar dois *snapshots* do mesmo conjunto de vídeos com algumas horas de intervalo e calcular `(views_t2 - views_t1) / horas_decorridas`.

---

## Cuidados ao interpretar o VPH

- **Oscilação por horário e dia:** o VPH varia conforme o fuso horário do público-alvo e o dia da semana (noite e fim de semana costumam ter ritmo diferente de manhã útil).
- **Picos artificiais ou externos:** antes de assumir que o algoritmo está empurrando o vídeo por mérito orgânico do tema, verifique nos comentários se o salto recente não veio de um *react* em live, corte viral ou impulsionamento externo.

---

## Veja Também

- [Por Que Seu Canal Não Pega Impressão (e o Que Fazer)](/artigos/por-que-seu-canal-nao-pega-impressao-e-o-que-fazer/)
- [Outlier (Vídeo Fora da Curva)](/glossario/outlier/)
- [Topic Interest (Interesse no Tema)](/glossario/topic-interest/)
- [Hero, Hub e Help (Os 3 H's)](/glossario/hero-hub-help/)
- [CTR (Click-Through Rate)](/glossario/ctr/)
