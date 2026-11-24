# Hubdyn — o que o sistema faz (contexto completo para o site)

> Documento de contexto para quem vai escrever o site de apresentação do Hubdyn. Foi montado a partir do
> código e da documentação do produto em 24/11/2026. Não cita clientes, pessoas, preços internos nem detalhes
> técnicos. Tudo o que está em "Em construção / planejado" (seção 8) **ainda não existe** e não deve ser vendido
> como pronto.
>
> Marcas usadas no texto:
> - **(no ar)**: existe e roda no produto.
> - **(pronto, em liberação)**: o código está feito, mas ainda não chegou a todos os clientes. Pode aparecer no site
>   como "novo" ou "chegando", sem data.
> - **(opcional)**: existe, mas vem desligado e a empresa liga quando quiser.
> - **(planejado)**: só estudo ou plano; não existe.

---

## 1. O que é o Hubdyn

### Em uma frase
O Hubdyn é o sistema de gestão comercial e de campo da indústria e da distribuidora de bebidas: liga a venda, os
pedidos, a carteira, o estoque, a equipe de campo e o pós-venda num lugar só, com uma IA que conhece os números
da empresa e ajuda a decidir.

### Em um parágrafo
Quem vende bebida para redes, atacados e lojas vive entre o ERP, planilhas, grupos de mensagem e o celular do
promotor. O ERP registra a nota, mas não diz onde a venda está caindo, qual pedido não vai sair por falta de
estoque, qual loja está sem produto na gôndola ou qual lote gerou reclamação. O Hubdyn lê o que o ERP já tem
(faturamento, carteira de pedidos, estoque, frete) e transforma em telas que respondem perguntas de negócio:
quanto vendemos e por quê, quem precisa de ajuda para bater a meta, que pedido aprovar, o que produzir, o que
repor em cada loja, o que a visita fez, qual reclamação procede. Cada pessoa vê só a sua parte, os números batem
entre todas as telas, e a Dyn IA está dentro do sistema para explicar, resumir e propor o próximo passo, sempre
com a confirmação de quem usa.

### Para quem é
- **Indústrias de bebidas** (cervejarias, fabricantes de bebidas) que vendem para redes, atacados, distribuidores e
  pequeno varejo, com vendedores, gestões regionais e equipe de trade marketing.
- **Distribuidoras de bebidas** com carteira grande, vários centros de distribuição (CDs) e equipe de rua.
- **Agências de trade marketing** que executam nas lojas para várias marcas (perfil próprio, sem a parte de
  faturamento; ver 2.10).

### O que resolve (as dores)
- "O ERP tem o dado, mas ninguém consegue analisar": análise de vendas por qualquer recorte em segundos.
- "Cada área tem um número diferente": uma regra única por pergunta, usada em todas as telas e pela IA.
- "Não sei se o pedido sai": carteira cruzada com o estoque, pedido a pedido.
- "Aprovação de desconto por WhatsApp": alçada automática com níveis, prazos e trilha.
- "Não sei o que o promotor fez na loja": visita em seis passos no celular, com GPS, foto carimbada e conferência.
- "Planilha de estoque da rede": o relatório da rede entra como vem e vira cobertura em dias e pedido sugerido.
- "Devolução sem controle": portal do cliente, fila por área com prazo e análise de procedência.
- "Bonificação demais e ninguém vê": central de bonificações com o normal de cada grupo, gestão e vendedor.

### Os diferenciais
1. **Um sistema conectado que orienta decisões.** A venda, a carteira, o estoque, o campo e o pós-venda são
   ligados: a contagem do promotor vira pedido sugerido; a carteira é cruzada com o estoque; o plano de produção
   vira meta por gestão; a devolução aparece no lote, no cliente e na bonificação. Cada tela diz qual decisão ela
   apoia e leva à tela que resolve.
2. **Números que batem entre telas.** Cada pergunta de negócio tem uma resposta só (o que conta como venda, como se
   compara com o ano anterior, como se converte caixa em litro, o que é cliente em risco). A tela, o PDF, a TV e a
   IA usam a mesma regra. Nada de "o relatório diz uma coisa e o painel outra".
3. **A Dyn IA dentro de cada tela.** Não é um chat genérico: consulta os números reais da empresa, no recorte de
   quem pergunta, diz de onde tirou e propõe ações que a pessoa confirma.
4. **O celular do promotor.** Visita guiada em seis passos, que funciona com sinal fraco, com GPS, câmera própria e
   travas conferidas no servidor.
5. **Combinado contra feito.** O que foi acordado com a rede (espaço, ponto extra, geladeira) é conferido loja a
   loja pela visita, e a rede recebe a pauta por link, sem ver verba nem custo.
6. **Fila do que pede você.** Cada pessoa abre o sistema e vê o que só ela pode destravar hoje: aprovar, conferir,
   responder, agir.
7. **Governança de verdade.** Permissão por tela e por ação, recorte por gestão e vendedor em tudo (inclusive na IA
   e nas planilhas baixadas), trilha de auditoria, sessão que expira, dados de cada empresa separados.
8. **Português do dia a dia.** Telas, e-mails e IA falam a língua do negócio (SKU, caixa, litro, pallet, C/Imp,
   S/IPI, positivação), sem jargão técnico.

---

## 2. Os módulos (na ordem do menu)

O menu é organizado por domínio: **Comercial** (Início, Comercial, Trade Field), **Operações** (Estoque,
Pós-venda, Qualidade, Logística), **Gestão** (Financeiro, Fiscal), **Inteligência** (Dyn IA), **Produtividade**
(Agenda, Mensagens), **Solicitações** e **Administração**.

A empresa contrata por **pacotes** (ver 2.18): Comercial, Trade Field, Estoque (com Logística), Pós-venda e
Qualidade, Financeiro, Fiscal e Dyn IA (à parte). Agenda, Mensagens, Comentários, Auditoria e os cadastros de
produtos e lojas vêm em todos os planos.

Regras que valem em quase todas as telas de análise (no ar):
- Seletor global **C/Imp** (valor com impostos) ou **S/IPI** (sem IPI); todo número diz em qual base está.
- Abre nos **últimos 12 meses** até o último dia com dado; "hoje" é o último dia carregado, e um selo diz quando o
  dado foi atualizado.
- **Filtros iguais em todas as telas** (gestão, canal, categoria, subcategoria, estado, vendedor), "Copiar link" com
  o recorte, e a mesma barra de filtros.
- **Sem soma enganosa:** entre produtos diferentes a medida é litro ou pallet, nunca caixa; o que não tem fator
  aparece como "—", nunca como zero.
- **Exportar** em PDF, imagem e planilha (Excel/CSV), conforme a permissão.
- **"Perguntar à IA"** a partir da tela.

---

### 2.1 Início (Meu dia)  (no ar)

**O que a pessoa faz:** abre o sistema e vê o dia dela, em três andares.
1. **Seu placar:** a meta do mês no recorte da pessoa (empresa, gestão ou ela mesma), o caminho do mês contra a
   meta com a projeção, e a barra "já faturado | na carteira do mês | ainda vira pedido". Ao lado, o último dia de
   venda contra o necessário por dia útil.
2. **Agora:** uma fila única de pendências, ordenada pelo que só ela pode destravar, depois pelo vencido. A ação
   fica na própria linha: aprovar pedido (com "Desfazer" por alguns segundos), concluir tarefa, agendar, responder,
   abrir.
3. **Seu dia:** a agenda de hoje e as conversas que esperam resposta.

