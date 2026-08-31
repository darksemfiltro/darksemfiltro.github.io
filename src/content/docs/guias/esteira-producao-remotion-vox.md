---
title: "Esteira de Produção de Vídeos com Remotion no Estilo Vox: O Guia Técnico Completo"
description: "Como estruturar uma esteira de gráficos animados, marcação de jornais, mapas e cartelas de dados em 60fps usando React, TypeScript e Remotion."
---

## A Filosofia do Vídeo Programático

Canais documentais de alto nível (como *Vox*, *Johnny Harris* e *Veritasium*) baseiam sua estética em cartelas de dados, artigos jornalísticos destacados e mapas interativos com alta precisão.

No fluxo tradicional, criar essas animações no After Effects exige horas de keyframes manuais e plugins caros. Com o **Remotion**, cada animação é um componente **React** puro: parametrizável via JSON, renderizável em linha de comando e gerável em lote por agentes de IA como Claude Code.

---

## 1. Setup do Ambiente e Arquitetura de Pastas

Inicie um projeto limpo com TypeScript e TailwindCSS:

```bash
npx create-video@latest meu-documentario-vox --tailwind
cd meu-documentario-vox
```

### Estrutura de Diretórios Recomendada

```text
src/
├── Root.tsx                # Declaração das composições e resoluções
├── compositions/
│   ├── NewspaperClip.tsx   # Efeito de manchete com marca-texto
│   ├── BarChartRace.tsx    # Gráfico de barras evolutivo
│   ├── StatCallout.tsx     # Cartela de números em grande escala
│   └── MapRoute.tsx        # Traçado de rotas em mapas
├── components/
│   ├── HighlightText.tsx   # Subcomponente de grifo dinâmico
│   ├── AnimatedCounter.tsx # Contador interpolado
│   └── PaperTexture.tsx    # Fundo texturizado com ruído sutil
└── types/
    └── schema.ts           # Interfaces TypeScript para dados dos gráficos
```

---

## 2. Implementação: Efeito Manchete de Jornal com Marca-Texto

Este componente simula a câmera focando em uma página de jornal antigo e grifando a frase-chave com tinta amarela suave:

```tsx
// src/components/HighlightText.tsx
import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

interface HighlightProps {
  title: string;
  excerpt: string;
  highlightWords: string;
  source: string;
  date: string;
}

export const NewspaperClip: React.FC<HighlightProps> = ({
  title,
  excerpt,
  highlightWords,
  source,
  date,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animação de entrada da cartela (suave subida + zoom)
  const scale = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8 },
    from: 0.95,
    to: 1.05,
  });

  // Interpolação da barra de marca-texto (inicia no frame 15, dura 25 frames)
  const highlightWidth = interpolate(frame, [15, 40], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div className="w-full h-full bg-[#F4EFE6] flex items-center justify-center p-16 font-serif text-[#1A1A1A]">
      <div
        style={{ transform: `scale(${scale})` }}
        className="max-w-4xl bg-white p-12 shadow-2xl border border-[#DCD3C1] relative"
      >
        <div className="flex justify-between border-b-2 border-black pb-3 mb-6 text-sm uppercase tracking-widest font-sans font-bold">
          <span>{source}</span>
          <span>{date}</span>
        </div>

        <h1 className="text-4xl font-bold leading-tight mb-6">{title}</h1>

        <p className="text-2xl leading-relaxed text-[#333]">
          {excerpt}{' '}
          <span className="relative inline-block px-1 font-semibold text-black">
            <span
              className="absolute inset-0 bg-[#FFE853] -z-10 rounded-sm opacity-85"
              style={{ width: `${highlightWidth}%` }}
            />
            {highlightWords}
          </span>
        </p>
      </div>
    </div>
  );
};
```

---

## 3. Implementação: Contador Numérico Interpolado

Para exibir estatísticas impactantes (ex.: *"De R$ 10.000 para R$ 1.500.000 em 18 meses"*):

```tsx
// src/components/AnimatedCounter.tsx
import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';

interface CounterProps {
  fromValue: number;
  toValue: number;
  prefix?: string;
  suffix?: string;
  durationFrames?: number;
}

export const AnimatedCounter: React.FC<CounterProps> = ({
  fromValue,
  toValue,
  prefix = '',
  suffix = '',
  durationFrames = 45,
}) => {
  const frame = useCurrentFrame();

  const currentValue = interpolate(
    frame,
    [0, durationFrames],
    [fromValue, toValue],
    {
      easing: Easing.out(Easing.cubic),
      extrapolateRight: 'clamp',
    }
  );

  return (
    <span className="font-mono font-extrabold tabular-nums">
      {prefix}
      {Math.round(currentValue).toLocaleString('pt-BR')}
      {suffix}
    </span>
  );
};
```

---

## 4. Automação em Lote via CLI e Agentes de IA

A maior vantagem do Remotion é a capacidade de gerar dezenas de animações passando apenas um arquivo de dados JSON:

### Arquivo de Propriedades (`data.json`)

```json
{
  "title": "A Inversão do Custo de Aquisição",
  "source": "The Financial Times",
  "date": "18 de Agosto de 2026",
  "excerpt": "Estudos recentes apontam que o custo de produção de software despencou 80%, enquanto",
  "highlightWords": "o custo para atrair clientes triplicou nos últimos três anos."
}
```

### Comando de Renderização no Terminal

```bash
# Renderizar uma cartela específica em 4K a 60fps
npx remotion render src/Root.tsx NewspaperClip out/manchete-cac.mp4 \
  --props=./data.json \
  --gl=angle \
  --concurrency=4
```

---

## 5. Checklist de Padrão Estético "Estilo Vox"

- [ ] **Taxa de Quadros**: 60fps para que qualquer movimento ou texto grifado tenha fluidez absoluta.
- [ ] **Paleta de Papel e Tinta**: Fundo em off-white quente (`#F5EFE6`), texto em quase-preto (`#1A1A1A`) e marcador em amarelo-sol (`#FFE853`).
- [ ] **Tipografia Clássica**: Use fontes serif com personalidade (*Iowan Old Style*, *Playfair Display*, *Newsreader*) combinadas com uma sans-serif geométrica para metadados (*Inter*, *Geist*).
- [ ] **Sincronia com Sound Design**: Adicione o efeito sonoro de papel/caneta marcadora exatamente no frame em que a barra de destaque começa a expandir.
