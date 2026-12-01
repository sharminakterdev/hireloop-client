<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Repo shape

Next.js 16 App Router app ("hireloop") in early stage: home/marketing page, auth pages, better-auth + MongoDB, shadcn UI components. npm with `package-lock.json`. **No tests and no CI exist** — `lint` + `tsc --noEmit` are the only checks. The `README.md` is stock create-next-app boilerplate and its paths (`app/page.tsx`) are wrong; real code lives under `src/`.

## Commands

- `npm run dev` — Turbopack dev server (also regenerates the managed block above).
- `npm run lint` — flat-config ESLint over the whole repo (script is bare `eslint`, no args).
- `npx tsc --noEmit` — there is no `typecheck` script. Currently passes clean.
- `npm run build` — final verification for routing/config changes; **the build includes its own TypeScript pass**, so it catches type errors too. Emits `WARN [Better Auth]: Social provider google is missing clientId or clientSecret` until Google OAuth env vars are set — expected, not a regression.

## Conventions

- Path alias `@/*` → `src/*` (tsconfig); use it instead of relative cross-directory imports.
- Routes in `src/app/` — auth pages are in the `src/app/(auth)/` group, so URLs are `/sign-in` and `/sign-up`, not `/auth/...`. UI components in `src/components/ui/`, libraries in `src/lib/`. Images are statically imported from `src/app/assets/` (existing pattern), not `public/`.
- shadcn style is `base-nova` (`components.json`): components use **`@base-ui/react`, not Radix**. Add components via the CLI (`npx shadcn add <component>`; `shadcn` is a dependency) rather than writing Radix versions by hand.
- Tailwind v4 is CSS-first: no `tailwind.config`; theme/vars live in `src/app/globals.css`, loaded through the `@tailwindcss/turbopack` rule in `next.config.ts`.
- `cn` is the npm package of that name, re-exported from `src/lib/utils.ts` (not the usual clsx + tailwind-merge helper).
- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, and `reactCompiler` — caching/async behavior differs from stock Next; check `node_modules/next/dist/docs` before relying on any caching or `use cache` pattern.

## Auth (better-auth + MongoDB)

- Server config `src/lib/auth.ts`, client `src/lib/auth-client.ts`, catch-all handler `src/app/api/auth/[...all]/route.ts` (exports GET/POST via `toNextJsHandler` — don't add per-endpoint auth routes).
- Connection string comes from `BETTER_AUTH_MONGODB_URL` (database name `hireloopdb`), not a hardcoded URL — no local `mongod` needed; a local `.env` supplies it. Other vars: `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, and optional `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` for Google sign-in. `.env` is gitignored (`.env*`) — fresh clones must create it.
- The user schema defines an additional `role` field (`seeker`/`recruiter`/`admin`) with `input: false`, so it cannot be passed from client-side signup.
- Quirk to not replicate: `auth-client.ts` line 6 exports `signIn`/`signUp`/`useSession` from a second `createAuthClient()` that ignores `baseURL`. Prefer the `authClient` export (what the pages actually use).
