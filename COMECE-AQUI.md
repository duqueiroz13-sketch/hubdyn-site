# Site da Hubdyn — como começar no Claude Code

## O que tem nesta pasta

- `CLAUDE.md`: o briefing completo. O Code lê sozinho ao abrir a pasta.
- `referencia/HomeOusada.dc.html`: o protótipo aprovado da home.
- `referencia/HUBDYN_o_que_o_sistema_faz.md`: o que o sistema faz. Todo texto de função sai daqui.
- `public/brand/`: logos oficiais (assinatura clara e escura, símbolo em cor e em branco) e as cores.

## Passo a passo

1. O kit já está extraído em `C:\dev\Site Hubdyn` (fora do dashboard_faturamento).
2. Copie para `public/brand/` os arquivos da pasta `05-Produto` da identidade (favicon e ícones).
3. Abra o Claude Code nessa pasta.
4. Cole o primeiro pedido abaixo.

## Primeiro pedido para o Code

```
Leia o CLAUDE.md e os dois arquivos de referencia/. Este repositório é o site da Hubdyn.

1. Inicie o git e crie o projeto Next.js (App Router, TypeScript, Tailwind) nesta pasta, sem apagar o que já existe. O nome da pasta tem espaço e maiúsculas, que o npm não aceita: use "hubdyn-site" como nome do pacote (por exemplo, gere o projeto numa subpasta temporária e mova os arquivos para cá).
2. Configure os temas claro e escuro com as variáveis do CLAUDE.md e as fontes Urbanist e JetBrains Mono.
3. Construa só o cabeçalho e a primeira tela (título à esquerda, cérebro à direita, painel com os três estados), seguindo o protótipo.
4. Rode o site e me mostre funcionando nos dois temas e em largura de celular antes de continuar.

Não invente textos, números nem seções. O que estiver entre colchetes no protótipo continua como placeholder.
```

## Ordem das etapas seguintes

Peça uma por vez e confira cada uma rodando:

1. Cabeçalho e primeira tela (pedido acima).
2. Faixa de frases e "Um dia na sua empresa".
3. "Por que Hubdyn" e os sete pacotes.
4. Segurança, implantação e perguntas frequentes.
5. Demonstração (formulário) e rodapé.
6. Camada "Explorar", menu do celular e indicador lateral.
7. Plano de movimento, itens 1 a 3 (rolagem, transições diagonais, cursor).
8. SEO, dados estruturados, LGPD e desempenho.
9. Plano de movimento, itens 4 a 7 (tipografia viva, telas em 3D, cérebro em WebGL, acabamento).
10. Publicação.

## O que o Code vai perguntar e só você sabe

- Prazo de implantação (hoje está como [PRAZO]).
- Para onde vai o formulário de demonstração (CRM, e-mail ou planilha).
- Domínio e hospedagem (Vercel ou Railway).
- Link da política de privacidade e do botão "Entrar".
- Capturas de tela do sistema com dados fictícios, para a seção de telas.
- Depoimento e números de cliente, com autorização, se a seção de caso for voltar.

## Avisos

- O protótipo foi testado na lógica, mas não foi conferido visualmente em todos os tamanhos de tela. Pequenos desalinhamentos devem ser corrigidos na construção, seção por seção.
- O arquivo `.dc.html` roda só no editor de design. Ele é especificação, não código para copiar.
