# Site da Hubdyn — briefing para construção

Este repositório é o site institucional da Hubdyn. Ele é separado do sistema (dashboard_faturamento): não importa código, não acessa o banco e não usa variáveis de ambiente do sistema.

## Referências

- **Protótipo aprovado:** `referencia/HomeOusada.dc.html` (Home B, "ousada"). É a fonte de verdade para layout, textos, cores e interações. Ele roda num editor de design (o arquivo depende de `support.js`, que não existe aqui): leia como especificação, não copie a estrutura `<x-dc>`, `<sc-if>` e `<sc-for>`.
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
- Animações: ver "Plano de movimento". CSS para entradas e hovers; GSAP + ScrollTrigger para o que é comandado pela rolagem; Three.js (React Three Fiber) só para o cérebro, carregado sob demanda.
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

Cada tema é coerente do começo ao fim: **não alternar seções claras e escuras dentro do mesmo tema**. As seções alternam só entre `--bg` e `--bg2`. As únicas seções de cor fixa nos dois temas são "Os sete pacotes" (roxo) e "Demonstração" (azul). O palco do cérebro é sempre escuro (#0B1020), como uma tela dentro da página, com borda e sombra dura.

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

Ordem dos fundos: topo `--bg`, faixa `--bg`, "Um dia" `--bg2`, "Por que Hubdyn" `--bg`, pacotes roxo, segurança `--bg2`, implantação `--bg`, perguntas `--bg2`, demonstração azul. Logo: assinatura "claro" no tema claro e "escuro" no tema escuro.

Regras da marca que valem aqui:

- Logo sempre pelos SVGs oficiais (`02-Assinaturas`, `03-Simbolos`). Nunca digitar "HUBDYN" em Urbanist. No texto, escrever "Hubdyn".
- Assinatura horizontal com no mínimo 144 px de largura; área de proteção U = A/4.
- Contraste mínimo 4,5:1 para texto normal. Não usar roxo ou azul como texto normal sobre #0B1020, nem ciano como texto sobre branco.
- Gradiente só no símbolo. O resto do site usa cores chapadas.
- Estilo da Home B: cantos retos, bordas de 2 px em #0B1020, sombras duras deslocadas (ex.: `6px 6px 0 #0B1020`), tipografia muito grande com `letter-spacing` negativo, rótulos em JetBrains Mono maiúsculo.

## Estrutura da home (ordem e ids)

| id | Seção | Fundo |
|---|---|---|
| `topo` | Título à esquerda e o cérebro (central viva) à direita, na primeira tela | `--bg` |
| — | Faixa de frases | `--bg` |
| `dia` | Um dia na sua empresa | `--bg2` |
| `diferenca` | Por que Hubdyn | `--bg` |
| `modulos` | Os sete pacotes | #6741D9 (fixo nos dois temas) |
| `seguranca` | Segurança e controle | `--bg2` |
| `implantacao` | Implantação | `--bg` |
| — | Perguntas frequentes | `--bg2` |
| `demo` | Demonstração | #244AD9 (fixo nos dois temas) |

Os fundos seguem a seção "Tema claro e escuro" e o protótipo; só pacotes e demonstração têm cor fixa.

Componentes globais: barra de progresso da rolagem (topo, roxa), cabeçalho fixo, indicador lateral de seções, botão "Explorar".

## Interações (especificação)

Implemente cada uma como componente isolado, com a lógica num hook separado da renderização.

0. **Primeira tela:** duas colunas. À esquerda, a linha de categoria, o título e um painel que muda de estado. À direita, o cérebro numa moldura escura. O painel tem três estados: **apresentação** ("Ver como", parágrafo, botões "Agendar demonstração" e "Monte a sua empresa"), **montador** (aberto pelo botão, com "Fechar") e **dentro de um setor ou do núcleo** (eventos e contadores, com "Visão geral" para voltar). No celular as colunas empilham: título, painel, cérebro.
1. **Título do topo:** palavras sobem uma a uma; "relatório." ganha uma faixa ciano que desliza por trás.
2. **"Ver como"** (Diretoria, Financeiro, Comercial, Operação): troca o parágrafo do topo, o módulo aberto em "Módulos" e o setor em destaque no cérebro. Clicar de novo desmarca.
3. **Cérebro (central viva):** canvas 2D com cerca de mil pontos em forma de cérebro, cores roxo → azul → ciano, sinais correndo entre neurônios, núcleo pulsando, 7 setores (Pedidos, Vendas, Logística, Estoque, Pós-venda, Campo, Clientes) e 6 pessoas em órbita (quem usa o app tem um ícone de celular). Segue o mouse com suavidade. Clique no cérebro aproxima até o núcleo; clique num setor aproxima até ele. Dentro, um painel mostra eventos (automáticos e decisões com "Aprovar") e contadores. Pausa o desenho quando sai da tela.
4. **Monte a sua empresa:** segmento (Indústria, Distribuição, Comércio, Serviços, Outro), tamanho (até 20, 20 a 100, mais de 100) e setores ligados (mínimo dois). Setores desligados somem do cérebro com transição. O perfil montado aparece no formulário de demonstração e é enviado num campo `perfil`.
5. **Um dia na sua empresa:** relógio de 08:00 a 18:00 (play ou arrastar). Linha do tempo com uma faixa por setor ligado, contadores proporcionais ao tamanho, lista dos últimos acontecimentos. Ao chegar numa decisão, **pausa e espera** "Aprovar"; aprovar retoma. Começa sozinho na primeira vez que aparece na tela.
6. **Ligue a Hubdyn:** interruptor que risca o "antes" e revela o "depois", linha a linha. Liga sozinho na primeira vez que aparece.
7. **Módulos:** lista de nomes grandes à esquerda; cartão fixo à direita troca o conteúdo no hover, foco ou clique. Nada pula na página.
8. **Explorar:** abre uma camada em tela cheia com as 8 seções dispostas em círculo em volta do símbolo, ligadas por linhas que se desenham. Clicar leva à seção e fecha. No celular vira lista.
9. **Indicador lateral:** uma marca por seção; a da seção atual cresce.
10. **Menu no celular:** abaixo de 820 px, os links do cabeçalho e o botão "Agendar" somem; o botão "Explorar" vira "Menu" e abre a mesma camada em lista, com "Agendar demonstração" e "Entrar" no fim.

Todos os eventos, contadores e nomes da central viva e do "Um dia" são **simulação com dados fictícios** e devem continuar marcados assim na tela.

## Plano de movimento

O site não é estático: a rolagem e o cursor comandam a página. São sete frentes. As três primeiras já estão no protótipo e devem ser reproduzidas; as quatro últimas são novas e devem ser construídas aqui, uma por vez, cada uma mostrada rodando antes da seguinte.

### Já no protótipo (reproduzir)

1. **Rolagem que conta a história.**
   - Topo: entre 260 e 960 px de rolagem, o bloco do topo (título e cérebro) desce 90 px, encolhe 7% e perde 60% da opacidade.
   - "Por que Hubdyn": cada linha risca o "antes" e revela o "depois" quando passa de 68% da altura da tela. O interruptor acompanha (liga quando as quatro passaram) e, se a pessoa clicar nele, assume o controle.
   - Implementar com GSAP ScrollTrigger (`scrub`) dentro de `useGSAP`, só `transform` e `opacity`.
2. **Transição diagonal entre blocos de cor.** As seções `modulos`, `seguranca`, `implantacao` e `demo` sobem 120 px por cima da anterior e entram com o topo cortado na diagonal (`clip-path`), que fica reto conforme a seção sobe. A direção alterna a cada bloco.
3. **Cursor com presença.** Um quadrado vazado de 22 px segue o mouse com atraso suave, em `mix-blend-mode: difference`. Sobre links, botões, o cérebro e o relógio, ele gira 45° e cresce 2,3 vezes. Botões principais são magnéticos: deslocam até 6 px na direção do cursor. Só com `pointer: fine`.

### A construir no Code

4. **Tipografia viva.** Urbanist variável (`wght` 400 a 800). Títulos de seção entram letra por letra (SplitText com máscara por linha, revertido ao terminar, texto real no HTML). Contadores e o relógio rolam dígito a dígito, com números tabulares. O peso do título do topo varia de 800 para 600 com a rolagem.
5. **Telas do produto em 3D.** Seção nova entre "Um dia" e "Por que Hubdyn": três a cinco capturas reais do sistema, com dados fictícios, em perspectiva (CSS `perspective` e `rotateX/Y`). Inclinam com o mouse e ficam de frente ao chegar no centro da tela. Depende de capturas: pedir ao dono; até lá, placeholder marcado.
6. **Cérebro em WebGL.** Trocar o canvas 2D por Three.js: nuvem de pontos em `Points` com shader simples, 20 a 40 mil pontos, profundidade de campo leve, arrastar para girar com inércia, mesma lógica de setores, pessoas, zoom e eventos. Manter o canvas 2D do protótipo como fallback quando não houver WebGL ou em aparelhos fracos.
7. **Acabamento.** Grão sutil sobre os blocos de cor (SVG `feTurbulence` estático, opacidade baixa). Abertura de até 1 segundo com o símbolo oficial se desenhando, só na primeira visita da sessão. Som nos cliques é opcional, desligado por padrão e com botão visível.

### Regras de movimento

- Nunca travar nem sequestrar a rolagem. Sem biblioteca de rolagem suave que mude a velocidade nativa.
- Só animar `transform`, `opacity` e `clip-path`. Durações e curvas em constantes compartilhadas.
- Com `prefers-reduced-motion`: sem efeitos de rolagem, sem cursor próprio, sem abertura. O conteúdo aparece inteiro e parado.
- No toque (celular): sem cursor e sem magnetismo; as transições diagonais e as entradas continuam.
- Orçamento: 60 quadros por segundo num notebook comum; o cérebro pausa fora da tela; WebGL e GSAP entram por importação dinâmica, fora do carregamento inicial.
- Não usar: fundo com gradiente animado, vidro fosco, brilho neon. É o visual do qual o site foge.

## Requisitos não negociáveis

- **Acessibilidade:** `<button>` e `<a href>` reais, `aria-pressed` nos seletores, `role="switch"` no interruptor, rótulos em campos, foco visível, alvos de 44 px. O cérebro tem `aria-label` e tudo o que ele faz também é alcançável pelos botões ao lado.
- **Movimento reduzido:** com `prefers-reduced-motion`, nada se move sozinho (sem rotação, sem autoplay do dia, sem faixa correndo). O conteúdo continua todo acessível.
- **Desempenho:** Core Web Vitals no verde. Canvas com `devicePixelRatio` limitado a 2 e pausado fora da tela. Fontes com `display: swap`.
- **Celular:** tudo funciona em 360 px de largura. Grades viram uma coluna, a linha do tempo rola na horizontal dentro da própria caixa.
- **SEO:** todo o texto existe no HTML (não só no canvas). `<title>` com "plataforma de gestão" e "ERP". Dados estruturados `Organization`, `SoftwareApplication` e `FAQPage`. Sitemap e `robots.txt`.
- **LGPD:** banner de consentimento antes de qualquer medição; política de privacidade e termos linkados no formulário e no rodapé.

## Conteúdo pendente (deixar como placeholder visível, nunca inventar)

- Caso de cliente: a seção está **fora da home** até existir depoimento e números autorizados pelo cliente. Não criar a seção vazia.
- Prazo de implantação.
- Link da política de privacidade, destino do formulário, link do botão "Entrar".

## Como trabalhar

- Construa por seção, na ordem da tabela, e mostre cada uma rodando antes de seguir.
- Copie textos do protótipo literalmente; se achar que um texto precisa mudar, pergunte.
- Não adicione seções, números ou depoimentos que não estão no protótipo.
