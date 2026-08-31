---
title: "VRAM (Video Random Access Memory)"
description: "A memória de vídeo dedicada da GPU: o recurso de hardware mais crítico para rodar LLMs locais, geração de imagens (Flux/SDXL) e esteiras de renderização."
---

## O Que É VRAM e Por Que Ela É Vital em IA?

**VRAM** (*Video Random Access Memory*) é a memória física de altíssima velocidade localizada diretamente na placa de vídeo (GPU). Diferente da memória RAM convencional do computador, a VRAM possui largura de banda de dados extrema (centenas de gigabytes por segundo), permitindo que processadores massivamente paralelos (Tensor Cores / CUDA Cores) realizem os bilhões de cálculos matriciais exigidos por redes neurais.

No ecossistema de inteligência artificial local e criação de conteúdo, a VRAM é o **principal fator limitante de hardware**: ela determina se um modelo roda com fluidez instantânea na GPU ou se precisa ser transferido para a CPU, onde a velocidade de geração despenca dramaticamente.

---

## Cálculo de Consumo de VRAM para Modelos de Linguagem (LLMs)

Para carregar um modelo de linguagem na VRAM, a fórmula básica de alocação de memória é:

$$\text{VRAM Necessária} \approx (\text{Número de Parâmetros em Bilhões}) \times (\text{Bytes por Parâmetro}) + \text{Memória de Contexto KV Cache}$$

### Consumo por Precisão / Quantização

- **16 bits (FP16 / Precisão Completa)**: $\approx 2.0\text{ GB por bilhão de parâmetros}$. Um modelo de 8B consome ~16 GB de VRAM.
- **8 bits (Q8_0)**: $\approx 1.1\text{ GB por bilhão de parâmetros}$. Um modelo de 8B consome ~9 GB de VRAM.
- **4 bits (Q4_K_M)**: $\approx 0.6\text{ GB por bilhão de parâmetros}$. Um modelo de 8B consome ~4.8 GB de VRAM.

> [!IMPORTANT]
> **O Impacto do KV Cache**: À medida que a janela de contexto da conversa cresce (de 2.048 para 16.384 ou 32.768 tokens), o histórico de atenção armazenado na VRAM (*KV Cache*) pode adicionar de 1 GB a mais de 6 GB de consumo adicional de memória de vídeo.

---

## Tabela de Dimensionamento de VRAM para Criadores

| Capacidade de VRAM | GPUs Comuns | Modelos de Texto Suportados | Modelos Visuais Suportados |
|---|---|---|---|
| **6 GB** | RTX 2060, RTX 3060 Laptop | `llama3.2:3b`, `qwen2.5:3b` | SD 1.5, Upscalers leves |
| **8 GB** | RTX 3070, RTX 4060 | `llama3.1:8b (Q4)`, `mistral:7b` | SDXL (com otimizações), ComfyUI básico |
| **12 GB** | RTX 3060 12GB, RTX 4070 | `deepseek-r1:14b`, `qwen2.5:14b` | Flux.1 Schnell, SDXL em alta resolução |
| **16 GB** | RTX 4080, RX 7900 GRE | `qwen2.5:14b (Q8)`, `llama3.1:8b (FP16)` | Flux.1 Dev (Q4/Q8), ComfyUI avançado |
| **24 GB** | RTX 3090, RTX 4090 | `deepseek-r1:32b`, `qwen2.5:32b` | Flux.1 Dev FP16, LoRA Training local |
| **48 GB+** | Multi-GPU (2x RTX 3090/4090) | `llama3.3:70b (Q4)`, `deepseek-r1:70b` | Treinamento avançado e batch rendering |

---

## Veja Também

- [Como Configurar e Rodar Modelos de IA Locais com Ollama](/guias/configurando-modelos-locais-ollama/)
- [Modelos Locais de IA: Guia de VRAM e Custos](/artigos/modelos-locais-ia-guia-vram-custos/)
- [IA Generativa](/glossario/ia-generativa/)
- [Modelo Aberto (Open Weights)](/glossario/modelo-aberto/)
- [Módulo 9 do curso: Geopolítica, modelos abertos e custo real](/cursos/ia-para-criadores/modulo-09/)
