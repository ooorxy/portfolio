# Portfolio — Rafael Souza da Silva

Portfólio pessoal construído com **Next.js 16 (App Router)**, **React 19**, **TypeScript** e **Tailwind CSS v4**. O projeto prioriza performance (SSG, cache de API), internacionalização nativa (EN/PT), dark mode e animações acessíveis com Framer Motion.

---

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router, RSC, Route Handlers) |
| UI | [React 19](https://react.dev/), [shadcn/ui](https://ui.shadcn.com/) (`base-nova`), [@base-ui/react](https://base-ui.com/) |
| Estilo | [Tailwind CSS v4](https://tailwindcss.com/), OKLCH, CSS variables |
| Animações | [Framer Motion 12](https://www.framer.com/motion/) |
| i18n | [next-intl 4](https://next-intl.dev/) |
| Data fetching (client) | [TanStack Query 5](https://tanstack.com/query) |
| Ícones | [Lucide React](https://lucide.dev/), [React Icons](https://react-icons.github.io/react-icons/) |
| Tema | [next-themes](https://github.com/pacocoursey/next-themes) |
| Tooling | TypeScript 5, ESLint 9, Prettier (+ plugin Tailwind) |

---

## Arquitetura

```
┌─────────────────────────────────────────────────────────────┐
│  Browser                                                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │ Client       │  │ TanStack     │  │ Framer Motion    │  │
│  │ Components   │──│ Query        │  │ (scroll reveal)  │  │
│  └──────────────┘  └──────┬───────┘  └──────────────────┘  │
└───────────────────────────┼─────────────────────────────────┘
                            │ GET /api/github
┌───────────────────────────▼─────────────────────────────────┐
│  Next.js App Router                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │ middleware   │  │ [locale]/*   │  │ Route Handlers   │  │
│  │ (next-intl)  │  │ RSC pages    │  │ /api/github      │  │
│  └──────────────┘  └──────┬───────┘  └────────┬─────────┘  │
└───────────────────────────┼───────────────────┼─────────────┘
                            │                   │
                   ┌────────▼────────┐   ┌──────▼──────┐
                   │ lib/data/     │   │ GitHub REST │
                   │ locales/*     │   │ API         │
                   │ (static TS)   │   └─────────────┘
                   └───────────────┘
```

### Princípios de design

- **Conteúdo estático em TypeScript** — perfil, experiências, skills e tech stack vivem em `lib/data/locales/` e são resolvidos em build time via Server Components.
- **Dados dinâmicos isolados** — apenas o perfil GitHub é buscado em runtime, via Route Handler com ISR (`revalidate: 3600s`).
- **Separação server/client** — páginas e seções são RSC; interatividade (animações, grid de skills, particle canvas) fica em Client Components marcados com `"use client"`.
- **i18n em duas camadas** — strings de UI em `messages/*.json`; conteúdo editorial (bio, experiências) em módulos TS por locale.

---

## Estrutura de diretórios

```
portfolio/
├── app/
│   ├── layout.tsx              # Root layout (fonts, providers globais)
│   ├── globals.css             # Tailwind v4 + tokens de tema (OKLCH)
│   ├── [locale]/
│   │   ├── layout.tsx          # NextIntlClientProvider + metadata
│   │   ├── page.tsx            # Home (Hero → About → Skills → Experience → Contact)
│   │   └── about/page.tsx      # Página About completa
│   └── api/
│       └── github/route.ts     # Proxy/cache do perfil GitHub
├── components/
│   ├── common/                 # Primitivos reutilizáveis (Section, Container, TechBadge…)
│   ├── effects/                # Efeitos visuais (ParticleNetwork)
│   ├── experience/             # Timeline animada
│   ├── layout/                 # Header, Footer, MainLayout, ThemeToggle, LanguageSwitcher
│   ├── motion/                 # FadeIn, Stagger (Framer Motion)
│   ├── profile/                # Cabeçalho da página About
│   ├── sections/               # Seções da home
│   ├── skills/                 # TechStackGrid, SkillCategoriesGrid
│   └── ui/                     # Componentes shadcn/ui
├── hooks/
│   └── queries/                # useGitHubProfile (TanStack Query)
├── i18n/
│   ├── routing.ts              # Locales, defaultLocale, localePrefix
│   ├── request.ts              # Carregamento de messages por request
│   └── navigation.ts           # Link, useRouter, usePathname (locale-aware)
├── lib/
│   ├── constants/              # site, github
│   ├── data/
│   │   ├── locales/            # Conteúdo EN/PT (profile, experience, skills, tech-stack)
│   │   └── tech-stack-base.ts  # Lista base de ícones/tecnologias
│   ├── motion/config.ts        # Tokens de animação compartilhados
│   ├── query/                  # QueryClient, fetcher, query keys
│   ├── services/               # portfolio.ts (facade), github.ts (fetch server-side)
│   └── utils/                  # cn(), helpers de profile
├── messages/
│   ├── en.json                 # Strings de UI — inglês
│   └── pt.json                 # Strings de UI — português
├── providers/
│   └── query-provider.tsx      # TanStack QueryProvider
├── types/
│   └── portfolio.ts            # Tipos de domínio (Profile, Experience, TechStackItem…)
├── middleware.ts               # next-intl middleware
├── next.config.ts              # next-intl plugin + remotePatterns (GitHub avatars)
└── components.json             # Config shadcn/ui
```

---

## Rotas

| Rota | Tipo | Descrição |
|---|---|---|
| `/` | SSG | Home em inglês (locale padrão) |
| `/pt` | SSG | Home em português |
| `/about` | SSG | Página About completa (EN) |
| `/pt/about` | SSG | Página About completa (PT) |
| `/api/github` | Route Handler | Perfil GitHub (JSON, cache 1h) |

### Internacionalização

Configuração em `i18n/routing.ts`:

```ts
locales: ["en", "pt"]
defaultLocale: "en"
localePrefix: "as-needed"  // EN sem prefixo (/), PT com prefixo (/pt)
```

- **Middleware** (`middleware.ts`) intercepta todas as rotas exceto `api`, `_next`, assets estáticos.
- **Navegação locale-aware** — use `Link`, `useRouter`, `usePathname` de `@/i18n/navigation`, nunca os de `next/navigation` diretamente.
- **Static generation** — `generateStaticParams()` em layouts e páginas gera ambos os locales em build time.

---

## Camada de dados

### Conteúdo estático (por locale)

| Módulo | Arquivo | Conteúdo |
|---|---|---|
| Perfil | `lib/data/locales/{en,pt}/profile.ts` | Nome, bio, tagline, email, avatar |
| Experiência | `lib/data/locales/{en,pt}/experience.ts` | Timeline profissional |
| Skills | `lib/data/locales/{en,pt}/skills.ts` | Categorias e níveis |
| Tech stack | `lib/data/locales/{en,pt}/tech-stack.ts` | Ícones exibidos no grid |

Facade unificada em `lib/services/portfolio.ts`:

```ts
getProfile(locale)
getExperiences(locale)
getSkillCategories(locale)
getTechStack(locale)
```

### Tech stack

`lib/data/tech-stack-base.ts` define a lista canônica de tecnologias (id, name, icon). Os arquivos por locale filtram/ordenam quais ícones aparecem na UI.

Ícones suportados estão tipados em `TechStackItem["icon"]` (`types/portfolio.ts`) — Go, Laravel, Kubernetes, Terraform, Prometheus, Grafana, Argo CD, Sentry, IoT, WebSockets, Protobuf, Leaflet, Zod, TanStack Query, entre outros.

### GitHub (dinâmico)

```
Client (useGitHubProfile)
  → GET /api/github
    → fetchGitHubProfile() [lib/services/github.ts]
      → https://api.github.com/users/{GITHUB_USERNAME}
```

- Cache ISR: `revalidate: 3600` (1 hora).
- Fallback: retorna `null` em caso de erro; componentes usam dados estáticos do profile como backup.
- Avatar remoto permitido via `next.config.ts` → `avatars.githubusercontent.com`.

---

## UI e theming

### Design system

- **Preset shadcn:** `base-nova` com CSS variables.
- **Paleta:** roxo (`primary`) + verde (`secondary`/`accent`), definida em OKLCH em `app/globals.css`.
- **Fontes:** Geist Sans + Geist Mono (via `next/font/google`).
- **Dark mode:** classe `.dark` no `<html>`, gerenciada por `next-themes` (`ThemeProvider`).

### Layout responsivo — Skills

| Viewport | Componente | Comportamento |
|---|---|---|
| Mobile (`< md`) | `SkillCategoriesGrid` | Cards por categoria |
| Desktop (`≥ md`) | `TechStackGrid` | Grid unificado de ícones com hover/interação |

### Seções da home

1. **Hero** — apresentação, CTA, avatar (GitHub + estático), stagger animation.
2. **About** — resumo + link para `/about`; background com `ParticleNetwork` (canvas 2D).
3. **Skills** — grid de tecnologias.
4. **Experience** — timeline vertical animada (`ExperienceTimeline`).
5. **Contact** — email e links sociais.

---

## Animações

Configuração centralizada em `lib/motion/config.ts`:

| Token | Valor | Uso |
|---|---|---|
| `motionEase` | `[0.22, 1, 0.36, 1]` | Curva de easing customizada |
| `motionViewport` | `{ once: true, margin: "-80px" }` | Trigger de scroll reveal |
| `fadeInTransition` | `duration: 0.5` | Fade-in padrão |

Componentes reutilizáveis:

- **`FadeIn`** — scroll reveal com `whileInView`, respeita `prefers-reduced-motion`.
- **`Stagger`** — filhos animados em sequência (Hero, grids).

Efeito **`ParticleNetwork`** (`components/effects/particle-network.tsx`):

- Canvas 2D com partículas conectadas por linhas de proximidade.
- Cores lidas das CSS variables (`--primary`, `--secondary`) em runtime.
- Desabilitado automaticamente com `useReducedMotion()`.
- Aplicado apenas na seção **About** da home.

---

## Providers globais

Definidos em `app/layout.tsx`:

```tsx
<ThemeProvider>        // next-themes (class strategy)
  <QueryProvider>      // TanStack Query
    <TooltipProvider>  // shadcn/ui
      {children}
      <Toaster />      // sonner (notificações)
    </TooltipProvider>
  </QueryProvider>
</ThemeProvider>
```

---

## Variáveis de ambiente

Copie `.env.example` para `.env.local`:

```bash
cp .env.example .env.local
```

| Variável | Obrigatória | Descrição |
|---|---|---|
| `GITHUB_USERNAME` | Não | Username GitHub para avatar e metadados (default: `ooorxy`) |
| `NEXT_PUBLIC_APP_URL` | Não | URL base da aplicação (default: `http://localhost:3000`) |

---

## Scripts

```bash
npm run dev        # Servidor de desenvolvimento (Turbopack)
npm run build      # Build de produção (SSG + Route Handlers)
npm run start      # Servidor de produção
npm run lint       # ESLint (eslint-config-next)
npm run format     # Prettier + plugin Tailwind
npm run typecheck  # tsc --noEmit
```

### Pré-requisitos

- **Node.js** ≥ 20
- **npm** ≥ 10

---

## Desenvolvimento

### Adicionar uma nova tecnologia ao grid

1. Adicione o item em `lib/data/tech-stack-base.ts`.
2. Estenda o union type `TechStackItem["icon"]` em `types/portfolio.ts`.
3. Mapeie o ícone em `components/skills/tech-stack-grid.tsx` (switch de `react-icons`).
4. Inclua o id nos arquivos `lib/data/locales/{en,pt}/tech-stack.ts`.

### Adicionar conteúdo traduzido

1. **UI strings** → edite `messages/en.json` e `messages/pt.json`.
2. **Conteúdo editorial** → edite os módulos em `lib/data/locales/en/` e `lib/data/locales/pt/`.

### Adicionar um novo locale

1. Adicione o código em `i18n/routing.ts` → `locales`.
2. Crie `messages/{locale}.json`.
3. Crie `lib/data/locales/{locale}/` com profile, experience, skills, tech-stack.
4. Registre no barrel `lib/data/locales/index.ts`.
5. Atualize `alternates.languages` em `app/[locale]/layout.tsx`.

### Adicionar componente shadcn/ui

```bash
npx shadcn@latest add <component>
```

Configuração em `components.json` — aliases `@/components`, `@/lib/utils`.

---

## Deploy

O projeto é compatível com **Vercel**, **Docker** ou qualquer host que suporte Next.js 16.

Checklist:

- [ ] Definir `GITHUB_USERNAME` nas env vars de produção
- [ ] Configurar `siteConfig.url` em `lib/constants/site.ts`
- [ ] Verificar `remotePatterns` se o domínio de avatar mudar
- [ ] Rodar `npm run build && npm run typecheck` antes do deploy

Build gera páginas estáticas para ambos os locales (`generateStaticParams`). A rota `/api/github` roda como serverless function com cache.

---

## Tipos de domínio

Principais interfaces em `types/portfolio.ts`:

```ts
Profile          // Dados estáticos do portfólio
GitHubProfile    // Resposta mapeada da API GitHub
EnrichedProfile  // Profile + dados GitHub mesclados
Experience       // Entrada da timeline profissional
SkillCategory    // Agrupamento de skills com nível
TechStackItem    // Ícone + nome de tecnologia
SocialLink       // Link social tipado (github, linkedin, mail…)
ApiResponse<T>   // Envelope padrão das Route Handlers
```

---

## Licença

Projeto privado — uso pessoal de Rafael Souza da Silva.
