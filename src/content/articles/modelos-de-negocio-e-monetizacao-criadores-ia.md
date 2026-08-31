---
title: "Modelos de Negócio com IA: Prospecção, Sites Locais e o Negócio de Uma Pessoa"
description: "O que cinco transcrições completas revelam sobre monetizar com inteligência artificial: os quatro passos e a matemática real da prospecção no Google Maps, o Antigravity prospectando e publicando sites sozinho, as cinco formas de monetização que um criador realmente detalha e o que separa um negócio de uma pessoa só de um autoemprego disfarçado."
type: "independent"
category: "monetizacao"
tags:
  - monetizacao
  - claude-code
  - google-maps
  - prospeccao
  - one-person-business
  - agencia-de-ia
publishedAt: 2026-08-22
updatedAt: 2026-08-22
author: "Dark Sem Filtro"
featured: false
draft: false
tools: []
relatedArticles: []
---

Cinco criadores de conteúdo demonstram, na prática e com fluxos reais em tela, formas distintas de transformar Claude Code, agentes de navegador e automação em receita recorrente e esteiras de serviço. O fio condutor é claro: nenhum deles depende de uma única fonte de monetização.

---

## Prospecção com IA: Google Maps como motor de demanda

Dois vídeos resolvem o mesmo problema, "para quem eu vendo isso", usando a mesma fonte pública: o Google Maps, onde negócios locais já têm avaliação, telefone, endereço e, na maioria dos casos, um site fraco ou nenhum site.

### O método de quatro passos de Afonso Lopes

**Afonso Lopes** (*"CLAUDE CODE + GOOGLE MAPS = R$ 11.900/mês"*) estrutura o vídeo inteiro em torno de uma tese: o que faz um site vender não é estética, é conversão, "é ela que faz o dono do negócio te pagar todo mês". Isso muda como ele escolhe cliente, aborda e cobra.

**Passo 1, escolher onde prospectar.** Ele defende nichos de ticket médio para alto (dentista, advogado, clínica de estética, energia solar, arquiteto, clínica veterinária, marmoraria), porque o trabalho de montar e vender um site é o mesmo independente do faturamento do cliente: "não importa se é um cliente que tem faturamento de 5.000 ou 100.000 por mês, o que muda é quanto a pessoa consegue pagar sem pensar muito". Dentro do Maps, ele prioriza dois tipos de alvo: negócios que já pagam anúncio patrocinado (sinal de que já entenderam que cliente custa dinheiro, e se o anúncio joga tráfego para uma página fraca, "está queimando dinheiro todo dia sem perceber") e negócios sem nenhum site, que vivem só de perfil no Google ou Instagram (mais fáceis de vender porque não existe comparação com um site anterior). Para prospectar em volume ele cita a **Apify**, ferramenta de scraping que permite exportar em massa os dados do Maps e filtrar quem tem site e quem não tem.

**Passo 2, a abordagem.** Três regras. Primeiro, prospectar antes de construir: manda uma mensagem perguntando se o dono quer ver como ficaria o site dele, e só abre o Claude Code depois que a pessoa responder que sim, para não desperdiçar trabalho com quem nunca vai responder. Segundo, a mensagem precisa ser curta e específica (citar o nome do negócio, o serviço ou a nota das avaliações, apontar sem ofender uma falha concreta como "não achei no seu site um formulário ou um jeito fácil de pedir orçamento") e terminar em pergunta de sim ou não, sem falar de preço nem mandar portfólio. Terceiro, para o comércio da própria região, ele recomenda filtrar o Maps pelo próprio bairro, porque dá para visitar o dono pessoalmente, e isso muda a percepção: "o dono para de te ver como mais uma mensagem de WhatsApp e passa a te ver como alguém da região que entrou na loja dele".

