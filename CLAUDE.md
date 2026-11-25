# Site da Hubdyn — briefing para construção

Este repositório é o site institucional da Hubdyn. Ele é separado do sistema (dashboard_faturamento): não importa código, não acessa o banco e não usa variáveis de ambiente do sistema.

## Referências

- **Roteiro aprovado (24/11/2026):** `referencia/ROTEIRO_home_v2.md`. É a fonte de verdade para a estrutura e os textos da home ("um fio só", seis capítulos). O diagnóstico que levou a ele está em `referencia/ESTUDO_do_site.md`.
- **Protótipo original:** `referencia/HomeOusada.dc.html` (Home B, "ousada"). Continua valendo para o estilo visual (cores, tipografia, bordas, sombras) e para os textos marcados como "mantido" no roteiro. A estrutura e as interações dele foram substituídas pelo roteiro.
- **Canvas de design:** https://claude.ai/artifact/N174EYPEXNhU291p9gC4Xm
- **Plano do site:** https://claude.ai/artifact/3ag4qiGUGhNG52JS2CF5u5 (a seção "Atualização de 23/11/2026" vale sobre o resto).
- **Identidade visual:** `public/brand/` já traz as duas assinaturas horizontais, o símbolo em cor e em branco e o `tokens.css`. O restante (favicon, ícones 192/512, outras versões) está na pasta `Identidade da Hubdyn/Versão 03` do dono: peça os arquivos de `05-Produto` antes de configurar o favicon. Nunca editar nem redesenhar esses arquivos.

## Posicionamento (não mudar sem pedir)

- Categoria: **plataforma de gestão que vai além do ERP**. Ela trabalha junto com o ERP da empresa (lê faturamento, carteira, estoque e frete por arquivo, de forma guiada e conferida) e não o substitui. "ERP" aparece no texto de apoio, no `<title>` e nas páginas internas, por SEO.
- Público: **empresas de qualquer segmento**. O primeiro cliente é uma indústria, mas o site não cita bebidas nem se limita a um setor. O varejo está chegando: pode ser citado como evolução, nunca como pronto.
- IA: chama-se **Dyn IA**. Está dentro das telas, consulta os números reais, mostra de onde tirou e **propõe; quem confirma é a pessoa**. É um pacote à parte. Nunca dizer que o sistema "foi feito com IA" ou é "nativo em IA".
- Não usar "Enterprise Intelligence Platform" nem a sigla **EIP** (usada pela concorrente Sankhya).
- Não usar personagens, visuais ou nomes de terceiros (por exemplo, Jarvis).

## Fonte de verdade das funções

`referencia/HUBDYN_o_que_o_sistema_faz.md` descreve o que o sistema faz. Todo texto de função do site sai dele.

- Só vender como pronto o que está marcado **(no ar)**. O que está **(pronto, em liberação)** pode aparecer como "novo", sem data. A seção 8 (planejado) **não entra no site**.
- Pacotes reais: Comercial, Trade Field, Estoque e Logística, Pós-venda e Qualidade, Financeiro, Fiscal e Dyn IA.
- Não prometer: emissão de nota fiscal, integração em tempo real com o ERP, aplicativo que abre sem nenhum sinal, WhatsApp automático, ranking de promotores, certificação LGPD, criptografia ou backups (o documento não afirma), números de adoção ou de clientes.
- O documento usa vocabulário de bebidas (litro, pallet, barril, gôndola). No site, usar os termos gerais: produto, loja, cliente, equipe de campo.

## Stack

- Next.js (App Router) + TypeScript estrito. A pasta do projeto é `C:\dev\Site Hubdyn`; o nome do pacote no `package.json` é `hubdyn-site` (o npm não aceita espaço nem maiúsculas).
- Tailwind CSS com os tokens abaixo como variáveis CSS. Sem valores arbitrários espalhados.
- Fontes via `next/font/google`: Urbanist (variável, 400 a 800) e JetBrains Mono 400/500. As duas são SIL OFL.
- Animações: ver "Plano de movimento". CSS para entradas e hovers; GSAP (ScrollTrigger e SplitText) para a entrada dos títulos; Three.js puro, sem React Three Fiber, só para a nuvem de pontos, carregado sob demanda.
- Formulário de demonstração: rota de servidor que envia para [DESTINO: CRM, e-mail ou planilha — confirmar].
- Hospedagem: [CONFIRMAR: Vercel ou Railway]. Domínio: [CONFIRMAR].

