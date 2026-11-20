---
title: "Studio de Música Completo, Gratuito e Local: Testei o YuE2 Studio"
description: "Análise prática do YuE2 Studio rodando localmente no Windows: instalação, requisitos de VRAM, SCORE ABC, LoRAs do Hugging Face, editor AudioMass, teste ao vivo na RTX 3060 Ti e o que realmente significa o limite de ~9.216 tokens."
type: "video"
category: "ferramentas"
tags:
  - youtube
  - sem-filtro
  - canal-dark
  - ia
  - musica-com-ia
  - yue2-studio
  - lora
  - modelos-locais
  - open-source
  - ferramentas
youtubeTitle: "Studio de Música COMPLETO, GRATUITO, ILIMITADO e com QUALIDADE SUNO"
youtubeUrl: "https://www.youtube.com/watch?v=4wAnpCPCZeY"
youtubeId: "4wAnpCPCZeY"
youtubeThumbnail: "https://i.ytimg.com/vi/4wAnpCPCZeY/hqdefault.jpg"
publishedAt: 2026-11-12
featured: true
draft: false
tools: []
relatedArticles:
  - "ela-monetizou-2-canais-de-musica-em-ingles-com-ia"
  - "modelos-locais-ia-guia-vram-custos"
  - "a-melhor-assinatura-de-ia-se-voce-for-pobre-opencode"
  - "testei-5-automacoes-gratis-que-fazem-videos-para-canal-dark"
gists: []
citedLinks:
  - title: "Site oficial do YuE2 Studio"
    url: "https://timoncool.github.io/YuE2-Studio/"
    note: "Página do projeto open source criado por Timon Cool sobre o modelo aberto YuE."
    category: "ferramenta"
  - title: "YuE2 Studio — Releases (GitHub)"
    url: "https://github.com/timoncool/YuE2-Studio/releases"
    note: "Downloads para Windows (.exe e portátil .zip), Linux, macOS e código-fonte."
    category: "ferramenta"
  - title: "AudioMass (Editor de Áudio)"
    url: "https://github.com/pkalogiros/audiomass"
    note: "Editor de áudio open source embutido no YuE2 Studio para cortes, fade in e fade out."
    category: "ferramenta"
  - title: "Hugging Face"
    url: "https://huggingface.co/"
    note: "Onde baixar gratuitamente adaptadores LoRA treinados para gêneros e estilos musicais."
    category: "ferramenta"
  - title: "MODEL_LICENSE do projeto YuE"
    url: "https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE"
    note: "Licença oficial do modelo base — confira antes de monetizar suas músicas."
    category: "fonte"
---

Criar canal dark de música sempre esbarrou no mesmo gargalo: mensalidade de ferramentas pagas, travas de download comercial e dificuldade para automatizar sem arriscar bloqueio de conta. O **YuE2 Studio** muda esse tabuleiro porque roda **localmente no seu computador**, é gratuito, tem código aberto e — na minha avaliação pelos testes do vídeo — entrega uma qualidade que chega bem perto do Suno.

Criado por *Timon Cool* em cima do modelo aberto **YuE**, o programa junta geração musical, suporte a [LoRAs](/glossario/lora/), capa de faixa, Video Studio, equalizador, modo Cover e editor de áudio na mesma interface. Abaixo está o guia direto do que funciona, do que limita e dos números reais medidos na tela.

---

## Como instalar no Windows

O caminho mais rápido é entrar no site oficial do YuE2 Studio e clicar em **Download para Windows**, o que leva direto para a página de **Releases** no GitHub. Se cair na página inicial do repositório, basta clicar em *Releases* no menu lateral.

Para Windows, existem três arquivos disponíveis:

| Opção no GitHub | Para quem serve |
|---|---|
| **`x64-setup` (`.exe`)** | Instalador padrão — recomendado para a maioria. É só avançar, escolher a pasta e abrir. |
| **Versão portátil (`.zip`)** | Descompactar sem instalar no sistema ou levar em pendrive. |
| **Código-fonte completo** | Só para quem programa ou quer modificar o estúdio com ajuda de IA. |

Também há builds para Linux e macOS na mesma página. Como o código é aberto, qualquer recurso que falte — inclusive traduzir a interface, que ainda não tem português nativo — pode ser adaptado com seu agente de código.

