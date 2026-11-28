<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Repo shape

Next.js 16 App Router app ("hireloop") in early stage: one create-next-app page, better-auth API route, shadcn UI components. npm with `package-lock.json`. **No tests and no CI exist** — `lint` + `tsc --noEmit` are the only checks.

## Commands

- `npm run dev` — Turbopack dev server (also regenerates the block above).
- `npm run lint` — flat-config ESLint over the whole repo (script is bare `eslint`, no args).
- `npx tsc --noEmit` — there is no `typecheck` script. **Currently fails with 2 pre-existing errors in `src/lib/auth.ts`** (see below); don't assume you caused them.
- `npm run build` — use as final verification for routing/config changes.

## Conventions

- Path alias `@/*` → `src/*` (tsconfig); use it instead of relative cross-directory imports.
- `src/app/` routes, `src/components/ui/` shadcn components, `src/lib/` server/client libraries.
- shadcn style is `base-nova` (`components.json`): components use **`@base-ui/react`, not Radix**. Add components via the CLI (`npx shadcn add <component>`; `shadcn` is a dependency) rather than writing Radix versions by hand.
- Tailwind v4 is CSS-first: no `tailwind.config`; theme/vars live in `src/app/globals.css`, loaded through the `@tailwindcss/turbopack` rule in `next.config.ts`.
- `cn` is the npm package of that name, re-exported from `src/lib/utils.ts` (not the usual clsx + tailwind-merge helper).
- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, and `reactCompiler` — caching/async behavior differs from stock Next; check `node_modules/next/dist/docs` before relying on any caching or `use cache` pattern.

## Auth (better-auth + MongoDB)

- Server config `src/lib/auth.ts`, client `src/lib/auth-client.ts`, catch-all handler `src/app/api/auth/[...all]/route.ts` (exports GET/POST — don't add per-endpoint auth routes).
- Needs a local MongoDB at `mongodb://localhost:27017` (hardcoded in `src/lib/auth.ts`).
- Env vars: `.env` is gitignored (`.env*`); requires `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, and `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` (referenced but not set yet).
- Known defects to fix, not replicate: `mongodb` is imported but missing from `package.json`; `client.db(hireloopdb)` is an unquoted identifier; `auth-client.ts` exports `signIn`/`signUp`/`useSession` from a second `createAuthClient()` that ignores `baseURL`.