**Passo 3, a construção.** Ele hospeda em Cloudflare Pages (gratuito, até cerca de cinco páginas) ou Vercel para projetos com mais conteúdo, tipo blog. O diferencial que ele mostra na tela são skills próprias do Claude Code (vendidas separadamente ou incluídas na formação paga dele) que automatizam copy, SEO, design e efeitos visuais. O fluxo real, gravado ao vivo: envia a URL do site atual para remodelar, tira prints das páginas existentes, copia do Google Maps o endereço, telefone e horário de funcionamento, pede para manter as fotos reais do negócio quando possível, e deixa a skill rodar. Dois exemplos aparecem prontos na tela: um site de advocacia feito do zero em cerca de dez minutos e o redesign de um site de marmoraria em cerca de quinze, ambos com formulário de orçamento que gera uma mensagem de WhatsApp pré-preenchida com os dados que a pessoa digitou (nome, telefone, cidade, tipo de material, projeto), prova social na forma de "trabalhos entregues" e depoimentos, e uma seção de chamada para ação logo na primeira dobra.

**Passo 4, o preço.** Dois modelos, não um só. Cobrança única: entre **R$ 1.000 e R$ 3.000**, podendo passar disso conforme o número de páginas e a quantidade de texto e fotos tratadas, mas com a desvantagem de que no mês seguinte ele precisa recomeçar do zero atrás do próximo cliente. Cobrança recorrente, que ele diz preferir: mensalidade entre **R$ 100 e cerca de R$ 1.500**, onde a base de R$ 100 a R$ 200 cobre só manter o site no ar, e o valor sobe conforme entra manutenção real (artigos novos todo mês, trocas de cardápio ou preço, SEO, gestão do Google Meu Negócio). A conta que dá o título do vídeo é apresentada como exemplo hipotético, não como faturamento real dele: sete clientes pagando setup de cerca de R$ 1.500 cada somam R$ 10.500, e se cada um desses sete também pagar uma recorrência de R$ 200, isso soma outros R$ 1.400 por mês, chegando aos R$ 11.900 do título (a fala nessa parte do áudio tem alguns dígitos pouco nítidos na transcrição, mas a lógica do cálculo é clara: setup mais recorrência empilhada em uma carteira pequena de clientes).

### A versão automatizada de Helio Arreche

**Helio Arreche** (*"DEIXEI o ANTIGRAVITY usar meu navegador por 20 minutos"*) mostra essencialmente o mesmo funil de Afonso Lopes, mas delegado inteiro a um agente que opera o navegador, o **Antigravity**. Ele descreve a arquitetura em três peças: skills (as instruções que ensinam o agente a executar cada etapa), um servidor/CRM leve que guarda os leads, e conectores que dão ao agente acesso a Maps, e-mail e hospedagem.

A instalação é feita colando o link de um repositório GitHub numa conversa nova do Antigravity e pedindo para instalar as skills; o agente configura sozinho o MCP e registra os comandos. Depois disso, um comando de setup pergunta nome, WhatsApp, cidade e região preferidas de prospecção, nichos, quantidade de leads, e confirma que o modo de envio de proposta é "rascunho no Gmail para revisão", ou seja, nada sai automaticamente sem aprovação humana. O plugin usado (**gemini-prospector**) já havia sido lançado por ele para Claude Code, Codex e Kimi antes de chegar ao Antigravity.

No teste que ele grava ao vivo, pede "três dentistas em São Paulo capital", e o agente traz cinco resultados (busca um pouco a mais do que o pedido para poder descartar os piores), com nota de avaliação de cada um (4.8, 4.9, 5.0) visível no dashboard. O comando "redesign premium [nome do cliente]" gera a nova versão do site, editável depois visualmente no próprio painel (troca de logo, imagens, texto). A hospedagem é feita via HostGator (ele usa e indica seu link de afiliado com desconto, plano M com 60 sites), com um comando de "deploy" que publica automaticamente num subdomínio. Só então o comando final gera a proposta como rascunho no Gmail, pronta para revisão e envio manual.

Um detalhe que ele explica com uma justificativa própria: optou por não automatizar o envio pela via mais óbvia, o WhatsApp, "porque a recusa é muito maior, pelo menos foi, porque eu testei". Ele também recomenda não usar exatamente os nichos e regiões mais óbvios (cita dentista como exemplo), já que o plugin é gratuito e outras pessoas que assistem ao mesmo vídeo tendem a mirar nos mesmos alvos.

Juntos, os dois vídeos descrevem o mesmo modelo de negócio por dois caminhos: um manual, ensinado passo a passo, e outro majoritariamente automatizado por um agente de navegador, com aprovação humana só no envio final.