---

## Requisitos de GPU, VRAM e escolha do modelo

O requisito prático mostrado nos testes é **Windows com placa de vídeo de 6 GB de [VRAM](/glossario/vram/) ou mais**.

Na primeira vez que abrir o programa, clique no seu perfil no canto inferior esquerdo e vá em **Modelos**. O estúdio lista quatro variantes principais e já marca automaticamente qual é a **recomendada** de acordo com a sua GPU e memória RAM:

- Nos testes do vídeo, usei uma **RTX 3060 Ti de 8 GB de VRAM**, rodando o modelo de **~5 GB** (versão quantizada Q8).
- Não tente baixar o modelo de 15 GB numa placa de 8 GB: o computador vai travar. Use o recomendado para o seu hardware.
- Basta clicar em *Download*: o estúdio baixa e configura tudo automaticamente até ficar pronto para uso.

Nas configurações, também é possível conectar [harnesses](/glossario/harness/) e agentes CLI (ele detectou automaticamente Claude Code, Codex, OpenCode e Antigravity na minha máquina) ou servidores locais/APIs como llama.cpp e OpenRouter. Nada disso é obrigatório para gerar música. Há tema claro/escuro, ajuste de escala da interface e opção de telemetria anônima, que pode ser desligada se você preferir.

---

## Interface `Create`: estilo, letra e SCORE ABC

Ao clicar em **Create** (canto superior esquerdo), a tela lembra bastante o Suno e traz três modos no topo: **Studio** (criar do zero), **Cover** e **Simple**. No dia a dia, você vai concentrar o trabalho em **Studio**.

### 1. Título e campo de estilo
Você coloca o título da faixa e descreve o estilo no campo principal — por exemplo, *Upbeat Electro Hip Hop*, *124 BPM*, vocal em português. O YuE2 Studio identifica e separa as camadas sozinho (gênero, andamento, idioma), embora você possa abrir o editor de partes do estilo se quiser conferir item por item.

### 2. Letras (`Lyrics`) e tags de estrutura
É aqui que aparece o primeiro ponto fraco honesto em relação ao Suno:

- O Suno lida bem com tags mais soltas e até escritas em português.
- No YuE2 Studio, usar tags de seção em português não gerou bons resultados nos testes. O melhor desempenho veio seguindo as **tags estruturais em inglês** (intro, verso, pré-refrão, refrão, finalização).

Na prática, não chega a travar a produção porque qualquer LLM formata a letra com as tags padrão em inglês em segundos.

### 3. SCORE ABC (o "pensamento profundo" musical)
A seção **SCORE ABC** define se o modelo vai planejar a estrutura musical antes de sintetizar o áudio — exatamente como a cadeia de pensamento dos modelos de texto:

| Modo | O que faz | Quando usar |
|---|---|---|
| **Melody + Chords** | O modelo raciocina primeiro sobre melodia e acordes a partir do estilo e da letra. | **Recomendado** (usado em todos os testes do vídeo), principalmente para quem não domina teoria musical. |
| **Melody** | Planeja apenas a melodia, sem os acordes. | Quando quiser controle mais enxuto gastando menos contexto. |
| **Desligado** | Manda estilo e letra direto para a geração do áudio. | Testes rápidos sem etapa de planejamento. |

Ativar *Melody + Chords* consome [tokens](/glossario/token/) da janela de contexto (não consome dinheiro), mas melhora visivelmente a coerência da música.

---

## LoRAs: plugins de estilo gratuitos no Hugging Face

Uma [LoRA](/glossario/lora/) funciona aqui como um plugin de especialização musical treinado para um gênero, textura ou idioma específico. O YuE2 Studio traz um catálogo gratuito integrado puxado direto do **Hugging Face**, e você também pode pesquisar fora da vitrine inicial pelo nome do modelo + `LoRA`.

Nos testes, apareceram especializações como *Epic Trailer*, *Indie Rock*, rock industrial, vozes da Bulgária e canção italiana (com submodos como sussurro, teatro e noite). Na página do autor no Hugging Face dá para ver curtidas da comunidade, comentários, detalhes técnicos e amostras de áudio antes de baixar.