## Marca

| Token | Valor | Uso |
|---|---|---|
| `--hd-ink` | #0B1020 | texto, bordas, fundos escuros |
| `--hd-purple` | #6741D9 | botão principal, bloco "Módulos", destaques |
| `--hd-blue` | #244AD9 | bloco "Demonstração", foco de teclado |
| `--hd-cyan` | #00D4C8 | bloco "Segurança", marcações sobre escuro |
| `--hd-white` | #FFFFFF | fundo principal |
| `--hd-bg-soft` | #F5F7FB | seções claras alternadas |
| `--hd-surface` | #141B2D | cartões sobre escuro |
| `--hd-muted-dark` | #B8C2D9 | texto secundário sobre escuro |
| `--hd-muted-light` | #4E5D75 | texto secundário sobre claro |
| `--hd-lilac` | #9A85FF | roxo legível sobre escuro |
| `--hd-success` | #106C40 / #69D8A1 | sucesso sobre claro / sobre escuro |
| `--hd-accent-light` | #00756E | "ciano" legível sobre claro |

### Tema claro e escuro

O site tem os dois temas, com botão no cabeçalho. O padrão segue o sistema do visitante (`prefers-color-scheme`) e a escolha fica salva. A troca anima cor de fundo, texto e bordas em 0,4 s.

Cada tema é coerente do começo ao fim: **não alternar seções claras e escuras dentro do mesmo tema**. As seções alternam só entre `--bg` e `--bg2`. As únicas seções de cor fixa nos dois temas são "Os sete pacotes" (roxo) e "Demonstração" (azul). A nuvem de pontos não tem moldura: é desenhada sobre o fundo de cada capítulo, com as cores legíveis naquele fundo (`components/cloud/chapters.ts`).

| Variável | Claro | Escuro | Uso |
|---|---|---|---|
| `--bg` | #FFFFFF | #0B1020 | fundo principal |
| `--bg2` | #F5F7FB | #141B2D | fundo alternado |
| `--ink` | #0B1020 | #F4F6FC | texto, bordas, sombras duras, fundo de botão escuro |
| `--mut` | #4E5D75 | #B8C2D9 | texto secundário |
| `--line2` | #E3E7EF | #293449 | linhas finas |
| `--acc` | #6741D9 | #9A85FF | roxo como texto |
| `--acc2` | #00756E | #00D4C8 | ciano como texto |
| `--ok` | #106C40 | #69D8A1 | sucesso |
| `--blu` | #244AD9 | #85A5FF | azul como texto |

Ordem dos fundos: topo `--bg`, três perguntas `--bg2`, "Um dia" `--bg`, pacotes roxo, confiança `--bg2`, demonstração azul. Logo: assinatura "claro" no tema claro e "escuro" no tema escuro.

Regras da marca que valem aqui:

- Logo sempre pelos SVGs oficiais (`02-Assinaturas`, `03-Simbolos`). Nunca digitar "HUBDYN" em Urbanist. No texto, escrever "Hubdyn".
- Assinatura horizontal com no mínimo 144 px de largura; área de proteção U = A/4.
- Contraste mínimo 4,5:1 para texto normal. Não usar roxo ou azul como texto normal sobre #0B1020, nem ciano como texto sobre branco.
- Gradiente só no símbolo. O resto do site usa cores chapadas.
- Estilo da Home B: cantos retos, bordas de 2 px em #0B1020, sombras duras deslocadas (ex.: `6px 6px 0 #0B1020`), tipografia muito grande com `letter-spacing` negativo, rótulos em JetBrains Mono maiúsculo.

## Estrutura da home (ordem e ids)

A home tem seis capítulos e um fio condutor: uma nuvem de pontos que acompanha a página e muda de forma a cada capítulo.

