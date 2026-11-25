# Roteiro da home, versão 2 ("um fio só")

Para aprovação. Nada aqui foi construído. Cada texto está marcado como **mantido** (já está no site, veio do protótipo) ou **novo** (escrito agora, a partir de `HUBDYN_o_que_o_sistema_faz.md`). Todos os dados que aparecem nas telas são fictícios e ficam marcados como simulação.

Como aprovar: responda por capítulo ("1 ok", "2 troque tal frase") e resolva as seis decisões do fim.

## O fio

Uma nuvem de pontos acompanha a página do começo ao fim e muda de forma a cada capítulo. Em cada capítulo o visitante opera um pedaço do produto. O que ele escolhe (papel, tamanho, pacotes) segue com ele até o formulário.

| # | id | Capítulo | Fundo | Forma da nuvem |
|---|---|---|---|---|
| 1 | `topo` | A empresa viva | `--bg` | Cérebro |
| 2 | `perguntas-do-dia` | Três perguntas | `--bg2` | Grade |
| 3 | `dia` | Um dia na sua empresa | `--bg` | Anel do relógio |
| 4 | `modulos` | Os sete pacotes | roxo fixo | Sete blocos |
| 5 | `confianca` | Confiança | `--bg2` | Em repouso |
| 6 | `demo` | Demonstração | azul fixo | Símbolo |

Saem como seção: a faixa de frases, "Agora ligue a Hubdyn", a seção de telas em 3D, e segurança, implantação e perguntas como três seções separadas (viram o capítulo 5).

## Capítulo 1: A empresa viva

**Objetivo:** dizer o que é em cinco segundos e convidar a rolar.

- Linha de categoria (mantido): PLATAFORMA DE GESTÃO · ALÉM DO ERP · PARA TODO TIPO DE EMPRESA
- Título (mantido): **Sua operação não espera o relatório.**
- Frase de apoio (mantido, recortado do parágrafo atual): O seu ERP registra. A Hubdyn mostra o que fazer.
- Segunda linha (novo): Venda, pedidos, estoque, equipe de campo e pós-venda no mesmo lugar, com os dados que o seu ERP já tem.
- Botão principal (mantido): Agendar demonstração →
- Botão secundário (novo): Ver funcionando ↓ (leva ao capítulo 2)

**O que muda:** saem do topo os botões "Ver como", o "Monte a sua empresa", a linha de instrução e a legenda. O cérebro perde a moldura e ocupa o lado direito inteiro; os rótulos dos setores aparecem só ao passar o mouse ou com o foco do teclado. No celular, o cérebro vem logo depois do título, menor.

## Capítulo 2: Três perguntas

**Objetivo:** mostrar o produto. Três telas pequenas, refeitas em HTML, que o visitante opera.

- Rótulo (novo): (01) O QUE O ERP NÃO RESPONDE
- Título (novo): **Três perguntas que o seu ERP não responde.**
- Apoio (novo): Os dados já estão lá. Falta alguém cruzar. Toque em cada uma.

**Tela A, "Meu pedido sai?"**
- Texto (novo): O estoque distribuído pela carteira, pedido a pedido. Você sabe antes de o cliente ligar.
- Interação: lista de cinco pedidos fictícios; ao tocar em um, aparece "Sai na data" ou "Não sai: falta produto", com o motivo.

**Tela B, "Por que veio a você"**
- Texto (novo): O pedido dentro do teto aprova sozinho. O que passa do teto chega a quem decide, com o motivo pronto.
- Interação: um cartão de aprovação com o motivo ("desconto 9% abaixo da tabela"); o botão "Aprovar" mostra "Desfazer" por alguns segundos.

**Tela C, Dyn IA**
- Texto (novo): Pergunte em português. A Dyn IA consulta os seus números, mostra de onde tirou e propõe o próximo passo. Quem confirma é você.
- Interação: quatro perguntas prontas (por exemplo, "Por que a venda caiu no Sul?"); a resposta chega com um gráfico, a linha "De onde tirei" e um cartão de ação com "Confirmar".
- Selo (novo): PACOTE À PARTE

Rodapé do capítulo (novo): SIMULAÇÃO COM DADOS FICTÍCIOS

## Capítulo 3: Um dia na sua empresa

**Objetivo:** mostrar a rotina inteira e a regra "a IA propõe, você decide". É o que nenhum concorrente tem.

- Rótulo (mantido): (02) UM DIA NA SUA EMPRESA
- Título (mantido): **O dia inteiro em um minuto.**
- Apoio (mantido): Aperte o play ou arraste o relógio. A rotina anda sozinha, com a ajuda da IA. Quando algo precisa de você, ela para e espera.
- "Ver como" (mantido: Diretoria, Financeiro, Comercial, Operação) passa a morar aqui e filtra as faixas e os acontecimentos do dia pelo papel escolhido.
- Linha de abertura com a hora real (novo): São 14:32. Veja o que já aconteceu hoje. (O relógio abre na hora local do visitante; antes das 8h ou depois das 18h, abre às 08:00.)

