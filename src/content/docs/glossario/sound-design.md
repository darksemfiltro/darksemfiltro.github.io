---
title: "Sound Design (Design de Som para Vídeo)"
description: "A arte e técnica de construir a arquitetura acústica de um vídeo através de camadas de música, efeitos sonoros (SFX), foley e automação de mixagem."
---

## O Papel do Sound Design na Retenção de Audiência

No YouTube, mais de **50% da percepção de qualidade de um vídeo vem do áudio**, não da imagem. Um vídeo com gráficos simples e som impecável mantém a retenção; um vídeo com visual 4K e áudio ruim é fechado em poucos segundos.

**Sound Design** é a construção intencional da paisagem sonora de um vídeo, conduzindo o foco emocional do espectador, marcando transições visuais e sustentando a energia rítmica ao longo de toda a narrativa.

---

## As 4 Camadas da Arquitetura de Áudio Profissional

```mermaid
graph TD
    A[Mixagem Final de Áudio do Vídeo] --> B[Camada 1: Voz / Narração Principal -14 LUFS]
    A --> C[Camada 2: Trilha Sonora Dinâmica -20 dB]
    A --> D[Camada 3: Efeitos de Transição Risers, Whooshes, Braams]
    A --> E[Camada 4: Foley e Texturas de Ambiente Papel, Cliques, Cidade]
```

### 1. Voz e Narração (O Centro do Mix)
- Normalizada entre **-14 LUFS e -16 LUFS** (o padrão de reprodução do YouTube).
- Frequências abaixo de 80Hz cortadas com filtro passa-alta (*high-pass*) para eliminar ruídos de vento ou batidas de mesa.

### 2. Trilha Sonora e Variação Rítmica
- A música não deve tocar monotonamente do início ao fim: alterne entre momentos de tensão, pausas súbitas de silêncio para enfatizar frases de impacto e aceleração rítmica no clímax.
- **Sidechain Auto-Ducking**: Configuração automática que reduz o volume da música em 3 a 5 dB sempre que o narrador começa a falar.

### 3. Efeitos Sonoros Pontuais (SFX)
- **Whooshes e Swishes**: Acompanham movimentos rápidos de câmera, entradas de texto e trocas de cena.
- **Risers**: Sons contínuos ascendentes que aumentam a tensão antes de uma revelação ou quebra de padrão.
- **Braams e Hits Graves**: Impactos dramáticos que marcam pontos de virada ou apresentação de conflitos.
- **Dings e Pops**: Sinalizam a aparição de ícones, números ou notificações na tela.

### 4. Textura e Foley (Realismo Tátil)
- Sons cotidianos sutis: barulho de papel jornal sendo folheado, som de giz/caneta marcadora, ruído de teclas de computador ou atmosfera de chuva. Isso ancora os gráficos digitais na realidade sensorial do espectador.

---

## Erros Comuns de Sound Design em Canais Dark

- **Trilha Alta Demais**: Música competindo com a voz e mascarando frequências médias (1kHz a 4kHz), tornando a fala cansativa de ouvir.
- **SFX em Volume Desproporcional**: Efeitos sonoros estourando no canal master sem atenuação de ganho.
- **Falta de Silêncio**: O silêncio total de 1 a 2 segundos logo após uma afirmação polêmica é uma das ferramentas de retenção mais poderosas do YouTube.

---

## Veja Também

- [TTS (Text-to-Speech)](/glossario/tts/)
- [Faceless](/glossario/faceless/)
- [Esteira de Produção de Vídeos no Estilo Vox](/guias/esteira-producao-remotion-vox/)