Também: "Desde a sua última entrada" (arquivos que chegaram, pedidos decididos, clientes que voltaram a comprar),
"Hoje até agora" contra o mesmo dia da semana normal, "Esperados esta semana", as análises da IA que a pessoa
fixou, e o botão "Perguntar sobre o meu dia".

**Quem usa:** todos. **Liga-se a:** Metas, Agenda, Mensagens, Pedidos e aprovações, Carteira, Clientes, Devoluções
e IA.

---

### 2.2 Comercial

#### Visão geral  (no ar)
- Seis indicadores no topo: faturamento C/Imp e S/IPI, ticket médio, média por dia, pallets e litros.
- Evolução mensal com o ano anterior ao lado; visão diária.
- Rankings em tabela com participação ("Part.") por estado, gestão, canal, grupo, cliente, vendedor e SKU; cada linha
  abre a análise dela.
- Preço médio, painel de saúde com **semáforos configuráveis pela empresa**, o bloco "Por que o ano está assim"
  (a ponte que explica o resultado), mapa de calor de ritmo, projeção.
- Exporta PDF e planilha.
- **Quem usa:** diretoria e gestores.

#### Modo TV  (no ar)
- Painel em tela cheia para a TV da sala comercial, sem mouse, atualizando sozinho por horas.
- Painéis em rodízio: indicadores, evolução mensal com variação contra o ano anterior, top 10 clientes, top
  vendedores, mix por canal, meta do mês e ritmo; e o painel "Pedidos em carteira" por gestão.
- Cada TV guarda a sua configuração (painéis, tema, tempo de cada um).

#### Análise de vendas  (no ar)
Um conjunto de telas com a mesma estrutura: frase-resumo no topo, filtros, tabela ou ranking com tendência mensal,
gaveta com o detalhe de cada linha (drill), **"Quebrar por"** para pular para a análise irmã mantendo período e
filtros, "Copiar link" e exportar.

- **Por dimensão:** Gestão (placar com meta do mês, cota do plano, carteira, bonificação contra o normal e clientes
  em risco), Estado (com mapa exportável, carteira aberta e atrasada), Cidade (onde está o dinheiro, onde cresce,
  potencial por habitante, praças perdidas, bairros), Grupo, Canal, Categoria, Subcategoria, SKU (com Curva ABC e
  alertas) e Mensal (mês contra o mesmo mês do ano anterior e contra o anterior).
- **Pareto:** análise 80/20 com classes A, B e C e quem mudou de classe, em reais, litros, caixas ou pallets.
- **Comparar períodos:** dois períodos livres, dias úteis de cada um, a linha venda · bonificação · devolução ·
  cancelada, **"Por que mudou"** (a ponte em degraus que levam aos clientes), "O que merece atenção", "Quem fez a
  diferença", "Onde cresceu", mês a mês total ou por dia útil.
- **Volume:** o que saiu da fábrica, em litros e pallets; litros por nota, notas por cliente, R$/L; barris pelos
  tamanhos.
- **Preço médio:** resumo mensal, maiores clientes, SKUs mais vendidos, **preço efetivo com a bonificação** e selo
  "abaixo da tabela" contra a tabela de preços ativa.
- **Barril (chope):** evolução, projeção do mês, clientes em risco e perdidos, sazonalidade, funil de frequência.
- **Vendedores:** ranking com pódio e corrida do ano, detalhe de cada vendedor e comparação lado a lado; quem vê só
  a sua gestão enxerga "minha gestão contra a empresa".
- **Transações:** a lista das notas com colunas escolhíveis, cenário fiscal, pedido e lote por item; é o destino de
  todo "ver as notas".

**Quem usa:** gestores comerciais, analistas, diretoria; vendedores no próprio recorte.

#### Central de bonificações  (no ar)
- Quanto se bonifica, para quem e se compensou: frase de resposta e cartões contra o mesmo período do ano anterior;
  o % é sobre a venda real.
- Por cenário fiscal ou por **motivo** (o motivo de cada nota é dado por uma lista fechada, por quem tem a
  permissão).
- Ranking por estado, gestão, canal, grupo, cliente, categoria, vendedor e SKU.
- **Bonificação sem compra** (o cliente bonificado que não comprou), **recorrência** (quantos meses recebendo) e
  **antes e depois** da primeira bonificação.
- **Preço de verdade** com a bonificação, comparado com a tabela de preços.
- **Aviso de bonificação acima do normal** por grupo, gestão e vendedor (cada um contra o próprio histórico), e o
  limite da Política da empresa.
- Frescor do produto bonificado contra o vendido; a troca de devolução pareada com a nota de bonificação.

#### Clientes  (no ar)
- **Base:** busca, situação, filtros, colunas escolhíveis; cada linha abre a ficha.
- **Novos:** quem estreou, quem fez a 2ª compra, quem ainda não voltou.
- **Reativar:** clientes sem compra há N dias, no mapa, com **rota do dia** a partir da localização, exportável
  para Google Maps e Waze, ordenados pelo valor em risco; rotas salvas.
- **Cadastro:** fila "O que falta arrumar" (classificação, gestão, posição, contato, dados da nota), o sistema
  propõe e a pessoa aceita; consulta de CNPJ na Receita e de CEP.
- **Ficha do cliente:** dossiê com números prontos (a mesma leitura que a IA usa) e a **vida do cliente** em linha
  do tempo (compras, devoluções, bonificações, notas canceladas, chamados).
- Situação de cada cliente por recência da última compra: novo, ativo, em risco (61 a 120 dias) e inativo.

#### Metas  (no ar)
- Abas **Mês**, **Plano do ano** e **Histórico**.
- Caminho do mês contra a meta, projeção pelos dias úteis restantes e **"Quem precisa de ajuda"** (projeção abaixo
  de 95%, com o motivo provável e o atalho).
- Metas por vendedor, grupo, canal, gestão, categoria e subcategoria; em reais, caixas ou litros.
- Criar, desdobrar e copiar metas; alerta diário de ritmo contra a meta.

#### Previsão e planejamento de produção  (no ar)
- **Faturamento:** projeção em reais por sazonalidade e tendência.
- **Planejamento de produção:** o ano anterior vezes o crescimento que o dono define, a partir do mês em andamento,
  com o estoque dos CDs; a conta fecha à vista (demanda − estoque + sobra = produção); a tendência medida ao lado
  do % do dono; **"Balancear a produção"** pela capacidade da fábrica, adiantando cada produto até o limite da
  validade; teto por SKU; 1ª ruptura de cada SKU; "Ver a parte de" uma gestão, canal, categoria ou estado;
  relatório em PDF.
- **Divisão por gestão:** divide a venda do plano de cada SKU entre as gestões, mês a mês, em caixas, com sugestão
  pelo histórico, e **publica como metas** depois de mostrar o que cria, muda e tira.

#### Acordos (contratos)  (no ar)
- Acordos comerciais vivos: prometido contra realizado, **retorno da verba**, sell-out com situação e pagamento,
  documento assinado anexado (e perguntas à IA sobre as cláusulas), vigência, equipamento, prazo de pagamento.

---

### 2.3 Pedidos

#### Pedidos  (no ar; a versão mais nova está pronta, em liberação)
- Abas **Meus**, **A aprovar** e **Todos**; "com quem está e há quanto tempo"; o pedido abre numa gaveta lateral com
  o caminho (digitado, enviado, aprovado).
