# Site da Hubdyn

Site institucional da Hubdyn. Next.js 16 (App Router), TypeScript, Tailwind 4,
GSAP (rolagem) e Three.js (cérebro em WebGL, carregado sob demanda).
O briefing completo está em `CLAUDE.md`; o protótipo aprovado, em `referencia/`.

## Rodar no computador

```powershell
npm install
npm run dev
```

Abra http://localhost:3000. Para conferir o build de produção:

```powershell
npm run build
npm start
```

## Variáveis de ambiente

Veja `.env.example`. As três dependem de decisão do dono:

| Variável | Para quê | Sem ela |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | domínio público (canonical, sitemap, dados estruturados) | aponta para `http://localhost:3000` |
| `DEMO_WEBHOOK_URL` | destino do formulário de demonstração | em produção o formulário mostra erro, nunca "Recebido" |
| `NEXT_PUBLIC_MEASUREMENT_SCRIPT` | medição de visitas (opcional) | não mede nada e o banner de consentimento não aparece |

## Publicar

Funciona em Vercel ou Railway (a escolha está pendente).

- **Vercel:** importe o repositório, cadastre as variáveis acima e publique. Não precisa de configuração extra.
- **Railway:** crie um serviço a partir do repositório, cadastre as variáveis, use `npm run build` como build e `npm start` como início. A porta vem da variável `PORT`, que o Next já respeita.

Depois de publicar, aponte o domínio e confira `/robots.txt` e `/sitemap.xml`.

## Pendências do conteúdo (placeholders visíveis no site)

- `[PRAZO]` na seção de implantação.
- `[LINK DA POLÍTICA DE PRIVACIDADE]` no formulário e no banner; links de Privacidade, Termos e "Entrar" em `lib/site-links.ts`.
- Seção de telas: título, rótulo e as capturas (3 a 5, com dados fictícios). Coloque as imagens em `public/telas/` e preencha `src` em `components/screens/ScreensSection.tsx`.
- Favicon e ícones da pasta `05-Produto` da identidade (ainda não estão em `public/brand/`).