**Como instalar e ativar:**
1. No catálogo do estúdio, marque o adaptador desejado (pelo tamanho/caixa de seleção) e clique em baixar selecionado.
2. Volte para a tela **Create**, clique em **Add LoRA** e selecione o adaptador baixado.
3. Ajuste a **intensidade** da composição: `1.0` aplica 100% do treinamento da LoRA (na maioria dos casos, não há motivo para reduzir se você baixou aquele estilo justamente para usá-lo).

> **Sobre o controle de duração:** o seletor vai até 10 minutos, mas funciona como **teto máximo**, não como duração garantida. O tamanho real da música gerada depende da extensão da sua letra e da quantidade de versos. Os passos de *flow matching* foram mantidos no valor padrão.

---

## Video Studio, Cover, Equalizador e AudioMass integrados

O YuE2 Studio vai além de um gerador simples de MP3 e entrega uma pequena bancada pronta para quem publica no YouTube:

- **Capa da faixa (metadados):** puxa imagens do Wikimedia Commons, usa presets internos ou geração por IA (que por padrão depende de configurar chave do OpenRouter). Vale lembrar que essa é a capa embutida no arquivo de áudio/distribuidora, não a thumbnail do vídeo.
- **Video Studio:** acessível pelo ícone de claquete em cada música. Permite exportar vídeo direto do programa com presets de fundo, troca de cores, texto com nome da faixa, filtros e efeitos visuais como *glitch*. É simples, mas entrega a estética que muitos canais de música usam no YouTube — recurso que costuma ser pago em concorrentes.
- **Equalizador e visualizador:** oferece presets por estilo (clássico, club, dance, soft, reggae, pop) e por cenário de escuta (ambiente silencioso, barulhento, modo noturno/loudness), além de um visualizador reativo que acompanha o áudio.
- **Cover e reutilização de acordes:** nos três pontinhos de qualquer faixa, a opção **Cover** transcreve o *Score* (melodia e acordes) para a aba Cover. Se uma faixa performar bem no canal, você reaproveita a base harmônica trocando a letra ou o estilo — parecido com o recurso de clone do Suno. Também dá para reutilizar o prompt original.
- **Biblioteca, filtros e changelog:** reúne todas as gerações com filtro por curtidas (útil para curadoria), criação de playlists, aba de atualizações (o projeto vem recebendo updates frequentes) e log de atividades/erros.
- **Editor de áudio local (AudioMass):** clicando em *Edit Audio*, o programa abre o **AudioMass** embutido para ouvir a forma de onda, recortar trechos ruins e aplicar *fade in* e *fade out* sem sair do estúdio.

---

## A limitação real: não existe "acabar tokens"

Esse ponto gerou confusão nos comentários do vídeo, então vale deixar registrado com precisão:

> **Esclarecimento do criador:** não existe "acabar tokens" no YuE2 Studio. O programa é gratuito, roda na sua máquina e **não tem cota mensal ou diária**. Se você quiser gerar 1.000 músicas por dia e todas couberem na janela de contexto, vai funcionar.

O único limite real é o tamanho da **[janela de contexto](/glossario/janela-de-contexto/) por geração**:

- No modelo Q8 que rodei na RTX 3060 Ti de 8 GB, o limite máximo é de aproximadamente **9.216 tokens** (~9.200 tokens) por música.
- Esse orçamento de contexto inclui **tudo** o que vai na geração: prompt de estilo, letra, o raciocínio do SCORE ABC (em média ~2.000 tokens; num dos erros mostrados na tela, prompt + score consumiram 2.818 tokens) e os tokens da própria música.
- **Na prática:** faixas de **até 4 minutos** rodaram sem problema. Quando tentei gerar uma faixa de **10 minutos**, o modelo retornou erro por estourar a janela.
- Quem tem placa de vídeo com mais VRAM consegue baixar modelos maiores com janela mais ampla. Para vídeos longos de 1 a 3 horas no YouTube, o caminho prático é gerar faixas de 3 a 4 minutos e montar a playlist depois.

Se termos como token, quantização e janela de contexto ainda parecem grego, vale passar no [curso gratuito de IA para criadores](/cursos/ia-para-criadores/), onde explico esses fundamentos do zero.

---

## Testes reais com e sem LoRA (hip-hop, disco e sertanejo)

