# AQPI Web Platform - AGENTS.md

<!-- BEGIN:nextjs-agent-rules -->
## This is NOT the Next.js you know

Este projeto usa **Next.js 16.2.4**. Esta versão tem breaking changes — APIs,
convenções e estrutura de arquivos podem todas divergir do seu conhecimento de
treino. Leia o guia relevante em `node_modules/next/dist/docs/` antes de
escrever qualquer código. Preste atenção aos avisos de depreciação.

Pontos que já mordem neste projeto:
- `params` em rotas dinâmicas é uma **Promise** — `const { slug } = await params`
- Páginas de rota dinâmica precisam de `generateStaticParams` para serem estáticas
<!-- END:nextjs-agent-rules -->

---

## Identidade e Tom
A AQPI ("A Quem Pode Interessar") é uma plataforma de troca de livros baseada em fichas.
**Missão:** Conectar leitores a livros que transformam.
**Tagline:** "Troque. Leia. Repita."
**Personalidade:** Retrô-contemporânea. Acolhimento, tradição, atemporalidade. Tom brasileiro coloquial-culto. Verbos no imperativo amigável ("Troque", "Descubra").

---

## Design System (Tailwind CSS v4)
Definido em `src/app/globals.css`.

### Cores (Brand Palette)
| Token CSS | Hex | Uso |
|---|---|---|
| `--color-aqpi-navy` | `#1D3D5C` | Primária. Backgrounds de seções frias, header, textos principais. |
| `--color-aqpi-navy-dark` | `#0F1F2E` | Background dark mode. |
| `--color-aqpi-sage` | `#8B9D83` | Acentos secundários, borders suaves. |
| `--color-aqpi-terracotta` | `#D4936D` | Destaques, alertas, CTAs de urgência. |
| `--color-aqpi-gold` | `#D0B088` | Botão primário, acentos dourados, underline de nav. |
| `--color-aqpi-charcoal` | `#4A4A4A` | Texto principal em fundos claros. |
| `--color-aqpi-cream` | `#F5F3EF` | Fundo principal. Sempre usar `charcoal` ou `navy` como texto. |

### Escala Tipográfica (implementada em `globals.css` como `@layer utilities`)
| Classe | Uso |
|---|---|
| `.text-display-xl` | Headlines heroicas (96px+), weight 900, tracking -0.04em |
| `.text-display-lg` | Headlines grandes (80px), weight 800, tracking -0.03em |
| `.text-heading-xl` | Títulos de seção principais (56px), weight 700 |
| `.text-heading-lg` | Subtítulos (40px), weight 600 |
| `.text-heading-md` | Títulos de card (30px), weight 600 |
| `.text-body-lg` | Corpo de texto longo (18px), weight 400, line-height 1.7 |
| `.text-body-md` | Corpo padrão (16px), weight 400, line-height 1.6 |
| `.text-label` | Badges, categorias, labels (11px, uppercase, tracking 0.12em) |
| `.text-caption` | Metadados, captions (13px, weight 400) |

**Regra de ouro:** nunca dois elementos adjacentes com o mesmo tamanho E peso. Se o tamanho é igual, o peso deve ser diferente.

### Sistema de Temperaturas de Seção
Alterna entre seções frias e quentes para criar ritmo visual:
- **Frias** (navy `#1D3D5C`): Hero, Manifesto, CTA
- **Quentes** (cream `#F5F3EF`): Como Funciona, Categorias
- **Neutras** (white): Acervo, Resenhas

### Botões (classes em globals.css)
| Classe | Uso |
|---|---|
| `.btn-primary` | CTA principal. Fundo gold, texto navy, pill, hover eleva + sombra gold |
| `.btn-secondary` | CTA secundário em fundo claro. Outline navy, hover inverte |
| `.btn-secondary-light` | CTA secundário em fundo escuro. Outline cream, hover inverte |
| `.btn-ghost` | Link-like. Texto + `→` que se move no hover |

---

## Arquitetura
- **Framework:** Next.js 16.2.4 App Router (`/src/app`)
- **Dados Mock:** `src/data/books.json`, `src/data/reviews.json`, `src/data/user.json`
- **Ícones:** lucide-react (v1.11 — nota: `Instagram` não existe nesta versão; usar SVG inline)

### Componentes-chave
| Componente | Propósito |
|---|---|
| `HeroSection` | Hero client component com Framer Motion |
| `BookCard` | Card de livro com hover overlay |
| `ReviewCard` | Card de resenha magazine, prop `featured` para variante grande |
| `CategoryCard` | Card de categoria com ícone editorial e hover colorido |
| `ScrollReveal` | Wrapper Framer Motion para animações de entrada |
| `StaggerContainer` | Container para animar filhos em sequência. **Exportado de `ScrollReveal.tsx`**, junto com `staggerItem` |
| `CustomCursor` | Cursor customizado gold (desktop, prefers-reduced-motion). Montado uma vez em `providers.tsx` |
| `SkeletonBookCard` | Loader esqueleto com shimmer. Usado pelos `loading.tsx` de `/acervo` e `/resenhas` |
| `BookFilters` | Client Component. Busca + categorias + status. Comunica seleção via `onChange` |
| `FichaCounter` | Saldo de fichas do usuário. Exibido no `Header` |
| `Header` | Client Component. Fixed, glassmorphism no scroll, dark mode toggle |
| `Footer` | Server Component — sem event handlers, sem `"use client"` |

---

## Animações (Framer Motion)
- **Entrada de conteúdo:** `ScrollReveal` com `useInView` — `fade + translateY 20px → 0`
- **Hero stagger:** palavras do headline com delay de 80ms entre si
- **Mascote idle:** `animate={{ y: [-10, 0, -10] }}`, `repeat: Infinity`, 3.5s
- **BookCard hover:** `whileHover={{ y: -4 }}` + sombra mais profunda
- **CountUp:** hook `useCountUp` com `IntersectionObserver` + `requestAnimationFrame`

---

## Dark Mode
Gerenciado por `next-themes` com `attribute="class"` no `<html>`.
Toggle no Header via `useTheme()`. Persiste em `localStorage`. Respeita `prefers-color-scheme` como default.

Tokens dark mode definidos na classe `.dark` em `globals.css`.

---

## Boas Práticas (Agents)
1. **CSS Variables:** sempre use `var(--color-aqpi-*)` — nunca hardcode cores.
2. **Server vs Client:** `Header` é client (toggle de tema); `Footer` é server. Páginas (`.tsx` em `/app`) são server — não importar `framer-motion` ou event handlers diretamente; envolva num Client Component.
3. **Imagens:** `next/image` com `priority` apenas no hero; `loading="lazy"` nos demais. Passar `sizes` adequado.
4. **Contraste AA:** texto sobre `aqpi-cream` deve ser `aqpi-charcoal` ou `aqpi-navy`.
5. **Ícones Instagram:** `Instagram` não existe no lucide-react v1.11 — usar SVG inline.
6. **Accordion:** usa `@base-ui/react` não `radix-ui` — prop é `multiple={false}` (não `type="single"`).
7. **JSON data:** fazer cast `as any` ao passar dados do books.json para BookCard (o JSON não tem tipos literais).
8. **Tipografia:** usar as classes `.text-*` em vez de utilities ad-hoc quando possível.
9. **SEO:** toda página nova exporta `metadata` (estática) ou `generateMetadata` (dinâmica). Rotas `[slug]` exportam também `generateStaticParams`, e a rota nova entra no `src/app/sitemap.ts`.