---

## Vender sistemas de IA para empresas (não só sites)

**Vagner Mazzeo** (*"Fiz 300k em 3 meses com Claude Code"*) narra uma operação mais ampla: serviço para empresa, infoproduto e comunidade ao mesmo tempo, e ele mesmo faz a soma dessas fontes em tela.

De serviço, ele afirma ter faturado R$ 71.000 no primeiro mês. No segundo mês diz ter "tirado o pé do acelerador" para dar atenção aos clientes já fechados, enquanto as vendas do curso começavam a entrar. No terceiro mês declara R$ 21.000 em serviços, e resume o total de serviço nos três meses em R$ 141.000. A esse valor soma cinco mentorias vendidas a R$ 2.000 cada (R$ 10.000). Do infoproduto, que ele chama de "Mazyos", afirma ter faturado mais de R$ 160.000 em três meses de forma orgânica, "sem investir um real em tráfego", puxado pelo canal do YouTube, mais R$ 6.000 de AdSense. Somando tudo, ele chega a R$ 321.000, valor citado como o "300k" do título.

Ferramentas que ele de fato nomeia falando: **InfinityPay**, para receber pagamento de clientes; **Loom**, onde grava calls e entregas; e o **Captei**, um SaaS de captação de leads incluído no material. Exemplos de esteiras descritas: um agente SDR vendido por R$ 5.000 mais R$ 800 por mês de recorrência para um cliente de engenharia; um pacote de site mais Google Ads por R$ 5.000 para outro cliente; um cliente de e-commerce com mais de mil SKUs com integração de catálogo e relatórios automáticos; e um CRM personalizado para uma construtora.

Um ponto que pede ceticismo, coerente com a proposta deste site de não amplificar prova social sem verificação: boa parte do vídeo é dedicada a mostrar capturas de tela de saldo bancário, prints de mensagens de alunos relatando vendas e fotos de comemoração. Nenhum desses números é auditável externamente, são relatos do próprio criador e de terceiros, portanto devem ser interpretados com cautela.

Ele também menciona manter uma comunidade no Discord e atuar como agência de IA, confirmando o padrão de modelo híbrido: serviço, infoproduto, mentoria e comunidade, não uma fonte única de receita.

---

## O negócio de uma pessoa: teoria vs. realidade de escala

**Mateus Dias** (*"O Negócio de 1 Pessoa Está Mais Próximo do Que Parece"*) é o vídeo mais explícito em admitir os limites da própria tese. Ele apresenta o caso de Sam Altman, que teria apostado num grupo de CEOs do Vale do Silício sobre quando uma empresa chegaria a US$ 1 bilhão de valor com uma única pessoa no quadro de funcionários, e afirmado em 2026 que isso já aconteceu com uma empresa ligada à OpenAI. Vale o alerta de que essa é uma fonte interessada falando do próprio ecossistema, não um dado independente, e o próprio Mateus Dias trata a informação como pano de fundo, não como prova.

O contraponto mais honesto do vídeo é a própria startup dele, **Chat Funnel**, criada no fim de 2023, hoje faturando cerca de R$ 100.000 por mês com a meta declarada de chegar a R$ 1 milhão por mês. A equipe começou o ano com 16 pessoas, foi enxugada para 12, e ele já avisa que vai precisar contratar de novo em breve. Ou seja: o próprio autor do vídeo não roda um negócio de uma pessoa só, e usa isso para argumentar algo mais específico do que "trabalhe sozinho".

A tese central é sobre três alavancas de crescimento (tempo, dinheiro, pessoas) e a ideia de que a IA amplificou tanto a alavanca de tempo que ela sozinha sustenta crescimento por mais tempo antes de forçar a contratação de gente. "One Person Business" não significa uma pessoa fazendo tudo, significa uma pessoa no quadro societário delegando trabalho para software, agentes de IA e freelancers organizados em processos documentados. Ele cita como referência o criador de conteúdo Dan Koe e o livro *Trabalhe 4 Horas por Semana*, e dá exemplos de empresas americanas com mais de dez milhões de dólares de faturamento anual e uma pessoa só no quadro de funcionários (cita nomes como Peter Levels, Gumroad e outras, dizendo não ter encontrado nenhum caso brasileiro equivalente). Ele reforça que esse modelo só funciona escalado dentro da internet: "você pode plantar morango e vender morango, mas dificilmente vai conseguir escalar isso", porque fora da internet não existe a mesma alavancagem de alcance.

