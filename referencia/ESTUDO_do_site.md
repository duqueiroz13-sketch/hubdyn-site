# Estudo do site da Hubdyn

Feito em 24/11/2026, sobre o commit `2f7b157`. Nenhum código foi alterado.

## Como o estudo foi feito

- Percorri o site rodando, seção por seção, nos dois temas, em 1440 px e em 375 px.
- Reli `HUBDYN_o_que_o_sistema_faz.md` procurando o que o site ainda não usa.
- Duas pesquisas na web: as páginas iniciais de 11 empresas (Sankhya, Omie, Bling, Conta Azul, Senior, Rippling, Ramp, Attio, Linear, Odoo, Pipefy) e as técnicas de sites imersivos de 2025 e 2026.

Limites: as páginas dos concorrentes foram lidas como texto, sem ver layout nem animação. A TOTVS não abriu. Os sites de referência visual (Linear, Stripe, Igloo, Lusion e outros) não foram abertos; o que digo sobre técnica vem de documentação e artigos. Os números de conversão vêm de fornecedores de ferramentas de demonstração, não de estudos independentes.

## 1. Diagnóstico: por que parece bagunçado

O problema não é falta de recurso. É excesso de recursos com o mesmo peso e sem um fio que os ligue.

### 1.1 A primeira tela pede dez coisas ao mesmo tempo

Linha de categoria, título, quatro botões "Ver como", parágrafo de quatro frases, dois botões, uma linha de instrução, o cérebro com cerca de treze rótulos, texto de painel dentro da moldura e uma legenda. Os rótulos se sobrepõem ("Diretoria" sobre "Clientes"; "Estoque" atrás da nuvem). Ao entrar no núcleo, a imagem vira um emaranhado de linhas.

### 1.2 O site fala do produto, mas nunca mostra o produto

Tudo é metáfora (cérebro, relógio, interruptor). Não há uma única tela do sistema. A seção de telas ocupa 2.880 px de placeholders vazios no computador, 27% da altura da página. Em Omie e Senior o produto também não aparece; é uma chance de fazer melhor, hoje desperdiçada.

### 1.3 Três simulações contam a mesma história

O painel do cérebro (eventos e "Aprovar"), "Um dia na sua empresa" (eventos e "Aprovar") e o interruptor "Ligue a Hubdyn" dizem a mesma coisa: a rotina anda sozinha e a decisão é sua. O visitante vê a ideia três vezes e nenhuma função concreta.

### 1.4 Quatro navegações

Links do cabeçalho, camada "Explorar", indicador lateral e barra de progresso. "Explorar" repete o cabeçalho e não lista as perguntas nem as telas. Os rótulos numerados começam em (02) e a seção de perguntas não tem número.

### 1.5 Camadas de efeito sem hierarquia

Cursor próprio, botões magnéticos, cortes diagonais, letras entrando uma a uma, dígitos rolando, peso do título variando, grão, abertura e som. Cada um funciona; juntos, nada é o momento principal. Os sites de referência fazem poucos movimentos, grandes.

### 1.6 O ritmo cai depois dos pacotes

Toda seção usa a mesma receita: rótulo em mono, título gigante, caixas. Segurança (quatro caixas), implantação (três números) e perguntas (quatro itens) são estáticas e genéricas. A energia da página está toda na metade de cima.

### 1.7 Celular

A página tem 13.140 px, cerca de 16 telas. O topo tem 1.701 px e o cérebro só aparece depois do painel. "Um dia" tem 2.390 px.

### 1.8 Defeitos pontuais encontrados

- O interruptor mostra "Hubdyn desligada" com três das quatro linhas já ligadas pela rolagem.
- Rótulos sobrepostos no cérebro.
- "Explorar" sem as seções de perguntas e de telas.
- Placeholders de captura com altura de tela cheia.

## 2. Textos

**O que funciona:** o título "Sua operação não espera o relatório." e a frase "O seu ERP registra. A Hubdyn mostra o que fazer." Esta segunda é a melhor do site e está enterrada no meio de um parágrafo.

**O que falta:**