**O que muda:** os eventos e contadores que hoje ficam no painel do cérebro passam para cá. O cérebro deixa de ter painel próprio.

## Capítulo 4: Os sete pacotes

**Objetivo:** dizer o que se contrata e deixar o visitante montar o seu.

- Rótulo (mantido): (03) A PLATAFORMA
- Título (mantido): **Sete pacotes. Um só fluxo.**
- Apoio (mantido): Contrate só os pacotes que fazem sentido para você. Agenda, mensagens e auditoria vêm em todos.
- Nomes, promessas e tópicos dos sete pacotes: mantidos.
- Cada cartão ganha uma tela pequena no lugar da lista de tópicos (os tópicos viram legendas da tela).

**Monte a sua empresa** passa a morar aqui:
- Chamada (novo): Monte a sua. Ligue os pacotes, escolha o segmento e o tamanho.
- Segmento, tamanho e mínimo de dois setores: mantidos.
- Barra fixa depois de montar (novo): SUA EMPRESA: Distribuição · 20 a 100 pessoas · 5 pacotes. [Editar]
- Efeito: os blocos da nuvem acendem ou apagam; o "Um dia" e o formulário passam a refletir o perfil.

## Capítulo 5: Confiança

**Objetivo:** responder às objeções num lugar só. Grade de caixas de tamanhos diferentes.

- Rótulo (novo): (04) CONTROLE
- Título (mantido, só a segunda frase do título atual): **A decisão é sempre sua.**

**Caixas de segurança** (mantidas, os quatro textos atuais): A IA acelera, você aprova · Acesso por cargo · Histórico de tudo · Dados protegidos.

**Caixa de implantação** (mantida): Em operação em [PRAZO], sem parar a empresa. Diagnóstico, Configuração, Operação acompanhada, com os textos atuais.

**Caixa "O que a Hubdyn não faz"** (novo):
- Não substitui o seu ERP. A nota fiscal continua sendo emitida nele.
- Não lê o ERP em tempo real. Os dados entram por arquivo, de forma guiada e conferida.
- Não age sozinha. A Dyn IA propõe; nada muda sem o clique de alguém.

**Perguntas** (as quatro atuais mantidas, mais quatro novas):
- Como os dados do meu ERP entram? Por arquivo exportado do ERP: faturamento, carteira de pedidos, estoque e frete. O envio é guiado, com prévia e conferência antes de gravar.
- Preciso contratar tudo? Não. Você contrata só os pacotes que fazem sentido. Agenda, mensagens e auditoria vêm em todos.
- A IA vê os dados de todo mundo? Não. Ela responde no recorte de quem pergunta: cada pessoa só recebe o que já pode ver nas telas.
- Quanto tempo leva para começar? [PRAZO]

## Capítulo 6: Demonstração

- Título (mantido): **Veja rodando com a sua realidade.**
- Apoio (mantido): Em 30 minutos mostramos o sistema funcionando em um cenário parecido com o seu, do pedido à entrega.
- Campos: Nome, Empresa, WhatsApp (mantidos) e E-mail (novo).
- Resumo da visita (novo), acima do formulário quando houver: SUA EMPRESA: … · VOCÊ APROVOU 3 DECISÕES NA SIMULAÇÃO. Segue no campo `perfil`.
- Depois do envio (novo): Recebido. Escolha um horário. [depende de uma ferramenta de agenda]
- Aviso de privacidade: mantido, com o placeholder do link.

## Navegação e movimento

- Cabeçalho: Como funciona (cap. 2), Um dia, Pacotes, Controle, botão Agendar. Mantém tema e "Entrar".
- Fica o indicador lateral. Sai a camada "Explorar" no computador; no celular o "Menu" continua como lista.
- Ficam: a nuvem mudando de forma, os números que rolam, a entrada dos títulos, a barra de progresso.
- Saem: cursor próprio, botões magnéticos, cortes diagonais, grão, som, variação de peso do título. A abertura vira o primeiro movimento da nuvem (os pontos se juntam no cérebro).
- Com movimento reduzido: a nuvem fica parada em cada forma, sem transição.

## Decisões que preciso de você

1. **Nomes de função na tela.** Posso usar "Meu pedido sai?" e "Por que veio a você" como aparecem no sistema?
2. **Com quais ERPs.** O documento de funções só afirma a entrada de dados por arquivo do **Omie**. O site diz "o seu ERP", para qualquer empresa. Mantenho genérico, cito o Omie, ou há outros?
3. **"Trade Field".** Mantém o nome ou troca por algo como "Equipe de campo"?
4. **Preço.** Entra uma pergunta sobre preço? Com que resposta?
5. **Agenda depois do formulário.** Existe uma ferramenta de agenda (Calendly, Google, outra) ou fica sem essa etapa?
6. **Briefing.** Aprovado o roteiro, atualizo o `CLAUDE.md` (estrutura da home, interações e plano de movimento) para ele valer como a nova fonte de verdade?
