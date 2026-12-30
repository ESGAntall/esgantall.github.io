# ESGAntall — Monorepo Context & Engineering Rules (Antigravity)

## Architecture
pnpm workspaces + Turborepo monorepo powering the **ESGAntall** Full-stack & AI-Native ecosystem:
- `apps/root` (`@esgantall/root`) — Main Portfolio (`https://esgantall.github.io/`, Next.js 14 static export; proxies `/ui`, `/demos/*`, `/api/*` during local `next dev`)
- `apps/ui-showcase` (`@esgantall/ui-showcase`) — Chakra/MUI-inspired Design System Showcase (`/ui/`)
- `apps/api` (`@esgantall/api`) — Shared **NestJS** Backend + **MongoDB Atlas** + **Google Gemini AI** (+ Demo Mock Fallback) + Socket.IO WebSockets
- `apps/demos/*` — 4 FE-only Next.js 14 demo apps (`/demos/<slug>/`):
  - `ai-rag-studio`, `ai-agent-flow`, `taskflow-realtime`, `pulse-analytics`
- `packages/ui` (`@esgantall/ui`) — Dual-theme Design System (Atomic Design)
- `packages/i18n` (`@esgantall/i18n`) — Bilingual **EN / VI** engine
- `packages/types` (`@esgantall/types`) — Shared TypeScript DTOs & contracts (compiled to `dist/` for both NestJS and Next.js)
- `packages/tsconfig` (`@esgantall/tsconfig`) — Shared strict TS configs

## Atomic Design — 4-File Component Convention
Every component in `packages/ui/src/components/{atoms|molecules|organisms}/ComponentName/` and `apps/**/src/components/{atoms|molecules|organisms}/ComponentName/` MUST contain all 4 files:
```
ComponentName/
├── ComponentName.tsx
├── ComponentName.module.scss
├── ComponentName.types.ts
└── index.ts
```

## Dual Theme — Light Mode Default + Dark Tech Mode
- **Default on first visit**: **Light Mode** (`[data-theme="light"]`), injected before paint via `ThemeScript` (`localStorage` key `esgantall-theme`).
- **Dark Mode** (`[data-theme="dark"]`): signature ESGAntall dark tech theme (`#0A0E17`, glowing cyan/blue/purple).
- **NEVER hardcode hex colors** inside `.module.scss` or `.tsx` components — always use semantic CSS vars defined ONLY in `packages/ui/src/styles/_tokens.scss`.

## Bilingual i18n — EN & VI
- ALL frontend apps MUST support English (`en`) and Vietnamese (`vi`) via `@esgantall/i18n` (`localStorage` key `esgantall-locale`).

## Fonts
- UI/headings: `var(--font-primary)` → Space Grotesk (`latin`, `vietnamese`)
- Code/labels: `var(--font-secondary)` → JetBrains Mono (`latin`, `vietnamese`)

## Styling & Cross-App Navigation
- SCSS Modules ONLY — no Tailwind, no CSS-in-JS.
- Inside `packages/ui`, use relative `@use '../../../styles/mixins' as m;` (never `@/`).
- Inside Next.js apps, use `@use '@esgantall/ui/styles/mixins' as m;`.
- Cross-app navigation (e.g., `/` ↔ `/ui/` ↔ `/demos/<slug>/`) MUST use plain `<a href="...">`, never `next/link` (which prepends `basePath`).

## Portfolio Project Display Rule
- Projects WITH `demoUrl`: show full card + **Live Demo** CTA + tech skills.
- Projects WITHOUT `demoUrl`: show **ONLY** synthesized project overview/highlights + tech skill badges (zero disabled buttons or empty links).

## Backend & AI Rules
- AI integration uses **Google Gemini API** exclusively inside `apps/api/src/modules/ai-core/` (+ Demo Mock Fallback when `GEMINI_API_KEY` is unset).
- NEVER import AI keys or call model endpoints directly from frontend apps.
- MongoDB Atlas schemas must use TTL indexes on temporary demo collections to stay within M0 limits.