- **As funções que vendem.** O documento de funções tem frases concretas que o site não usa: "Meu pedido sai?", "Por que veio a você", "Quem precisa de ajuda", "Abra o sistema e veja o que só você pode destravar hoje", "Um número para cada pergunta: a tela, o relatório, a TV e a IA dizem a mesma coisa". Os cartões dos pacotes têm três tópicos curtos cada; o resto ficou de fora.
- **A Dyn IA mostrada.** O site diz que ela "explica, resume e propõe". O documento diz como: responde com gráfico e tabela, mostra de onde tirou o número, respeita o que cada pessoa pode ver, manda o relatório toda segunda. Nenhum concorrente brasileiro mostra a origem do número nem o passo de confirmação.
- **Prova.** Não há nenhuma. Depoimento e números dependem de autorização do cliente, mas existe prova que não depende: o produto visível, funções específicas e a frase já aprovada "roda em operação real na indústria".
- **Perguntas.** São quatro. Faltam as que um diretor faz: quanto custa, como os dados entram, quanto tempo leva, com quais ERPs funciona, o que acontece com meus dados.

**O que revisar:**

- "Trade Field" é nome interno e em inglês para um público geral. Decisão do dono.
- A faixa de frases ("Avisa antes, não depois") é genérica; qualquer concorrente poderia assinar.
- "IA presente, com segurança. A decisão é sempre sua." junta duas ideias num título.
- O formulário pede nome, empresa e WhatsApp. Não pede e-mail e não oferece horário.

## 3. O que o mercado faz

**Clichês que todos repetem:** superlativo no título ("mais completa", "tudo em um só lugar"); IA com nome de mascote e contagem de agentes; números de vaidade e faixa de logos; "Fale com especialista" como único caminho.

**Espaços vazios, onde a Hubdyn já tem resposta:**

| Espaço | Situação no mercado | O que a Hubdyn tem |
|---|---|---|
| Trabalhar ao lado do ERP | Todos vendem substituição | Posicionamento já definido |
| IA com a pessoa no controle | Só Attio e Pipefy chegam perto | "Propõe; você confirma", com a origem do número |
| Um dia de operação | Ninguém conta a rotina por horário ou papel | "Um dia na sua empresa" e "Ver como" |
| Personalizar antes do formulário | Só a Ramp | "Monte a sua empresa" |
| Franqueza sobre o que não faz | Ninguém | A lista existe no briefing |

**Arco das melhores páginas (Linear, Attio, Ramp, Rippling):** título com ponto de vista; produto visível logo no início; prova curta; blocos por fluxo de trabalho, não por módulo; IA dentro dos fluxos, não em seção própria; sinal de produto vivo (novidades); dois caminhos de ação.

**Conclusão:** as ideias do site são boas e raras. O que falta é edição e produto na tela.

## 4. Proposta: um fio só

Hoje o site tem um cérebro, um relógio, um interruptor e sete blocos, cada um num canto. A proposta é que seja uma coisa só: **a empresa viva**. Uma nuvem de pontos acompanha a página e muda de forma a cada capítulo, e o conteúdo de cada capítulo é o produto sendo operado.

### 4.1 Estrutura em seis capítulos

| Capítulo | Conteúdo | Forma da nuvem |
|---|---|---|
| 1. Topo | Título, uma frase ("O seu ERP registra. A Hubdyn mostra o que fazer."), um botão. Rótulos do cérebro só ao passar o mouse | Cérebro |
| 2. Três perguntas | Três telas pequenas e operáveis, refeitas em HTML com dados fictícios: "Meu pedido sai?", "Por que veio a você", e uma pergunta à Dyn IA com gráfico e a origem do número | Pontos se alinham em grade |
| 3. Um dia | A simulação atual, absorvendo os eventos do cérebro. "Ver como" passa a morar aqui: o mesmo dia visto pela diretoria, pelo comercial, pela operação | Anel do relógio |
| 4. Pacotes | Sete pacotes, cada um com uma tela pequena no lugar dos tópicos. "Monte a sua empresa" mora aqui: ligar pacotes monta o perfil | Sete blocos |
| 5. Confiança | Segurança, implantação, "o que a Hubdyn não faz" e perguntas ampliadas, numa grade de caixas de tamanhos diferentes | Nuvem em repouso |
| 6. Demonstração | Perfil montado, formulário com e-mail, escolha de horário depois do envio | Símbolo da Hubdyn |

O interruptor "antes e depois" sai como seção e vira o texto de apoio do capítulo 2. A seção de telas em 3D sai: as telas operáveis fazem esse papel sem depender de capturas.

### 4.2 Onde o Three.js sobe o nível

