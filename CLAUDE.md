# CLAUDE.md

Instructions for Claude Code when working in this repository.

## Project

ProxiRent helps people find rentals near them anywhere in the US, with roommate shortlists and landlord listings. It is built by two people:

- **Josh** (`joshua041904`): listings data, search, filters, pagination, map, listing detail, saved listings, reviews
- **Arkar** (`arkthekid`): auth, profiles and roles, landlord listings, photo uploads, trust and moderation, roommate shortlists, analytics

Work is tracked in GitHub Issues. Each issue has an owner label (`josh`, `arkar` or `shared`) and a milestone (`Phase 0: Setup`, `Phase 1: MVP`).

## Working rules (always follow these)

1. **Only do the task you were asked to do.** Do not start other issues, refactor unrelated code or "clean up" files nobody mentioned.
2. **Plan first.** Before editing anything, post a short plan: which issue, which files you will create or change, and how we will test it. Wait for approval.
3. **Never work on `main`.** Create a branch named `<owner>/<issue-number>-<short-description>`, for example `arkar/5-supabase-setup`. Never push to `main` and never force push.
4. **Small PRs.** One issue per branch and per PR. Put `Closes #<number>` in the PR description. A person reviews and merges; you never merge.
5. **No new dependencies without approval.** If a package is needed, name it, say why, and wait for a yes. Prefer what the stack already includes.
6. **No secrets, ever.** Never write API keys, passwords or tokens into any file, commit, log or message. Never ask for them. Real values live only in `.env.local` (git-ignored) and in Vercel settings. When a new variable is needed, add its name with an empty value to `.env.example`.
7. **Do not edit `.claude/`, `.mcp.json` or CI workflows** unless the task is specifically about them.
8. **Explain as you go.** We want to understand the architecture, not just get working code. Briefly explain why, not only what.
9. **Ask when unsure.** If an issue is unclear or conflicts with this file, stop and ask instead of guessing.
10. **No em dashes** in any writing: docs, code comments, commit messages and PR descriptions.

## Tech stack

- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, React Hook Form + Zod, Mapbox GL
- **Backend:** Next.js Server Actions and Route Handlers (a Vercel Cron job only pings the database every 3 days so the free Supabase project, which pauses after 7 days without activity, stays awake; listings are fetched on demand, not by cron)
- **Data:** Supabase Postgres with PostGIS, Supabase Auth via `@supabase/ssr`, Supabase Storage, Drizzle ORM for schema and migrations
- **Hosting:** Vercel (preview deploy per PR, production from `main`)
- **Testing:** Vitest for unit tests, Playwright for end-to-end tests
- **Tooling:** npm only (not yarn or pnpm), ESLint, Prettier, GitHub Actions CI

No Docker, Kubernetes, Kafka, Redis or local databases. Development is `npm run dev` against the hosted Supabase project. Keep it that way.

## Use current versions (not patterns from old tutorials)

We use the **latest stable version of everything** in this project. When adding or setting up a tool, install it with `@latest` (for example `npx create-next-app@latest`), use the current Node.js LTS, and follow the official docs for that version. Use stable releases only: no beta, canary or release-candidate versions. When "latest" and "most stable" differ, choose the most stable: for example, Node.js LTS rather than the newer "Current" release, and the latest patch of a major version rather than a `.0` release from the last few weeks. If a guide or your own memory shows an older API, look up the current one before writing code.

- **Next.js 16+:** request interception lives in `proxy.ts` exporting `proxy`, not `middleware.ts`. Page `params` and `searchParams` are Promises and must be awaited. Wrap components using `useSearchParams` in `<Suspense>`.
- **Zod 4:** customize errors with `{ error: "..." }`, not `{ message: "..." }`. Use `z.email()` and `z.url()`. Use `z.flattenError(err)` for form errors instead of `err.flatten()`.
- **Tailwind CSS v4:** configuration lives in CSS (`@import "tailwindcss"` and `@theme`), with no `tailwind.config.ts`.
- **Supabase keys:** use the publishable key (`sb_publishable_...`) in the browser and the secret key (`sb_secret_...`) only on the server. Do not use the legacy `anon` and `service_role` keys. The secret key bypasses row-level security, so use it only for trusted server jobs like the RentCast cache, never for user requests.
- If you are unsure whether an API is current, check the official docs before writing code.

## Commands

These exist once issue #1 and #7 are merged:

```bash
npm run dev          # start the app at localhost:3000
npm run lint         # ESLint
npm run typecheck    # TypeScript check
npm test             # unit tests
npm run build        # production build
npm run db:generate  # generate a Drizzle migration from schema changes
npm run db:migrate   # apply migrations to Supabase
```

Before opening a PR, `npm run lint`, `npm run typecheck` and `npm test` must pass.

## Architecture notes

- **One Next.js app**, not microservices. Ownership is split by feature, not by service.
- **Listings come from two sources:** RentCast (`source = 'rentcast'`) and landlords posting in the app (`source = 'landlord'`). Both live in the same `listings` table. See `docs/data-contract.md` (issue #9) for the schema.
- **RentCast is on a free plan with about 50 requests per month.** Never call the RentCast API in a loop, in tests or on page load. Fetching happens only through the area cache (issue #13): if an area was fetched in the last 7 days, serve cached data; otherwise spend one request. Respect `RENTCAST_MONTHLY_BUDGET` and stop calling the API when it is reached. Tests must mock RentCast.
- **Location search uses PostGIS** (points plus distance queries with a spatial index), not distance math in JavaScript.
- **Row-level security** in Supabase: users can only edit their own profile, listings and photos.

## Code style

- TypeScript strict mode; avoid `any`
- Server code (database, RentCast, secrets) stays on the server; never import it into client components
- Environment variables without the `NEXT_PUBLIC_` prefix are server-only secrets (for example `SUPABASE_SECRET_KEY`, `DATABASE_URL`, `RENTCAST_API_KEY`). Never import them into client components or give them a `NEXT_PUBLIC_` prefix
- Validate all user input with Zod
- Keep components small; put shared UI in `src/components`, data access in `src/db`, external APIs in `src/lib`
- Write a test for any logic that handles money, limits or permissions (budget guard, posting limits, roles)

## Resume metrics

We track results in `RESULTS.md` (issue #12). When a change affects something measurable (load time, listings cached, requests used, test coverage), mention it in the PR so we can log it.