| # | id | Capítulo | Fundo | Forma da nuvem |
|---|---|---|---|---|
| 1 | `topo` | A empresa viva: título, uma frase, dois botões e o cérebro | `--bg` | Cérebro |
| 2 | `perguntas-do-dia` | Três perguntas que o ERP não responde (três telas operáveis) | `--bg2` | Grade |
| 3 | `dia` | Um dia na sua empresa, com "Ver como" | `--bg` | Relógio |
| 4 | `modulos` | Os sete pacotes e "Monte a sua empresa" (`#monte`) | #6741D9 (fixo) | Sete blocos |
| 5 | `confianca` | Segurança, implantação (`#implantacao`), o que a Hubdyn não faz e perguntas (`#perguntas`) | `--bg2` | Campo em repouso |
| 6 | `demo` | Demonstração | #244AD9 (fixo) | Símbolo oficial |

Componentes globais: barra de progresso da rolagem, cabeçalho fixo, indicador lateral, a camada da nuvem (`components/cloud/Cloud.tsx`) e a barra "Sua empresa" (aparece depois que o visitante usa o montador).

Fora da home, por decisão do roteiro: faixa de frases, "Agora ligue a Hubdyn", seção de telas em 3D, camada "Explorar" no computador, cursor próprio, botões magnéticos, cortes diagonais, grão, abertura em camada e som.

## Páginas internas

- `/pacotes/[slug]`: uma página por pacote (`comercial`, `trade-field`, `estoque-e-logistica`, `pos-venda-e-qualidade`, `financeiro`, `fiscal`, `dyn-ia`).
- `/seguranca`: segurança e controle.

O conteúdo fica em `components/pages/data.ts` e sai só do que está marcado **(no ar)** no documento do sistema, com os termos gerais. Todas usam a mesma moldura (`components/pages/InnerPage.tsx`), sem a nuvem, e terminam na chamada para a demonstração.

## Medição

`lib/track.ts` registra seis eventos pela convenção `dataLayer` (cliques em "Agendar demonstração", uso do montador, início do dia, decisão aprovada, formulário iniciado e enviado). Nenhum leva dado pessoal, e nada é registrado sem o "Aceitar" do banner de consentimento. A ferramenta de medição continua por confirmar.

## Interações (especificação)

Cada uma é um componente isolado, com a lógica num hook ou módulo separado da renderização.

1. **Nuvem de pontos.** Um canvas fixo sobre a página, sem receber cliques. Cada capítulo reserva um espaço (`data-cloud-slot`); a nuvem ocupa o espaço do capítulo atual e, quando o próximo chega a 85% da tela, viaja até o espaço dele mudando de forma. Segue o mouse com suavidade. Só lê a posição da rolagem. WebGL (three.js, importação dinâmica) com reserva em canvas 2D para aparelhos fracos ou sem WebGL. O símbolo do capítulo 6 é amostrado do SVG oficial, nunca redesenhado.
2. **Título do topo:** palavras sobem uma a uma; "relatório." ganha uma faixa ciano que desliza por trás.
3. **O cérebro é um sistema vivo:** cada região do cérebro é um setor. O setor escolhido acende na nuvem e vira para a frente. Arcos ligam os setores entre si e ao núcleo da Dyn IA, no centro, e sinais correm por eles (`components/cloud/synapses.ts`). Um cartão mostra o que acontece naquele setor agora, um acontecimento por vez (`components/hero/events.ts`): **Automático** (um sinal vai a um setor vizinho), **Alerta** (o sinal sobe ao núcleo e o setor pulsa) ou **Dyn IA sugere** (o sinal desce do núcleo). Alertas e sugestões têm "Aprovar"; nada é aprovado sozinho. Enquanto ninguém mexe, um passeio automático percorre os sete setores (com botão para pausar; nunca com movimento reduzido). No celular os setores viram uma fileira de botões abaixo do cérebro.
   A nuvem também responde nos outros capítulos: os ponteiros do relógio marcam a hora do dia simulado, e o bloco do pacote aberto acende. A página escreve em `components/cloud/state.ts` e a nuvem lê a cada quadro.