Toda empresa, segundo ele, precisa cobrir cinco áreas independente do tamanho da equipe: produto, venda, controle (gestão), entrega e aquisição. E ele detalha os próprios números dos últimos doze meses, com a ressalva de que ainda não tinha consolidado tudo na hora da gravação: a agência de implementação de IA faturou cerca de R$ 800.000, o Chat Funnel outros R$ 800.000 (mas com "milhões" investidos ainda não recuperados), e um terceiro projeto, o **Tamblow**, um SaaS de geração de thumbnails que ele mesmo programou sozinho com Claude Code depois de validar a ideia nos comentários de um vídeo anterior, faturou cerca de R$ 60.000 no total, algo como R$ 10.000 por mês, com margem de cerca de 95% porque o único custo fixo é a hospedagem no Lovable. O dado que ele destaca como mais interessante não é o maior faturamento, é que esse microSaaS solo foi, proporcionalmente, o negócio mais lucrativo dos três que ele testou no último ano.

Ele fecha com um exercício prático de sete dias para quem quer testar se o próprio negócio comporta esse modelo: nos dias 1 e 2, listar tudo que você faz no dia a dia; documentar isso em processos; nos dias 3 e 4, testar se esses processos funcionam sozinhos; nos dias 5 e 6, delegar essas tarefas para freelancer ou IA; no dia 7, revisar o que funcionou e corrigir.

---

## Cinco formas de monetizar conhecimento em IA

**Rafael Melgaço** (*"Soberania com IA: as 7 formas de monetizar e como aprender IA sozinho"*) constrói o vídeo em torno de um método de decisão, não de um serviço específico para vender. A base é o raciocínio por primeiros princípios, ilustrado com o exemplo de Elon Musk questionando o preço de mercado de uma bateria (citado no vídeo como cerca de US$ 600 por kWh) ao decompor do que ela é feita (cobalto, níquel, alumínio, carbono, polímeros) e recalcular o custo real dos materiais, chegando a algo em torno de US$ 80 por kWh, cerca de dez vezes mais barato que o preço aceito pelo mercado.

Ele nomeia três erros que travam quem tenta monetizar com IA: estudar por medo de ficar para trás em vez de ter um objetivo claro; se preocupar com qual ferramenta usar antes de saber para quê; e terceirizar a decisão para opinião de influenciador em vez de testar na prática. A partir daí, apresenta duas "engrenagens". A primeira é o **fluxo de decisão inteligente**, em quatro etapas: definir o resultado que você quer atingir, desmembrar esse resultado em microtarefas, identificar qual ferramenta cada tarefa exige, e só então aprender e executar, nessa ordem, porque escolher a ferramenta antes do objetivo é justamente o erro mais comum que ele descreve. A segunda é o **método de aprendizado em três pilares**: técnica (aprender a mexer na ferramenta), lógica (aprender a combinar as peças da ferramenta para montar algo que ninguém te ensinou pronto, exemplificado com blocos condicionais de uma ferramenta como o Manychat, onde uma tag de "comprou" decide quem recebe ou não uma mensagem de cupom) e maestria (quando a competência se torna automática, como trocar marcha dirigindo, e deixa de consumir atenção consciente).

Como prova prática do próprio método, ele cita um CRM open source e gratuito que criou, o **Deskcomm CRM**: o projeto passou de 576 estrelas no GitHub e quase 3.000 downloads. Roda na própria VPS do usuário, sem assinatura mensal (ele estima que cobraria entre R$ 197 e R$ 300 por mês se fosse vender como assinatura). O sistema combina três peças: um sistema de casos, onde a IA abre um chamado quando não sabe resolver algo em vez de inventar resposta ou prometer transferir para um humano sem transferir de verdade; uma ferramenta MCP, que dá à IA acesso ao banco de dados; e crons, que detectam silêncio numa conversa e disparam follow-up automático, com blocos de atraso e mensagem inspirados no mesmo conceito de blocos do Manychat.

