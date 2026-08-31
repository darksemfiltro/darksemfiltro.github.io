---
title: "TTS (Text-to-Speech / Síntese de Voz)"
description: "Tecnologia neural de conversão de texto escrito em fala audível e expressiva, com suporte a clonagem de voz, controle de prosódia e baixa latência."
---

## O Que É TTS Neural?

**TTS** (*Text-to-Speech* ou Síntese de Texto para Voz) é o ramo da inteligência artificial focado em converter caracteres escritos em ondas sonoras que reproduzem a fala humana com naturalidade, cadência e entonação emocional.

Enquanto os sistemas legados de TTS (dos anos 2000 e 2010) utilizavam síntese concatenativa (juntando pequenos pedaços de áudio gravados, resultando em vozes mecânicas e monótonas), os sistemas modernos de **TTS Neural** operam com modelos generativos profundos (como redes neurais de difusão de áudio e arquiteturas baseadas em Transformers).

---

## Como Funciona o Pipeline de Síntese de Voz Moderna

```mermaid
graph LR
    A[Texto de Entrada] --> B[Análise Fonética & Tokenização]
    B --> C[Modelo Acústico: Geração de Mel-Espectrograma]
    C --> D[Vocoder Neural: Conversão em Onda de Áudio PCM]
    D --> E[Arquivo de Áudio Final WAV/MP3]
```

1. **Front-End Fonético**: O texto é normalizado (convertendo números, siglas e pontuações em fonemas).
2. **Modelo Acústico**: A rede neural prevê as frequências, a duração de cada sílaba, as pausas e a curva de entonação (*prosódia*), gerando uma imagem de frequências chamada *Mel-Espectrograma*.
3. **Vocoder Neural**: Um modelo (como HiFi-GAN, WaveGlow ou vocoders de difusão) transforma o espectrograma em ondas sonoras com alta fidelidade (24kHz ou 48kHz).

---

## Recursos Avançados em Plataformas de TTS

### 1. Clonagem de Voz Instantânea (*Zero-Shot Voice Cloning*)
Modelos como ElevenLabs e MiniMax Speech conseguem clonar a identidade e o timbre de uma pessoa a partir de uma amostra de áudio limpa de apenas **30 segundos a 1 minuto**, sem necessidade de retreinar o modelo do zero.

### 2. Controle de Prosódia e Emoção
Parâmetros que permitem ao criador ajustar:
- **Estabilidade (*Stability*)**: Valores mais altos tornam a voz mais constante e previsível; valores mais baixos introduzem variações emocionais e expressividade.
- **Similaridade (*Clarity / Similarity Boost*)**: Nível de fidelidade acústica em relação ao áudio original de referência.
- **Tags de Expressão**: Comandos de fala como `[sigh]`, `[whisper]`, `[laugh]` ou pausas marcadas `...` para simular hesitações humanas genuínas.

---

## Principais Soluções de TTS para Canais Dark

| Ferramenta | Tipo de Hospedagem | Qualidade em Português | Ponto Forte |
|---|---|---|---|
| **ElevenLabs** | Nuvem (API Paga) | Excepcional | Biblioteca rica de vozes e clonagem instantânea |
| **MiniMax Speech** | Nuvem (API Paga) | Altíssima | Excelente custo-benefício e prosódia humana |
| **LMNT** | Nuvem (API) | Alta | Baixa latência e clonagem acessível |
| **F5-TTS / Kokoro** | Local (Open Source) | Boa / Média | Custo zero e execução 100% offline |

---

## Veja Também

- [Sound Design](/glossario/sound-design/)
- [Canal Dark](/glossario/canal-dark/)
- [Faceless](/glossario/faceless/)
- [Módulo 4 do curso: Provedores, agregadores e roteadores](/cursos/ia-para-criadores/modulo-04/)