4. **Três perguntas:** "Meu pedido sai?" (lista de pedidos; tocar mostra se sai e por quê), "Por que veio a você" (cartão de aprovação com "Desfazer" por alguns segundos) e Dyn IA (quatro perguntas prontas; resposta com gráfico, "De onde tirei" e uma ação com "Confirmar").
5. **Um dia na sua empresa:** relógio de 08:00 a 18:00 (play ou arrastar), uma faixa por setor, contadores proporcionais ao tamanho, lista dos últimos acontecimentos. Pausa e espera "Aprovar" nas decisões. Começa sozinho na primeira vez que aparece. Abre na hora local do visitante quando ela cai no expediente; as decisões anteriores aparecem como "Já decidido". "Ver como" (Diretoria, Financeiro, Comercial, Operação) filtra as faixas e os acontecimentos e abre o pacote do papel no capítulo 4.
6. **Os sete pacotes:** lista de nomes grandes à esquerda; cartão fixo à direita troca no hover, foco ou clique e mostra os três tópicos com um valor de exemplo cada.
7. **Monte a sua empresa:** segmento, tamanho e setores ligados (mínimo dois). Muda o "Um dia" e aparece no formulário.
8. **Demonstração:** nome, empresa, e-mail e WhatsApp. O perfil montado e a contagem de decisões aprovadas nas simulações seguem no campo `perfil`.
9. **Indicador lateral:** uma marca por capítulo; a do capítulo atual cresce.
10. **Menu no celular:** abaixo de 820 px, os links do cabeçalho e o botão "Agendar" somem; o botão "Menu" abre a lista de capítulos em tela cheia, com "Agendar demonstração" e "Entrar" no fim.

Todos os eventos, contadores, pedidos, respostas da IA e valores de exemplo são **simulação com dados fictícios** e devem continuar marcados assim na tela.

## Plano de movimento

Poucos movimentos, grandes. O principal é a nuvem; o resto apoia.

- **Nuvem:** troca de forma comandada pela rolagem, com atraso por ponto. Na chegada, os pontos se juntam no cérebro em até 1,6 s (é a abertura do site).
- **Tipografia viva:** títulos de seção entram letra por letra (SplitText com máscara por linha, revertido ao terminar, texto real no HTML). Contadores e o relógio rolam dígito a dígito, com números tabulares.
- **Entradas ao rolar:** blocos sobem e aparecem (`Reveal`).

### Regras de movimento

- Nunca travar nem sequestrar a rolagem. Sem biblioteca de rolagem suave que mude a velocidade nativa.
- Só animar `transform`, `opacity` e `clip-path`. Durações e curvas em constantes compartilhadas.
- Com `prefers-reduced-motion`: a nuvem fica parada em cada forma e troca sem transição; sem entradas, sem autoplay do dia. O conteúdo aparece inteiro.
- Orçamento: 60 quadros por segundo num notebook comum; WebGL e GSAP entram por importação dinâmica, fora do carregamento inicial; menos pontos em telas estreitas.
- Não usar: fundo com gradiente animado, vidro fosco, brilho neon. É o visual do qual o site foge.

## Requisitos não negociáveis

- **Acessibilidade:** `<button>` e `<a href>` reais, `aria-pressed` nos seletores, rótulos em campos, foco visível, alvos de 44 px. O canvas da nuvem é `aria-hidden`: tudo o que ela mostra (setor, hora, pacote) também existe em texto e botões ao lado.
- **Movimento reduzido:** com `prefers-reduced-motion`, nada se move sozinho (sem rotação, sem autoplay do dia, sem faixa correndo). O conteúdo continua todo acessível.
- **Desempenho:** Core Web Vitals no verde. Canvas com `devicePixelRatio` limitado a 2 e pausado quando a aba fica oculta. Fontes com `display: swap`.
- **Celular:** tudo funciona em 360 px de largura. Grades viram uma coluna, a linha do tempo rola na horizontal dentro da própria caixa.
- **SEO:** todo o texto existe no HTML (não só no canvas). `<title>` com "plataforma de gestão" e "ERP". Dados estruturados `Organization`, `SoftwareApplication` e `FAQPage`. Sitemap e `robots.txt`.
- **LGPD:** banner de consentimento antes de qualquer medição; política de privacidade e termos linkados no formulário e no rodapé.

## Conteúdo pendente (deixar como placeholder visível, nunca inventar)

- Caso de cliente: a seção está **fora da home** até existir depoimento e números autorizados pelo cliente. Não criar a seção vazia.
- Prazo de implantação.
- Link da política de privacidade, destino do formulário, link do botão "Entrar".

## Como trabalhar

- Construa por capítulo, na ordem da tabela, e mostre cada um rodando antes de seguir.
- Os textos vêm do roteiro (`referencia/ROTEIRO_home_v2.md`); se achar que um texto precisa mudar, pergunte.
- Não adicione seções, números ou depoimentos que não estão no roteiro.
