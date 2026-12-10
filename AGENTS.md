<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Repo shape

Next.js 16 App Router app ("hireloop") — the **client only**. The backend is a separate sibling repo, `D:\hireloop\hireloop-server` (jobs API on port 5000); this app reaches it via `fetch` to `NEXT_PUBLIC_API_BASE_URL` (defaults to `http://localhost:5000`). Auth is better-auth + MongoDB; UI is shadcn/Tailwind. npm with `package-lock.json`. **No tests and no CI exist** — `lint` + `tsc --noEmit` are the only checks. The `README.md` is stock create-next-app boilerplate and its paths (`app/page.tsx`) are wrong; real code lives under `src/`.

## Commands

- `npm run dev` — Turbopack dev server (also regenerates the managed block above).
- `npm run lint` — bare `eslint`, flat config, whole repo. **Currently fails with pre-existing errors** (unescaped `'` in the `src/app/(auth)/` pages; `react-hooks/set-state-in-effect` in `src/hooks/use-mobile.ts`) — confirm an error is yours before fixing or assuming you broke something.
- `npx tsc --noEmit` — there is no `typecheck` script. Currently passes clean.
- `npm run build` — final verification for routing/config changes; **the build includes its own TypeScript pass**, so it catches type errors too. Emits `WARN [Better Auth]: Social provider google is missing clientId or clientSecret` until Google OAuth env vars are set — expected, not a regression.

## Conventions

- Path alias `@/*` → `src/*` (tsconfig); use it instead of relative cross-directory imports.
- Routes in `src/app/` — auth pages are in the `src/app/(auth)/` group, so URLs are `/sign-in` and `/sign-up`, not `/auth/...`. UI components in `src/components/ui/`, libraries in `src/lib/`, hooks in `src/hooks/`. App-level (non-kit) components live in `src/app/component/` — note the **singular** `component`. Images are statically imported from `src/app/assets/` (existing pattern), not `public/`.
- Role-based dashboards at `src/app/dashboard/{seeker,recruiter,admin}/` share `src/app/dashboard/layout.tsx`, which is sidebar chrome only — there is **no auth or role guard in the layout**; the navbar just links to `/dashboard/${session.user.role}`.
- `src/lib/actions/` and `src/lib/api/` are **not** Next server actions or route handlers despite the names — they are plain `fetch()` wrappers to the external backend (`actions` = mutations, `api` = reads). Don't add `"use server"` or expect server-only privileges there.
- shadcn style is `base-nova` (`components.json`): components use **`@base-ui/react`, not Radix**. Add components via the CLI (`npx shadcn add <component>`; `shadcn` is a dependency) rather than writing Radix versions by hand.
- Tailwind v4 is CSS-first: no `tailwind.config`; theme/vars live in `src/app/globals.css`, loaded through the `@tailwindcss/turbopack` rule in `next.config.ts`.
- `cn` is the npm package of that name, re-exported from `src/lib/utils.ts` (not the usual clsx + tailwind-merge helper).
- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, and `reactCompiler` — caching/async behavior differs from stock Next; check `node_modules/next/dist/docs` before relying on any caching or `use cache` pattern.

## Auth (better-auth + MongoDB)

- Server config `src/lib/auth.ts`, client `src/lib/auth-client.ts`, catch-all handler `src/app/api/auth/[...all]/route.ts` (exports GET/POST via `toNextJsHandler` — don't add per-endpoint auth routes).
- Connection string comes from `BETTER_AUTH_MONGODB_URL` (database name `hireloopdb`), not a hardcoded URL — no local `mongod` needed; a local `.env` supplies it. Other vars: `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `NEXT_PUBLIC_API_BASE_URL`, and optional `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` for Google sign-in. `.env` is gitignored (`.env*`) — fresh clones must create it.
- The `role` additional field is `["seeker", "recruiter"]`, default `seeker`, with **`input: true`** and a zod enum validator — the sign-up form passes `role` from a radio group into `authClient.signUp.email`. `admin` exists only as a dashboard/sidebar concept, not a valid signup value.
- `auth-client.ts` has a single `createAuthClient({ baseURL, ... })` exported as `authClient`; `signIn`/`signUp`/`useSession` are destructured from it, and that's what all pages use.