- **Mudança de forma por capítulo.** Os mesmos pontos têm um destino para cada forma, e a rolagem comanda a passagem. Isso cabe no WebGL atual; não exige WebGPU, que nesta escala não traz ganho.
- **Rótulos fora do canvas.** Setores e pessoas viram elementos HTML posicionados sobre a cena. Ficam nítidos, não se sobrepõem, são lidos por leitor de tela, e o motor de 772 linhas com dois desenhos sobrepostos encolhe.
- **Níveis de qualidade medidos.** Quantidade de pontos ajustada pelos quadros por segundo reais do aparelho, com o desenho 2D como piso.
- **Risco a testar antes:** a cena atrás da página pode atrasar em relação ao texto na rolagem nativa. Só importa se algo precisar ficar colado a um elemento; uma nuvem solta ao fundo não sofre. Fazer um protótipo de um capítulo antes de decidir.

### 4.3 Menos efeitos, maiores

Manter: a mudança de forma da nuvem, os números que rolam, a entrada dos títulos. Cortar ou reduzir: cursor próprio, magnetismo, cortes diagonais, grão, som, variação de peso do título. A abertura pode virar o primeiro movimento da nuvem.

Navegação: cabeçalho e indicador lateral. A camada "Explorar" fica só como menu do celular.

### 4.4 Ideias fora da caixa

1. **O site se adapta ao visitante.** Depois de montar a empresa, o dia, os pacotes e os contadores refletem o perfil, com uma barra fixa: "Sua empresa: distribuição, 20 a 100 pessoas, 5 setores".
2. **A hora real.** O relógio abre na hora local do visitante: "São 14:32. A esta hora, numa empresa com Hubdyn…".
3. **Pergunte à Dyn IA.** Quatro perguntas prontas; a resposta chega com gráfico e "de onde tirei". Roteirizado e marcado como simulação.
4. **Busca com Ctrl K** no site, igual à do sistema.
5. **Resumo da visita.** As decisões que o visitante aprovou na simulação aparecem ao lado do formulário e seguem no campo `perfil`.
6. **Link da empresa montada**, para mandar a um sócio. Leva só o perfil, sem dado pessoal.
7. **O que a Hubdyn não faz.** Não emite nota, não substitui o ERP, não age sem clique. Nenhum concorrente diz.

### 4.5 Fora da home

- Páginas internas por pacote, uma da Dyn IA e uma de segurança. O briefing prevê "ERP" nas páginas internas, e hoje elas não existem.
- Página de novidades, como sinal de produto vivo.
- Medição com consentimento: cliques nos botões, conclusão do montador, início e envio do formulário. Hoje não há como saber o que funciona.

## 5. Caminhos

| Caminho | O que é | Resultado |
|---|---|---|
| A. Arrumar | Corrigir os defeitos, tirar a seção vazia, enxugar o topo e os efeitos, ampliar as perguntas | Site limpo, mesmo conceito, ainda sem produto na tela |
| **B. Um fio só (recomendado)** | Refazer a home nos seis capítulos, com a nuvem que muda de forma e as telas operáveis | O salto pedido. Reaproveita o cérebro, o dia, o montador e o formulário |
| C. O site é o sistema | A home inteira imita a tela do produto | Muito marcante, mas arriscado no celular e para quem só quer entender o que é |

O caminho B pode começar pelo A: as correções valem nos dois.

### Ordem sugerida para o caminho B

1. Correções do item 1.8 e retirada da seção vazia.
2. Roteiro e textos novos dos seis capítulos, para aprovação antes de construir.
3. Protótipo da nuvem mudando de forma em um capítulo, para medir desempenho.
4. As três telas operáveis.
5. Pacotes com o montador; confiança; demonstração com horário.
6. Páginas internas e medição.

## 6. O que depende do dono

- **O briefing muda.** O `CLAUDE.md` manda copiar os textos do protótipo e não criar seções. O caminho B exige textos novos e outra estrutura; os dois precisam ser aprovados e o briefing atualizado. O palco do cérebro "sempre com moldura" também muda.
- **Quais telas mostrar** nas três perguntas e nos pacotes, e se os nomes de função ("Meu pedido sai?") podem aparecer.
- **"Trade Field"**: manter ou trocar por um nome geral.
- **Preço**: responder ou não nas perguntas.
- As pendências de antes continuam: prazo de implantação, domínio, hospedagem, destino do formulário, links de privacidade e "Entrar", favicon.