Sobre as formas de monetizar, o conteúdo detalha cinco caminhos práticos: **serviço** (fechou quatro clientes em uma semana automatizando atendimento com Manychat), **venda de conhecimento** (criou um curso ensinando o mesmo processo), **afiliação e parceria** (virou afiliado do Manychat, chegando ao topo global da plataforma), **patrocínio** (parceria com provedores de hospedagem) e **comunidade** ("Comunidade dos Magos", com mentorias e aulas gravadas). E fecha com a ressalva mais importante para quem está começando: **prestar serviço é a melhor porta de entrada e a pior forma de escalar**.

---

## O padrão que se repete nos modelos analisados

Analisando esses modelos de operação lado a lado, os padrões estruturais ficam evidentes:

- **Claude Code aparece como ferramenta de produção real, gravada em tela**, não como menção solta: Afonso Lopes constrói um site inteiro em dez a quinze minutos usando skills próprias; Mazzeo diz que "tudo que eu entrego pro cliente é criado com Claude Code", do site ao agente SDR; Mateus Dias programou sozinho o Tamblow com Claude Code depois de validar a ideia nos comentários de um vídeo.
- **A recorrência é sistematicamente preferida à venda única.** Afonso Lopes diz explicitamente que prefere mensalidade a cobrança única porque "a mensalidade acaba somando". Mazzeo cobra R$ 800 por mês num agente SDR além do valor de implementação. Melgaço estrutura a própria vida financeira em torno de comunidade recorrente (R$ 9,90/mês) em vez de vender ativamente.
- **Nenhum dos cinco defende fonte única de receita**, e agora dá para ver o motivo com mais precisão: Mazzeo soma serviço, curso, mentoria, comunidade e AdSense porque cada fonte tem volatilidade diferente ("o marketing digital é muito incerto"); Melgaço lista cinco fontes com datas e números específicos; Mateus Dias mostra três negócios com margem e maturidade completamente diferentes (agência com boa margem mas trabalho intenso, Chat Funnel com faturamento alto mas investimento ainda não recuperado, e um microSaaS pequeno mas com a maior margem proporcional dos três).
- **Todo o conteúdo é, ele mesmo, um funil.** Os cinco vídeos descrevem, na fala ou na descrição, uma oferta paga própria do criador: formação (Afonso Lopes), produto e hospedagem por afiliação (Helio Arreche), comunidade e patrocínio (Rafael Melgaço), curso e comunidade no Discord (Vagner Mazzeo), evento presencial pago em 29 e 30 de agosto (Mateus Dias). Isso não invalida o conteúdo técnico, mas é o mesmo padrão de canal-como-vitrine que qualquer criador precisa reconhecer tanto consumindo quanto produzindo esse tipo de vídeo.
- **Os números grandes e específicos merecem o maior ceticismo, não o menor.** É justamente nos valores mais impressionantes (R$ 300 mil em três meses, saldos de conta mostrados em tela, prints de terceiros comemorando venda) que a verificação é mais fraca: são autorrelatos e capturas de tela sem auditoria externa. Os números mais críveis são os operacionais e verificáveis fora do vídeo, como as 576 estrelas no GitHub do Deskcomm CRM ou o plano de hospedagem específico da HostGator, porque esses existem independente do que o criador diz sobre eles.

---

## Fontes

- ["CLAUDE CODE + GOOGLE MAPS = R$ 11.900/mês"](https://www.youtube.com/watch?v=0beNqWZ-XDk) — Afonso Lopes | Automações IA
- ["DEIXEI o ANTIGRAVITY usar meu navegador por 20 minutos (ele voltou Vários clientes)"](https://www.youtube.com/watch?v=TH5j8o8I-pY) — Helio Arreche
- ["Soberania com IA: as 7 formas de monetizar e como aprender IA sozinho"](https://www.youtube.com/watch?v=xvqYMd7IEE8) — Rafael Melgaço
- ["Fiz 300k em 3 meses com Claude Code"](https://www.youtube.com/watch?v=ag4DgBXa5jU) — Vagner Mazzeo
- ["O Negócio de 1 Pessoa Está Mais Próximo do Que Parece"](https://www.youtube.com/watch?v=hNzl4q_RpEs) — Mateus Dias