- **Novo pedido:**
  - cliente pelo CNPJ/CPF; cliente novo preenchido pela Receita sem sair da tela;
  - **"Comprar de novo"** e **"O que ele costuma comprar"** pelo histórico;
  - **pedido sugerido** já aberto quando vem do Check-in, do Estoque de clientes ou do Reativar;
  - **preço puxado da tabela ativa** pela classificação do cliente e pelo estado (o servidor refaz a conta: a tela
    não força preço); preço com ST; litros e pallets pelo cadastro; selo de estoque por item;
  - frete, prazo, parcelas, venda ou bonificação; endereço de entrega com CEP;
  - investimento **sell-in ou sell-out**; preço especial (SPE) vigente para aquele cliente;
  - o botão diz o destino antes de enviar ("aprova sozinho" ou "vai ao Gestor comercial, produto X 9% abaixo da
    tabela");
  - **aviso ou trava de crédito** do cliente; simulador dentro do pedido; "Mandar ao cliente" pelo WhatsApp com o
    telefone do cadastro.
- **Detalhe:** PDF interno e PDF do cliente, histórico de revisões, conversa com anexos, duplicar, reabrir.

#### Aprovação por alçada  (no ar)
- O sistema decide sozinho para onde o pedido vai: **até o teto da Política de investimento do canal e da
  categoria, aprova sozinho**; acima, vai ao nível pelo tamanho do desvio (níveis configuráveis, por exemplo Gestor,
  Gerente e Diretoria, com limites de investimento).
- Fila de decisão com "Minha vez" e "Outros níveis", **"Por que veio a você"**, aprovar com "Desfazer",
  aprovação em lote, devolver para ajuste com motivo, encaminhar ao nível de cima.
- **Prazo por nível** desde o envio, com escalada automática; avisos no sino e por e-mail; tudo na trilha (quem,
  quando, por quê).

#### Proposta com link público e confirmação eletrônica  (no ar)
- Gera um link da proposta; o cliente abre **sem login**, vê os itens e **confirma com nome e CPF**; a confirmação
  gera comprovante. O vendedor vê se o link foi visto, confirmado ou revogado.

#### Preços e regras  (no ar)
Uma tela com abas **Tabela · Políticas · SPEs · Alçada · Crédito** que responde "por que este pedido foi ao gestor?".
- **Tabela de preços:** importa a planilha da empresa, confere cada aba e a caixa contra o cadastro; nova versão em
  três passos (arquivo, o que muda, ativar); visões por produto × estado, lista, **mapa de preço por estado** e
  versões; "Qual o preço?"; comparar versões.
- **Política de investimento:** o teto de desconto por canal e categoria que faz o pedido aprovar sozinho.
- **SPE (preço especial):** campanha com período, canais, % de investimento e desconto, alcance por cliente, rede,
  SKU e estado, e **verba** em reais ou caixas com o usado e o faturado; quem aprova não pode ser quem criou.
- **Crédito:** a empresa escolhe se o pedido acima do limite só avisa ou fica bloqueado.

#### Simulador de investimento  (no ar)
- O pedido "e se" sem criar pedido: um SKU, uma cesta, ou dois cenários lado a lado; mostra o preço contra a tabela,
  quem aprovaria e o "mercado pratica"; margem se a pessoa digitar o custo.

#### Termo de sell-out conferido pela IA  (pronto, em liberação)
- O vendedor anexa o termo assinado; o sistema compara com o pedido (quantidade, preço, período, valor, data de
  pagamento) e a **Dyn IA lê o termo escaneado, por clique**; cada ponto aparece como bate ou diverge; com
  divergência, **o pagamento do sell-out fica retido** até alguém conferir e liberar com motivo.

#### Resultados dos pedidos  (no ar)
- Pedidos aprovados no sistema por vendedor, gestão, estado, canal, categoria ou SKU, com o **investimento concedido
  de verdade** (desconto abaixo da tabela mais o investimento marcado) e a bonificação ao lado.

#### Carteira (pedidos vendidos que ainda não viraram nota)  (no ar)
Quatro abas:
- **Pedidos abertos:** venda, bonificação a preço de tabela, vencido, o que cai neste mês; carteira por previsão de
  entrega; "quem precisa agir"; **"Meu pedido sai?"** (o estoque dos CDs distribuído pela carteira na ordem da
  previsão, e cada vendedor vê o resultado dos pedidos dele); pedidos em risco.
- **Carteira × estoque:** calendário das próximas quatro semanas, SKUs na ordem da primeira ruptura, "Pedidos que não
  saem" e "Mover antes de produzir" (o que se resolve levando caixas de um CD a outro).
- **Movimento da carteira:** o que entrou, faturou e saiu sem nota; prometido contra entregue; linha do tempo de cada
  pedido.
- **Tempo para faturar:** do pedido ao faturamento em dias úteis (mediana, 90% dos casos), por gestão, vendedor,
  canal, CD, cliente ou SKU; os parados agora.

---

### 2.4 Trade Field (campo e execução em loja)

Organizado em quatro grupos, por quem usa: **Fazer a visita** (promotor), **Gestão do campo** (Hoje, Visitas,
Execução nas lojas, Planejar, Acordos de execução), **Análises** (Painel do campo, Retorno do campo, Preço
praticado, Validades a vencer, Estoque de clientes) e **Cadastro** (Lojas). Princípios: sem ranking nem nota
automática do promotor, pessoas em ordem alfabética, dado ausente aparece como "sem medida" e nunca como zero, e a
loja abre numa gaveta a partir de qualquer tela.

- **Fazer a visita** (no ar): ver seção 7, o celular do promotor.
- **Hoje** (no ar): o dia da supervisora: a equipe em linha do tempo (em loja e entre lojas), "23 de 41 lojas
  feitas · 7 visitas para conferir", quem ainda não subiu nada ("pode estar sem sinal", nunca "não fez"), o que
  fazer agora e o amanhã, lojas que pedem atenção e o custo do campo no mês.
- **Visitas** (no ar): a supervisora confere cada visita: "Conferi", "A foto não confere", "Voltar para conferir",
  com o motivo de olhar (visita curta, fora do raio, sem foto de depois, poucas etapas, foto tremida ou repetida).
- **Execução nas lojas** (no ar): retrato por loja, ordenado por problema; presença, ponto extra e preço; marcas-alvo
  da pesquisa de preço; oportunidades abertas pelo campo.
- **Planejar** (no ar): a semana de cada promotor: lojas a visitar com o motivo ("fora da cadência há 12 dias", "SKU
  em falta", "foto não confere"), **"Sugerir a semana"**, planejado contra feito e a rota do dia no mapa.
- **Acordos de execução** (no ar): o combinado com a rede, loja a loja e espaço a espaço (ponto extra, geladeira,
  encarte...); entregue, não entregue ou sem conferir; fila de fotos para confirmar; **pauta da rede** em PDF ou
  **link público sem login**, mostrando o combinado, o entregue, os motivos e as fotos com hora e distância, e
  **nunca** verba, custo ou o nome de quem visitou.
- **Painel do campo** (no ar): mede a loja, não a visita: em dia na cadência, os pilares da **loja perfeita** e o
  preço na faixa, por rede e região nas últimas 13 semanas; três listas com botão: "Fora da cadência → Pôr na
  rota", "Falta que seguiu → Avisar o vendedor", "Fora da loja perfeita → Abrir a loja".
- **Loja perfeita** (no ar): pilares e metas escolhidos pela própria empresa (ruptura, ponto extra, geladeira, cross,
  participação na gôndola, avarias), cada um como atende / não atende / sem medida / não se aplica.
- **Retorno do campo** (no ar): o que a visita fez (rupturas encaminhadas, pedidos que nasceram) e a loja contra a
  própria rede, antes e depois das visitas, e onde o campo custa mais por litro vendido. Não afirma causa.
- **Preço praticado** (no ar): o preço de prateleira anotado pelo promotor contra a tabela da classificação da loja e
  contra concorrentes.
- **Validades a vencer** (pronto, em liberação): a validade mais curta anotada de cada SKU em cada loja, com caixas e
  litros, faixas de 15/30/60 dias, **"Dá tempo de vender?"** pelo giro, quebras registradas na visita e
  **"Montar o pedido de promoção"** (texto e PDF para a indústria autorizar a ação).
- **Estoque de clientes** (no ar; versão nova em liberação): "quanto tem de qual produto em qual loja", sem planilha:
  o **relatório da rede entra como veio**, o sistema entende sozinho e para para conferência antes de gravar;
  **cobertura em dias** por produto e loja; o que fazer: **repor** (pedido sugerido), **cobrar a rede** (texto pronto)
  ou **escoar** o excesso; faturamos × a rede vendeu × estoque; árvore Grupo › Loja › Produto; mapa.
- **Lojas** (no ar): cadastro da loja com rede e classificação, lista e mapa (colorido por estoque, última visita ou
  cadastro), endereço com CEP, **posição validada, estimada ou para revisar**, foto de fachada, ficha com estoque,
  visitas, fotos e preço contra concorrente, fila de pendências do cadastro.
- **Custo do campo** (no ar, só para gestão): custo da visita, do dia, do mês e da loja pelo valor da hora e do km.

**Quem usa:** promotor, supervisora de campo, gestão de trade, comercial e indústria. **Liga-se a:** pedido
(reposição sugerida), estoque de clientes (a contagem), preços e bonificação (o preço anotado), venda (o retorno do
campo), agenda (tarefas da loja na chegada).

---

### 2.5 Estoque  (no ar)

- **Torre de estoque:** uma página que responde "onde está o estoque, em todos os locais, e onde está torto"; em
  pallets e litros; só CDs ou todos os locais; manchete e cartões; por SKU: dias de cobertura, **"zera em"**,
  comparação com o ano anterior, frescor, plano do mês; decisões **Produzir / Segurar / Quarentena**; consulta com
  PDF, planilha e resumo pela IA; **"Pergunte ao estoque"**.
- **Reposição sugerida** e **Vencimentos** (lotes que vencem em 30/60/90 dias, com o valor em risco por produto, lote
  e CD).
- **Locais de estoque:** o administrador define o tipo de cada local; só o CD conta no total (o resto aparece à
  parte).
- A posição entra pelo arquivo do ERP, com prévia e avisos antes de gravar, e cada envio vira uma foto da posição
  para o histórico.

---

### 2.6 Pós-venda (devoluções e avarias)  (no ar)

- **Portal de devolução do cliente** (público, sem login): o cliente abre o chamado pela **nota fiscal e o CNPJ**
  (sem o CNPJ certo não vê nada), escolhe itens, informa CEP e melhor data de coleta e envia **as provas, cada uma no
  seu espaço** (foto e vídeo, com guia de como fotografar); o sistema confere se a foto é mesmo foto; a **Política de
  Devolução** aparece no portal, com perguntas "antes de enviar"; o cliente **acompanha pelo link**, em linguagem de
  cliente.
- **Ajuda do portal** (opcional): uma assistente que responde só pelo texto dos manuais da empresa, cita a página e
  diz "fale com a equipe" quando não sabe; não promete aceite nem prazo.
- **Controle e telas por área:** triagem (Pós-venda), parecer (Qualidade), nota de devolução (Fiscal), recolher e
  entregar (Logística), validar a entrega com foto (Estoque), ressarcimento e encerramento (Comercial); cada área tem
  **a fila do que é dela, com prazo** pela Política e marca de fora do prazo; régua de etapas em cada chamado; ficha
  com resumo, anexos, histórico e conversa; o ressarcimento só depois da etapa física concluída.
- **IA como apoio (opcional):** sugerir o parecer, ler a nota de devolução e ler lote e validade da foto, sempre por
  clique; a pessoa decide e um painel mede **quanto a IA acerta**.
- **Análise dos chamados:** % devolvido do vendido, procedentes entre os avaliados, as causas (fábrica, transporte,
  comercial...), **tempo de cada área contra o prazo**, reincidência por cliente e por lote, procedência por vendedor.
- **Ficha de SAC** preenchida sozinha a partir do chamado e da nota, pronta para imprimir.
- **Manuais da empresa** (Política, manual operacional, guia de fotos) com versões.

---

### 2.7 Qualidade e lotes  (no ar)

- **Parecer da Qualidade** nos chamados e a mesa do gestor da Qualidade.
- **Lotes:** o lote é o produto mais o número; quatro números no topo (lotes circulando, com reclamação, caixas com
  lote, datas a conferir); reclamação por produto e por **mês de fabricação**; busca única por lote, nota, cliente ou
  produto.
- **Ficha do lote:** fabricação, validade, com quanto da vida útil saiu, onde foi parar e **quem recebeu (recall)**,
  com exportação e mensagem pronta; as reclamações que citam o lote; aviso à Qualidade quando um cliente novo
  reclama do mesmo lote.
- **Frescor na entrega:** com quanto da vida útil o produto chegou, por cliente, vendedor, canal ou grupo.

---

### 2.8 Logística  (no ar)

- **Frete:** quanto o frete de venda come da venda, por transportadora contra o normal dela, mês a mês, custo por
  litro, fila "O que olhar" e a ficha do conhecimento de transporte (CT-e). Entra pelo arquivo de frete do ERP.
- **Rota de entrega:** os pedidos faturados do dia viram a rota do dia seguinte; frota própria, transportadora ou
  retirada; **montar** pelos veículos e pela capacidade, ordem sugerida pela janela do cliente e pela proximidade,
  **km e tempo pelas ruas** no mapa; **baixa de cada entrega** e fila do não entregue; cadastro de veículos (próprios
  ou de terceiros, com a regra de pagamento) e de **vários CDs de saída**.
- **Transportadoras:** cadastro montado sozinho a partir dos CT-e e pedidos.
- **Devoluções da Logística:** recolher e entregar no CD, etapa por etapa.

---

### 2.9 Financeiro  (no ar)
- **Visão financeira (DRE gerencial)** até a receita líquida, bonificação de memória, dependência dos maiores
  clientes, mês a mês.
- **Previsão de recebimentos:** a projeção do que entra a partir dos pedidos aprovados, pelo prazo e parcelas (a tela
  avisa que é projeção, não saldo).

### 2.10 Fiscal  (no ar)
- **Carga tributária:** o imposto que some no preço, por dentro (ICMS, PIS, COFINS) e por fora (IPI, ST, FCP); carga
  por estado, por produto e por tratamento de ICMS; radar de inconsistências; o que é recuperável vem de um dicionário
  editável pela empresa.
- **Cadastros de clientes e produtos** com dados para nota (inscrição estadual, município, e-mail da nota; NCM,
  CEST, origem, código de barras).
- **Devoluções do Fiscal:** validar a nota de devolução.

### 2.11 Dyn IA
Ver a seção 4.

### 2.12 Agenda e Minhas tarefas  (no ar)
- Compromissos, visitas e tarefas ligados a cliente, pedido, loja ou chamado; vistas de dia e período; marcar para
  uma ou várias pessoas; remarcar; concluir com "Desfazer"; **dossiê do cliente ou da loja ao abrir o compromisso**;
  a tarefa se fecha sozinha quando o pedido ou o chamado anda.
- **Minhas tarefas:** lista do dia e quadro em colunas, passos de uma tarefa, "próxima ação", planejar o dia; junta as
  tarefas da pessoa com o que o sistema já pede a ela.

### 2.13 Mensagens  (no ar)
- Conversas diretas e em grupo, e conversas dentro das fichas (pedido, cliente, chamado); fotos, arquivos e **áudio**
  direto da conversa; menções; funciona no celular.
- **Comentários** com menção nas telas e fichas.
- **Avisos (o sino "Para você"):** abas Agir, Conversas e Avisos; **o número conta só o que pede ação**; concluir ali
  mesmo; atualiza ao vivo.

### 2.14 Busca (Ctrl K)  (no ar)
- Acha telas (tolera erro de digitação), ações, recentes e favoritos, e também **lojas, clientes, SKUs e lotes**; a
  linha "Perguntar à IA" responde curto e leva à tela certa.

### 2.15 Solicitações  (no ar)
- O canal da empresa com o time do Hubdyn: pedir correção, mudança ou novidade com print colado, ver solicitações
  parecidas, "Eu também preciso", acompanhar a situação (a decidir, em andamento, entregue) e responder "Resolveu?".

### 2.16 Administração  (no ar)
Quatro portas:
- **Pessoas:** Pessoas e acesso (pessoas, cargos e pedidos de acesso) e Auditoria.
- **A empresa:** As regras do sistema, Dados da empresa (nome, CNPJ, endereço, logo que saem nas telas, PDFs e
  e-mails), Locais de estoque, Regras de alçada, Imagens de SKU, Logos de grupos, Manuais e Classificações (canais,
  categorias e subcategorias da própria empresa).
- **O sistema:** "O sistema está em dia?" (quando cada dado foi atualizado, as tarefas automáticas e os serviços),
  Atualizar dados (faturamento e carteira, estoque, frete) e Configurações (semáforos da empresa e preferências
  pessoais que acompanham a pessoa em qualquer aparelho).
- Detalhes na seção 5.

### 2.17 Atualizar dados  (no ar)
- Uma porta única para subir os arquivos do ERP: **faturamento e carteira**, **estoque**, **frete** e o **relatório de
  estoque das redes**, com prévia, avisos e conferência antes de gravar, e o registro de quem enviou e quantas linhas.
  Depois de cada carga, o sistema recalcula sozinho os lotes, a carteira e os avisos.

### 2.18 Módulos contratados por pacote  (no ar)
- A empresa contrata pacotes: **Comercial**, **Trade Field**, **Estoque** (com Logística), **Pós-venda e Qualidade**,
  **Financeiro**, **Fiscal** e **Dyn IA** (à parte; sem ele não há IA em nenhuma tela). A base (Agenda, Mensagens,
  Comentários, Auditoria, cadastros de produtos e lojas) vem sempre.
- Fora do contrato, a tela some do menu, da busca, do Início, dos avisos e da IA; as permissões já dadas ficam
  guardadas para quando o pacote voltar.

### 2.19 Perfil agência de trade marketing  (pronto, em liberação)
- Um perfil de empresa para **agências que executam nas lojas para várias marcas**. Some tudo o que é faturamento
  (análises de venda, metas, previsão, carteira, bonificações, fiscal); fica o campo inteiro e entram duas telas:
- **Marcas atendidas:** as marcas clientes, os produtos de cada uma e onde cada uma é atendida (por rede, com exceção
  por loja); o custo das visitas dividido entre as marcas; **contrato e cobrança** por marca (visitas por loja, valor
  por visita ou fechado no mês), a regra de qual visita conta, **fechamento do mês** e PDF/planilha da cobrança sem
  custo nem margem, pronta para mandar à marca.
- **Portal da marca:** a marca entra com um acesso que **vê só a marca dela**: resumo do mês, visitas conferidas com
  **fotos inteiras** da gôndola, ponto extra, encarte e geladeira, prova do lugar (hora e distância), preços da marca e
  dos concorrentes, ruptura, cumprimento do acordo e relatório em PDF. Nunca vê custo, margem, nome do promotor,
  selfie, localização exata ou dados de outra marca; visita reprovada na conferência não chega à marca.

---

## 3. Perfis de uso: o dia de cada um

| Perfil | Onde começa | O dia no sistema |
|---|---|---|
| **Dono / diretoria** | Início e Visão geral | Vê o placar do mês contra a meta e a projeção; abre "Por que o ano está assim"; aprova os pedidos que só ele decide; olha a Central de bonificações e o plano de produção; pergunta à Dyn IA "por que caiu o Sul?"; recebe toda segunda o relatório agendado pela IA; deixa a TV da sala comercial rodando. |
| **Gestor / gerente comercial** | Início (fila Agora) | Aprova pedidos da vez dele com "Por que veio a você"; vê em Metas "Quem precisa de ajuda"; usa a Análise de vendas e o Comparar períodos para achar a causa; olha a carteira "que não sai"; ajusta SPEs e a Política de investimento; acompanha a bonificação acima do normal da gestão. |
| **Vendedor** | Início e Novo pedido | Monta o pedido com o preço da tabela, "Comprar de novo" e "O que ele costuma comprar"; sabe antes de enviar se aprova sozinho; gera o link da proposta para o cliente confirmar; vê "Meu pedido sai?"; reativa clientes com a rota do dia; recebe o pedido sugerido que nasceu da visita do promotor; vê só os próprios números. |
| **Supervisora de campo** | Trade Field › Hoje | Acompanha a equipe em tempo real; confere as visitas (Conferi / A foto não confere); planeja a semana de cada promotor com "Sugerir a semana"; olha o Painel do campo e põe na rota as lojas fora da cadência; avisa o vendedor da falta que seguiu; confere as fotos dos acordos de execução. |
| **Promotor (celular)** | Fazer a visita | Abre a rota do dia, chega na loja ("Cheguei" com GPS), fotografa a gôndola antes, responde exposição e o combinado com a rede, conta o estoque por produto com preço e validade, registra quebra, faz a pesquisa de preço da semana, monta a reposição e encerra; tudo funciona com sinal fraco. |
| **Trade / indústria** | Trade Field › Análises | Mede a execução por rede (loja perfeita), o combinado contra o feito, o preço praticado contra a tabela e a concorrência, as validades a vencer para autorizar promoção, o estoque e a cobertura nas lojas; manda a pauta à rede por link. |
| **Estoque e logística** | Estoque e Logística | Sobe a posição do ERP; olha a cobertura e o "zera em"; decide produzir, segurar ou quarentena; cruza carteira × estoque; monta a rota de entrega do dia seguinte e dá baixa nas entregas; acompanha o frete por transportadora; valida e recolhe devoluções. |
| **Pós-venda e qualidade** | Fila da área | Faz a triagem dos chamados que chegam pelo portal; dá parecer com critérios da Política; acompanha prazos por área; abre a ficha do lote e a lista de quem recebeu (recall); analisa procedência, causas e reincidência; mantém os manuais que alimentam a ajuda do portal. |
| **Financeiro** | Financeiro | Lê a DRE gerencial e a previsão de recebimentos; acompanha bonificações, acordos e sell-out a pagar; confere o termo de sell-out; olha o frete sobre a venda. |
| **Fiscal** | Fiscal | Analisa a carga tributária por estado e produto e o radar de inconsistências; valida a nota de devolução dos chamados; cuida dos dados fiscais de clientes e produtos. |
| **Administrador da empresa** | Administração | Convida pessoas, aplica cargos (vendo antes o que a pessoa ganha e perde), define o recorte de gestão e vendedor, aprova pedidos de acesso, faz a revisão de 90 dias, consulta a auditoria, ajusta as regras do sistema, a alçada, as classificações e os semáforos, e confere se "o sistema está em dia". |
| **Agência de trade** | Trade Field | Executa nas lojas para várias marcas, divide o custo entre elas, fecha a cobrança do mês e dá a cada marca o seu portal. |
| **Cliente final (varejo)** | Portal / link | Abre a devolução pela nota e o CNPJ e acompanha pelo link; confirma a proposta de pedido pelo link com nome e CPF. A rede recebe a pauta de execução por link. |

---

## 4. A Dyn IA

### O que ela é
A IA do Hubdyn não "opina de cabeça": ela consulta os números do próprio sistema, **no recorte de quem pergunta**
(cada pessoa só recebe o que já pode ver), usa as mesmas regras das telas e diz de onde tirou cada número. Funciona
como um analista que conhece a empresa.

### Onde aparece
- **Tela própria da Dyn IA (o chat):** pergunta em português do dia a dia sobre venda, clientes, carteira, preço,
  bonificação, devoluções, lotes, estoque, previsão, frete, metas, agenda. A resposta vem com texto, **gráficos e
  tabelas**, com conversas guardadas, busca e fixar.
- **Dentro de cada tela:** "Perguntar à IA" e pedidos prontos ("explique esta variação") que já partem do dado da
  tela; "Pergunte ao estoque"; resumo do estoque; "Perguntar sobre o meu dia" no Início.
- **Na busca (Ctrl K):** "Perguntar à IA" com resposta curta e o atalho para a tela.
- **No pós-venda e nos pedidos (opcional):** sugerir parecer, ler nota de devolução, ler lote e validade da foto, ler o
  termo de sell-out; sempre por clique, e a pessoa decide.
- **No campo (opcional):** leitura da foto da gôndola como faixa (cheia, média, vazia), conferida pela supervisão.

### O que ela faz
- **Cerca de 30 consultas** aos dados da empresa (faturamento e comparativos, cliente e dossiê, loja, carteira,
  pedido sugerido, preço, bonificações, devoluções, lotes, estoque, ruptura, produção, previsão, acordos, impostos,
  frete, rota, agenda, metas, "o pedido sai?").
- **Agentes por área:** o sistema escolhe sozinho quem responde e mostra ("Respondendo como: Comercial"). Hoje há
  áreas completas de Comercial e de Pós-venda e Qualidade.
- **Ações com confirmação:** marcar reunião, passar tarefa, propor desdobramento de metas, propor classificação de
  cliente, lembretes, montar rascunho de pedido de reposição. **A IA propõe um cartão; quem confirma é a pessoa.** Nada
  muda sem o clique, e tudo passa pelos mesmos fluxos (alçada, trilha) do uso manual.
- **Relatório por blocos:** "Levar ao relatório" em cada resposta; o montador junta textos, tabelas e gráficos de
  várias conversas, com capa, prévia em A4, PDF e Excel, e aceita mudanças pedidas em português ("troque as barras
  por linha", "tire o canal X").
- **Agentes agendados (rotinas):** "relatório de vendas toda segunda às 8h": a IA roda no horário, no recorte da
  pessoa, e envia por **e-mail e/ou Telegram**, com "Enviar agora" e histórico. Hoje o destino é a própria pessoa.
- **Briefing do dia** e manhã preparada.
- **Anexar arquivos (opcional):** PDF, planilha ou imagem (clipe, colar print, arrastar); a resposta cita o arquivo e
  a página.
- **Contas de verdade (opcional):** tendência, época do ano, o que explica uma variação, feitas por cálculo e não
  "de cabeça".
- **Pesquisa na internet (opcional):** contexto de mercado só nos sites que a empresa liberou; a busca nunca leva
  dado da empresa.
- **Voz:** ditar a pergunta pelo microfone (reconhecimento do próprio navegador).
- **Exportar** a conversa em Excel, PDF e imagem.

### Controle e cota
- **Modelos:** a administração escolhe o modelo padrão e quais a equipe vê (do mais rápido ao mais inteligente).
- **Cota por pessoa e teto da empresa**, com aviso antes de acabar; recursos que custam mais (arquivos, contas,
  internet) vêm desligados e são ligados por pessoa ou cargo.
- **Política de dados:** pelas condições do fornecedor de IA, o conteúdo enviado **não é usado para treinar
  modelos**; leitura de documento e foto só por clique; vídeo e áudio de clientes não vão para a IA; o portal público
  nunca chama IA; dado pessoal fica de fora.
- Painel do dono com uso, falhas e "a IA está no ar?".

---

## 5. Segurança e governança (linguagem de site)

- **Cada empresa com seus dados separados.** Cada cliente do Hubdyn tem o seu endereço, o seu login e a sua base de
  dados; nada de uma empresa aparece para outra (nem o nome, nem o logo, nem em e-mails e PDFs).
- **Login corporativo seguro** e **sessão que expira** depois de 4 horas sem uso, com aviso na tela.
- **Permissão por tela e por ação.** Ver uma tela é uma coisa; exportar planilha, exportar PDF, baixar com CPF e
  telefone, mudar a tabela de preços, mudar a Política de investimento, justificar bonificação, montar rota: cada um
  é uma permissão. Tela nova nasce desligada até alguém liberar.
- **Cargos sem limite.** A empresa cria quantos cargos quiser; antes de aplicar um cargo o sistema mostra **o que a
  pessoa ganha e perde**; tela nova avisa os cargos que ainda não a revisaram.
- **Recorte por gestão e por vendedor em tudo.** O vendedor vê só os clientes e pedidos dele; o gestor, a gestão
  dele. Vale em todas as telas, na IA, nas mensagens e nas planilhas baixadas, e é conferido no servidor, não só na
  tela.
- **Supervisor** administra só as pessoas comuns da própria gestão e só dá o que ele mesmo tem.
- **Pedidos de acesso** e **revisão de acessos a cada 90 dias**, com avisos a quem administra.
- **Trilha de auditoria:** quem mudou o quê, quem abriu a ficha de um cliente, quem baixou qual arquivo (tela,
  formato, quantas linhas), entradas e saídas, tentativas sem permissão, e "fora do normal" pelo padrão de cada
  pessoa; a história de um cliente ou pedido; prazos de guarda definidos e limpeza automática.
- **LGPD na prática:** CPF, telefone e e-mail saem mascarados no arquivo para quem não tem a permissão; o cliente pessoa
  física fica fora da IA; a planilha exportada é protegida contra fórmulas maliciosas. (Não afirmar certificação.)
- **Aprovações rastreáveis:** cada pedido guarda quem enviou, quem decidiu, quando e por quê; a proposta confirmada
  pelo cliente gera comprovante.
- **Links públicos seguros:** o portal de devolução só mostra a nota a quem tem o CNPJ certo; a pauta da rede e o
  portal da marca têm trava no servidor que se recusa a responder se houver um campo proibido (verba, custo, dado do
  promotor).
- **As regras do sistema num lugar só:** a tela lista tudo o que vale para a empresa, o valor de hoje, quem pode mudar
  e quem mudou por último.

---

## 6. Integrações e formatos

| Com o quê | Como funciona hoje |
|---|---|
| **ERP Omie** | Os dados entram **por arquivo exportado do ERP**: faturamento e carteira de pedidos, posição de estoque, frete (CT-e com notas relacionadas). Envio guiado, com prévia e conferência. **Não é conexão automática em tempo real** (não prometer isso). |
| **Relatórios das redes** | O relatório de estoque e de venda que a rede manda entra **como veio**: o sistema acha sozinho as colunas de loja, produto e quantidade, mostra o que não entendeu e para para conferência antes de gravar. |
| **Mapas** | Google Maps (com a chave da própria empresa) ou mapa aberto como alternativa automática; rota de entrega com km e tempo pelas ruas; rota de visitas e de reativação exportável para Google Maps e Waze. |
| **Receita Federal (CNPJ) e CEP** | Consulta pelo próprio sistema, um cadastro por vez, para preencher cliente, loja e CD. |
| **E-mail** | Avisos de pedidos e aprovações, devoluções (ao cliente e às áreas), relatórios agendados da IA, com o logo da empresa. |
| **Telegram** | Relatórios agendados da IA e avisos; cada pessoa liga o seu. |
| **WhatsApp** | "Mandar ao cliente" abre o WhatsApp com o telefone do cadastro e a mensagem do pedido (sem envio automático). |
| **PDF** | Padrão único com o logo da empresa: proposta e pedido, plano de produção, relatório da IA, folha da loja, pauta da rede, cobrança da agência, ficha de SAC, Visão geral, análises. |
| **Excel / CSV / imagem** | Exportação nas telas, conforme a permissão e com registro na auditoria; imagem de gráficos e mapas. |
| **Link público** | Proposta para o cliente confirmar, portal de devolução e acompanhamento, pauta da rede. |
| **Celular** | Navegador do celular, instalável na tela inicial como aplicativo (ver seção 7). |

---

## 7. Celular e campo

### A visita em seis passos (Fazer a visita)  (no ar)
1. **Chegada:** a loja, a última visita, as pendências que a visita anterior deixou ("Resolveu / Ainda não"), as
   tarefas da loja e "Para a loja ficar perfeita hoje"; botão **"Cheguei"** grava hora e GPS; selo **"No local"** até
   150 m da loja; com GPS ruim dentro do mercado, diz "posição aproximada" sem tratar como suspeita.
2. **Gôndola:** foto de antes, com **câmera própria que carimba hora e posição** (foto da galeria fica marcada como
   tal); participação da marca na gôndola uma vez por mês.
3. **Exposição:** encarte, ponto extra, cross e geladeira (frentes contadas com + e −); nas lojas com acordo, "O que foi
   combinado nesta loja", com a foto de referência ao lado e o motivo quando faltou.
4. **Estoque:** um cartão por produto já com a lista da última visita: caixas contadas, ruptura, preço de prateleira
   ("todos iguais ao último"), validade, quebra e avaria, rodízio, "Abasteci a gôndola"; **"Montar reposição"** abre o
   pedido sugerido com a contagem.
5. **Pesquisa da semana:** preço das marcas concorrentes escolhidas pela gestão, quando vence naquela loja.
6. **Resumo:** o que foi feito e o que falta, foto de depois, extras (frente de caixa, oportunidade), "Avisei" (o que
   ficou para a loja resolver, lido pela próxima visita), observação e encerrar.

**Travas:** encerrar exige encarte e ponto extra respondidos, foto da gôndola, ao menos um produto contado e a pesquisa
da semana quando vence; o servidor confere de novo ao gravar. A visita registra **oito etapas** ("N de 8 etapas
registradas"), sem nota nem cor.

### Sinal fraco  (no ar)
- O rascunho fica no aparelho e se oferece para retomar.
- **Caixa de saída:** "Encerrar visita" fecha no aparelho e a visita sobe sozinha quando o sinal volta, sem duplicar,
  com a hora real de saída (aceita até 7 dias depois).
- **Dia baixado:** com sinal, o aparelho guarda o dia (até 20 lojas, produtos, acordos, pesquisa) por 24 horas.
- Fotos sobem uma por vez e tentam de novo sozinhas ("3 fotos esperando sinal").
- Limite honesto: abrir o aplicativo do zero sem nenhum sinal ainda não funciona (planejado).

### Conferência sem desconfiança
- O aparelho avisa foto tremida, escura ou repetida (sem IA).
- Visita curta, fora do raio ou com foto da galeria vira **motivo para a supervisão olhar**, nunca reprovação
  automática; a selfie nunca vai para a IA; não há ranking de promotores.

### Meu dia do promotor  (no ar)
- Fila do dia (rota planejada, lojas fora da cadência, pesquisa vencida, oportunidade aberta, loja cuja visita foi
  marcada "não confere"), "Seus pedidos" que nasceram das visitas, o amanhã com a ordem da rota, registro de "não deu
  para visitar".

### O resto do sistema no celular
- Todas as telas se adaptam ao celular (menu em gaveta, filtros em folha, tabelas legíveis); Mensagens com câmera,
  galeria e áudio; Agenda e tarefas; o sino em tela cheia; a supervisora usa o Hoje e o Planejar em fichas por dia.

---

## 8. Em construção / planejado (NÃO vender como pronto)

**Pronto, em liberação** (o código existe; pode ser apresentado como "novo/chegando", sem data):
- A nova entrada de pedidos completa (fila de decisão, sell-in/sell-out com provisão, endereço de entrega, SPE com
  verba, conferência do termo de sell-out pela IA).
- Perfil agência, Marcas atendidas, contrato e cobrança, e Portal da marca.
- Validades a vencer com quebra e o pedido de promoção; a versão nova do Estoque de clientes (giro pela rede certa e a
  parte de cada loja).
- O pedido aprovado aparecendo na Carteira (feito, mas ainda desligado).

**Planejado ou em estudo (não existe):**
- **Conexão automática com o ERP** (hoje é por arquivo) e aproveitamento de mais colunas do arquivo.
- **Trilha ERP:** fornecedores, financeiro com contas a receber e a pagar (títulos e baixa), matriz tributária e, no
  fim, **emissão de NF-e pelo próprio sistema**. Hoje a nota segue no ERP.
- Produção, Expedição, Contábil e RH aparecem no mapa do produto como "em breve".
- **Dyn IA:** respostas que guardam o dado vivo (fixar no Início, compartilhar sem furar permissão), escolher o agente
  manualmente, mais agentes por área (Estoque e Logística, Trade, Margem e preço, Financeiro), enviar relatórios a
  outras pessoas e equipes, envio por WhatsApp, escolha automática do modelo por tarefa, e o uso do Hubdyn dentro de
  outros assistentes de IA (congelado).
- **IA na foto do campo além do piloto** (preço pela etiqueta como confirmação, ruptura como sinal). Recusados de
  propósito: reconhecimento de rosto, nota automática do promotor, IA preenchendo a contagem.
- **Aplicativo de campo que abre sem nenhum sinal** e cartão de produto mais curto na visita.
- **Gôndola planejada** (participação por prateleira), **controle de materiais de PDV** (luminosos, geladeiras em
  comodato, inventário), **análise individual do promotor** (ficha e "mês da pessoa").
- **Frete:** tabela combinada com a transportadora, simulador de troca de transportadora, custo de servir na ficha do
  cliente.
- **Agência:** contrato por rede ou por loja, nota de serviço, envio automático da cobrança à marca, foto dentro do PDF
  do portal, alerta de ruptura para a marca.
- **Metas:** proposta automática da meta do mês seguinte e o motivo do atraso.
- **Plano de produção que acompanha a venda sozinho.**
- Central única de quem recebe cada aviso por e-mail; aprovar pedido pelo Telegram.
- Alarme de validade dos lotes na fábrica (depende do saldo de estoque por lote, que o sistema não tem).

---

## 9. Glossário curto

| Termo | O que é |
|---|---|
| **Sell-in** | A venda da indústria/distribuidora para o cliente (a rede, a loja): o que sai na nota. |
| **Sell-out** | A venda da loja para o consumidor. No pedido, "investimento sell-out" é a verba paga conforme a venda da loja, conferida por um termo. |
| **Positivação** | Cliente ou loja que comprou no período (que foi "positivado"). |
| **SKU** | Cada produto vendável (ex.: lata 350 ml, caixa com 12). |
| **C/Imp** | Valor com os impostos da nota. |
| **S/IPI** | Valor sem o IPI. |
| **SPE** | Solicitação de preço especial: campanha com desconto, período, alcance e verba. |
| **Alçada** | Os níveis de aprovação do pedido pelo tamanho do desconto/investimento. |
| **Política de investimento** | O teto de desconto por canal e categoria até onde o pedido aprova sozinho. |
| **Bonificação** | Produto entregue sem cobrança (amostra, campanha, troca, acordo). |
| **Carteira** | Pedidos já vendidos que ainda não viraram nota. |
| **Ruptura** | Produto em falta (na loja ou no estoque). |
| **Cobertura (dias)** | Quantos dias o estoque dura no ritmo de venda atual. |
| **Giro** | O ritmo de venda de um produto. |
| **Curva ABC / Pareto** | Classificação de clientes ou produtos pelo peso na venda (A até 80%, B até 95%, C o resto). |
| **Canal / categoria / subcategoria** | A classificação do cliente (ex.: varejo › supermercado › rede regional), definida pela própria empresa. |
| **Gestão** | A equipe ou regional comercial dona do cliente. |
| **Rede / grupo** | O conjunto de lojas de um mesmo dono. |
| **CD** | Centro de distribuição (o estoque que conta para vender). |
| **Lote** | O produto mais o número do lote de fabricação; base do recall. |
| **Frescor na entrega** | Com quanto da vida útil o produto chegou ao cliente. |
| **NF-D** | Nota fiscal de devolução. |
| **CT-e** | Conhecimento de transporte (o documento do frete). |
| **ST** | Substituição tributária do ICMS. |
| **Trade marketing / Trade Field** | A execução da marca no ponto de venda (gôndola, ponto extra, preço, estoque). |
| **Ponto extra / cross / encarte** | Exposição fora da gôndola / produto junto de outra categoria / produto no folheto da loja. |
| **Loja perfeita** | Os pilares de execução que a empresa define para cada loja. |
| **Cadência** | De quanto em quanto tempo a loja deve ser visitada. |
| **Pauta da rede** | O relatório para a rede com o combinado contra o feito. |
| **Recorte** | A parte dos dados que cada pessoa vê (a gestão dela, os clientes dela). |

---

## 10. Sugestões de mensagens para o site

### Frases de benefício (gerais)
1. "Venda, carteira, estoque, campo e pós-venda num sistema só, que fala a língua da bebida."
2. "Um número para cada pergunta: a tela, o relatório, a TV e a IA dizem a mesma coisa."
3. "Abra o sistema e veja o que só você pode destravar hoje."
4. "Saiba antes do cliente ligar: o pedido sai ou não sai?"
5. "Pedido que aprova sozinho até o teto, e que chega a quem decide com o motivo pronto."
6. "Do relatório da rede ao pedido sugerido, sem planilha no meio."
7. "A visita do promotor em seis passos, com GPS, foto carimbada e sinal fraco não é desculpa."
8. "O combinado com a rede, conferido loja a loja, e entregue à rede por link."
9. "Uma IA que conhece os seus números, mostra de onde tirou e só age com o seu clique."
10. "Bonificação sob controle: quem recebeu, se comprou e se compensou."
11. "Devolução com porta para o cliente, prazo para cada área e lote rastreado."
12. "O plano de produção que já vira meta para cada gestão."
13. "Cada pessoa vê só a sua parte, em todas as telas, na IA e nas planilhas."
14. "Seu dado, sua empresa: base separada, acesso por cargo e trilha de tudo."
15. "Para quem vende bebida para redes e lojas, e para as agências que executam nelas."

### Provas por público (funções concretas)

**Dono / diretoria**
- Placar do mês com projeção e "Por que o ano está assim", a ponte que explica o resultado.
- Modo TV para a sala comercial, com meta e ritmo em tempo real.
- Plano de produção com "Balancear a produção" pela capacidade da fábrica e divisão por gestão publicada como meta.
- Relatório da Dyn IA chegando por e-mail ou Telegram toda segunda.
- Auditoria de quem viu e baixou o quê.

**Gestão comercial**
- Aprovação por alçada com níveis, prazo e "Por que veio a você".
- "Quem precisa de ajuda" em Metas, com o motivo provável.
- Comparar períodos com "Por que mudou" e "Quem fez a diferença".
- Central de bonificações com o normal de cada grupo, gestão e vendedor.
- SPE com alcance e verba, e a Política de investimento que define o que aprova sozinho.

**Vendedor**
- Preço puxado da tabela pela classificação do cliente, e o botão que diz se aprova sozinho.
- "Comprar de novo" e "O que ele costuma comprar".
- Link da proposta que o cliente confirma com nome e CPF.
- "Meu pedido sai?" pela ordem da carteira e o estoque dos CDs.
- Reativar clientes com rota do dia para o Google Maps e o Waze.

**Trade marketing / supervisão de campo**
- Visita em seis passos com travas conferidas no servidor e caixa de saída para sinal fraco.
- Hoje: a equipe em linha do tempo, sem ranking nem cor.
- Planejar a semana com "Sugerir a semana" e a rota do dia no mapa.
- Acordos de execução com pauta da rede em PDF ou link, sem verba nem custo.
- Painel do campo pela loja perfeita definida pela empresa.

**Indústria (relação com as redes)**
- Estoque de clientes a partir do relatório da rede, com cobertura em dias.
- Repor, cobrar a rede ou escoar: a ação já sugerida.
- Validades a vencer com "Dá tempo de vender?" e o pedido de promoção pronto.
- Preço praticado na prateleira contra a tabela e a concorrência.

**Operações (estoque, logística, pós-venda, qualidade)**
- Torre de estoque com "zera em" e decisões Produzir / Segurar / Quarentena.
- Rota de entrega do dia seguinte com km e tempo pelas ruas e baixa de cada entrega.
- Portal de devolução pela nota e CNPJ, com provas em foto e vídeo e acompanhamento por link.
- Fila de cada área com o prazo da Política, e análise de procedência e causas.
- Ficha do lote com quem recebeu (recall) e frescor na entrega.

**Agências de trade**
- Marcas atendidas com contrato e cobrança por visita, e fechamento do mês.
- Custo das visitas dividido entre as marcas.
- Portal da marca com fotos inteiras, preços e ruptura, sem custo nem dados do promotor.

**TI / segurança**
- Permissão por tela e por ação, cargos ilimitados e recorte por gestão e vendedor conferido no servidor.
- Dados de cada empresa separados; sessão que expira em 4 horas sem uso.
- Exportação registrada e dado pessoal mascarado sem a permissão.
- IA que não treina com os seus dados e só lê documento por clique.

### Cuidados ao escrever o site
- Dizer que os dados do ERP entram **por arquivo, de forma guiada e conferida** (não "integração em tempo real").
- Dizer que a IA **propõe e a pessoa confirma**.
- Recursos de IA em foto, arquivo, cálculo e internet são **opcionais** e vêm desligados.
- Não prometer: emissão de nota fiscal, aplicativo que abre sem nenhum sinal, WhatsApp automático, ranking de
  promotores, certificação LGPD, números de adoção ou de clientes.
