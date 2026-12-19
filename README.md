# Atelier Store

Next.js (App Router) + TypeScript + Tailwind CSS + Better Auth + Drizzle ORM + Neon Postgres.

## Setup

```bash
npm install
cp .env.example .env.local   # fill in DATABASE_URL and BETTER_AUTH_SECRET
npm run auth:generate        # generate Better Auth tables into src/db/schema.ts
npm run db:push              # or: npm run db:generate && npm run db:migrate
npm run dev
```

## Structure

```
src/
  app/api/auth/[...all]/route.ts   Better Auth route handler
  db/index.ts                      Drizzle client (Neon HTTP driver)
  db/schema.ts                     Drizzle schema (empty)
  lib/auth.ts                      Better Auth server config
  lib/auth-client.ts               Better Auth React client
drizzle.config.ts                  drizzle-kit config
drizzle/                           Generated migrations
```

## Scripts

| Script | Purpose |
| --- | --- |
| `dev` / `build` / `start` | Next.js |
| `lint` / `typecheck` | ESLint / `tsc --noEmit` |
| `db:generate` / `db:migrate` / `db:push` / `db:studio` | drizzle-kit |
| `auth:generate` | Better Auth CLI schema generation |
