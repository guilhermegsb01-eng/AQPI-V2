# AQPI — A Quem Pode Interessar

Plataforma de troca de livros baseada em fichas. **Troque. Leia. Repita.**

Você doa um livro que já leu, recebe uma ficha, e usa essa ficha para resgatar
qualquer outro livro do acervo.

## Stack

- **Next.js 16.2.4** (App Router) + React 19
- **Tailwind CSS v4** — design system em `src/app/globals.css`
- **shadcn/ui** sobre `@base-ui/react` (não radix)
- **Framer Motion** para animações de entrada e hover
- **next-themes** para dark mode

## Rodando localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Estrutura

```
src/
├── app/           Rotas (App Router)
│   ├── acervo/          lista + /[slug] detalhe do livro
│   ├── resenhas/        lista + /[slug] leitura da resenha
│   ├── como-funciona/   passo a passo das fichas
│   ├── sobre/  contato/
│   ├── robots.ts  sitemap.ts   SEO
│   └── error.tsx  not-found.tsx
├── components/    Componentes da AQPI + ui/ (shadcn)
├── data/          Dados mock em JSON (books, reviews, user)
└── lib/           utils.ts, useCountUp.ts
```

## Dados

Hoje o site roda com dados mock em `src/data/`:

| Arquivo | Conteúdo |
|---|---|
| `books.json` | 8 livros, com `slug`, `category`, `status` (`disponivel` / `reservado` / `trocado`) e `coverUrl` do OpenLibrary |
| `reviews.json` | 3 resenhas, ligadas a livros por `bookId` |
| `user.json` | Usuário fictício com saldo de fichas |

As capas vêm de `covers.openlibrary.org` — os domínios permitidos estão em
`next.config.ts`.

## Assets

- `public/images/` — imagens usadas pelo site (mascote, ilustrações do hero e dos passos)
- `images/` — assets de origem da marca, fora do build

## Convenções

Regras de design system, tom de voz e boas práticas de código estão em
[`AGENTS.md`](./AGENTS.md). Leia antes de mexer no visual.
