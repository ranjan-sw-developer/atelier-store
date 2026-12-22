# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Stack

Next.js 16 (App Router, `src/` dir, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · Better Auth · Drizzle ORM · Neon Postgres. Package manager is npm. Path alias `@/*` → `src/*`.

Next.js 16 has breaking changes versus older versions (e.g. `middleware.ts` is now `proxy.ts`). When unsure of an API, check the version-matched docs bundled at `node_modules/next/dist/docs/` rather than relying on memory.

## Commands

```bash
npm run dev            # dev server (Turbopack)
npm run build          # production build — needs DATABASE_URL pointing at a migrated, seeded database
npm run lint           # ESLint (flat config, eslint-config-next)
npm run typecheck      # tsc --noEmit
npm run auth:generate  # Better Auth CLI: writes auth tables into src/db/auth-schema.ts
npm run db:generate    # drizzle-kit: create SQL migration in drizzle/
npm run db:migrate     # apply migrations
npm run db:push        # push schema directly (no migration files)
npm run db:seed        # insert the sample catalog (safe to rerun)
npm run db:studio      # Drizzle Studio
```

No test framework is configured yet.

## Architecture

- **DB client** — `src/db/index.ts` creates a single Drizzle instance over the Neon **HTTP** driver (`drizzle-orm/neon-http`), passing the full `schema` so relational queries work. The HTTP driver does not support interactive transactions; switch to `drizzle-orm/neon-serverless` (WebSocket `Pool`) if those are needed.
- **Schema** — `src/db/schema.ts` is the single entry point used by `drizzle.config.ts`, the Drizzle client and the Better Auth adapter. It only re-exports; tables live in sibling files (catalog: `src/db/catalog-schema.ts`). Better Auth tables live in the generated `src/db/auth-schema.ts` (`npm run auth:generate`; rerun after adding auth plugins, then `db:generate`).
- **Database conventions**
  - Schema changes go through `db:generate` → review the SQL → `db:migrate`. Don't use `db:push`. Confirm the target database with the user before migrating or seeding.
  - Prices are integer cents. Stock is a single integer column on `products`; low/out-of-stock is derived in `src/lib/stock.ts`, never stored.
  - `products.sizes` holds display labels only. Per-size stock or availability belongs to future product variants, not this column.
  - The storefront reads products only through `src/lib/products.ts`, using `"use cache"` + `cacheLife("minutes")`. Displayed stock can therefore be stale; anything that sells or reserves stock must read it uncached.
  - Client components must not import values from `src/lib/products.ts` (it loads the database client).
  - `src/db/seed.ts` runs directly in Node, so its relative imports need `.ts` extensions. It must stay safe to rerun and never overwrite existing rows.
- **Auth** — `src/lib/auth.ts` is the server-side Better Auth instance (Drizzle adapter, `provider: "pg"`, email/password enabled). `nextCookies()` must remain the **last** plugin so cookies set in server actions work. Mounted at `src/app/api/auth/[...all]/route.ts` via `toNextJsHandler`. Client-side use `authClient` from `src/lib/auth-client.ts`; server-side use `auth.api.*` with `headers()`. Sign-in/up/out are Server Actions in `src/lib/auth-actions.ts`; read the session with `getSession()` from `src/lib/session.ts` (inside `<Suspense>`). The bag (`src/lib/cart.ts`) is a per-user cookie and every cart action requires a session.
- **Config/env** — `drizzle.config.ts` loads `.env.local` then `.env` via dotenv (drizzle-kit doesn't read Next's env files on its own). Required vars are listed in `.env.example`: `DATABASE_URL` (Neon pooled URL), `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `NEXT_PUBLIC_APP_URL`. `.gitignore` ignores `.env*` except `.env.example`.

## Design system

All tokens and primitives live in `src/app/globals.css` (Tailwind v4, CSS-first — there is no `tailwind.config`). Fonts are loaded with `next/font` in `src/app/layout.tsx` (Geist → `font-sans`, Cormorant Garamond → `font-display`).

- Tokens in `@theme static` generate utilities: colors (`ink`, `paper`, `surface`, `muted`, `line`, `accent`, `sale`…), type (`text-2xs`…`text-base`, fluid `text-display-sm|md|lg`), `tracking-label`, spacing (`px-gutter`, `py-section`, `h-header`), `max-w-page`/`max-w-prose`, `aspect-product|portrait|landscape`, `ease-atelier`.
- Custom classes are `@utility` (so variants like `md:btn-sm` work): `container-page`, `container-bleed`, `container-prose`, `section`, `product-grid`, `media-frame`, `hero`, `hairline`, `text-label`, `heading-display`, `btn` + `btn-primary|secondary|inverse` + `btn-sm|btn-block`, `link`, `link-quiet`.
- Rules: square corners (no `rounded-*`), 1px hairlines (default border color is `line`), no shadows, light theme only, accent used sparingly. Prefer these primitives/tokens over arbitrary values.