Fiz testes comparativos ouvindo faixas geradas com o mesmo fluxo, com e sem LoRA, em diferentes estilos:

- **Hip-hop:** com a LoRA focada em hip-hop, a batida *boom bap* ficou mais marcada e a entrada já foi direto para a letra; sem LoRA o resultado ficou diferente. Conclusão direta: **usar LoRA não garante resultado automaticamente "melhor"** — garante um resultado *diferente*, puxado para o treinamento daquele adaptador. É obrigatório testar os dois.
- **Disco:** com LoRA, a introdução levou ~25 segundos construindo a ambiência antes da voz; sem LoRA entrou cantando mais cedo, porém com uma batida inicial mais genérica.
- **Sertanejo (além de synth/neon e anime):** mesmo usando letras rápidas sem lapidação, o vocal em português e a instrumental ficaram agradáveis e ouvíveis.

Foi a primeira vez que testei uma IA musical gratuita e local entregando esse patamar. Ainda assim, a ferramenta sozinha não segura canal: o diferencial continua na qualidade da letra, nos prompts, na estética e na curadoria — exatamente como mostram os bastidores de quem já monetizou [dois canais de música em inglês com IA](/artigos/ela-monetizou-2-canais-de-musica-em-ingles-com-ia/).

---

## Por que meus 3 canais de música anteriores pararam (e o que mudou)

Já tentei tocar três canais de música antes — incluindo um de *funknejo* com estética de Saveiro que chegou a acumular boas visualizações mesmo depois de abandonado com três vídeos. Desanimei por três motivos bem práticos:

1. **Custo de assinatura:** Suno pesava para escalar testes (e ElevenLabs era ainda pior).
2. **Processo manual lento:** por preciosismo, eu passava até dois dias editando letra, ouvindo e regerando para montar um vídeo de 10 a 20 minutos.
3. **Trava de automação e termos:** o Suno não libera API oficial aberta para automatizar o fluxo com segurança, além das mudanças constantes de plataforma e regras de direitos.

Com um estúdio local, gratuito e de código aberto, o custo recorrente desaparece e abre espaço para automatizar a produção em lote — desde que a curadoria não vire lixo descartável.

---

## Teste ao vivo: quanto tempo leva para gerar

No teste gravado sem cortes (com OBS gravando e dois navegadores abertos consumindo RAM), disparei uma música com teto configurado em 4m20s numa **RTX 3060 Ti (8 GB)**:

- **Duração da faixa gerada:** 2 minutos
- **Tempo total medido:** **1 minuto e 49 segundos** (já incluindo **25 segundos de fila** — cerca de 1m10s a 1m24s de geração efetiva)
- **Fila e consumo:** você pode colocar várias faixas na fila de uma vez, e o canto da interface mostra uso em tempo real de GPU (bate 100% nos picos), CPU, VRAM e potência em watts.

O tempo final muda bastante conforme a sua placa de vídeo e o modelo escolhido, mas em uma placa intermediária de 8 GB já é rápido o bastante para produzir em ritmo confortável.

---

## Licença e uso comercial: o que checar antes de monetizar

Há duas camadas de licença que você precisa separar:

1. **O programa YuE2 Studio** é distribuído sob **licença Apache**, permissiva para uso e modificação.
2. **O modelo base YuE** segue os termos da **[MODEL_LICENSE oficial no GitHub](https://github.com/multimodal-art-projection/YuE/blob/main/MODEL_LICENSE)**.

> **Esclarecimento sobre monetização:** no meu entendimento da `MODEL_LICENSE`, **criadores individuais no YouTube podem usar e monetizar suas músicas**. O que a licença restringe é comercializar ou redistribuir o modelo em massa, revender o serviço em escala ou empacotar um produto comercial diretamente em cima dele.

Antes de monetizar ou subir faixas em distribuidoras, leia os termos atuais do programa, da variante exata do modelo que você baixou e de cada LoRA usada no Hugging Face — regras de projetos open source podem ser atualizadas pelos autores. Se quiser entender melhor como escolher hardware e modelos locais sem queimar dinheiro, veja também o guia de [modelos locais de IA, VRAM e custos](/artigos/modelos-locais-ia-guia-vram-custos/).
