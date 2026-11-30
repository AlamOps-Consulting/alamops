# AGENTS.md — alamops (marketing site)

> **Workspace branch rule (2026-10-20):** work only on local `ross` in this main
> repository directory. No task branches, linked worktrees or alternate source
> checkouts without an explicit user request. Preserve existing work and history.
> See `../AGENTS.md` — this user rule overrides skill worktree defaults.

> Repository guide for coding agents. `CLAUDE.md` is a **symlink** to this file: always edit
> `AGENTS.md`, never the link.
> The map of the whole workspace (28 repos) is in `../AGENTS.md`.

> # ⚠️ THIS IS NOT THE PRODUCT
>
> This is AlamOps' **public marketing and landing website**. **Don't confuse it with
> `alamops-cloud`**, which is the product dashboard (a different Vite + React app).
>
> It is an **independent** deployable: it is not wired into the root `docker-compose.yml`.

| | |
|---|---|
| **Stack** | **Next.js 15 (App Router)** + TypeScript |
| **Compose** | **Not there.** Deployed separately, as a plain Node container |
| **Backend** | `process.env.NEXT_PUBLIC_API_URL` — **but `alamops-landing-cms` does not serve all of it**, see §1 |
| **Tests** | **Vitest** (node environment), colocated `*.test.ts`; `pnpm test` |
| **Lint** | `pnpm lint` (eslint flat config) |
| **Paired CMS** | `alamops-landing-cms` (Flask, port 5030) |

---

## 1. What it contains

- **Consultancy home** (`src/app/page.tsx`) composed of `src/components/site/`: hero, intro,
  manifesto, voices (cases), disciplines (services), IaC Design and contact CTA.
  `SiteShell` owns the new Navbar/Footer, local font variables and reveal lifecycle.
  Services, cases and about navigation link to home anchors; dedicated pages are future work.
- **Contact** — `/contact` uses the existing EmailJS form in `contact-section.tsx`.
- **Newsletter** — the unchanged sign-up component appears below the `/news` list.
- **News/blog** — `src/app/news/page.tsx` and `news/[slug]/page.tsx`.
- **Newsletter sign-up with double opt-in** — `newsletter/confirm/`, `unsubscribe/`.
- **Static legal pages** — `privacy/`, `terms/`, on top of `src/components/legal-layout.tsx`.
- **Public status page** — `status/page.tsx` (server component, `revalidate = 60`).
- **An `/admin` panel** for managing articles, subscribers and status page incidents.

### 🔴 `alamops-landing-cms` is NOT this site's complete backend

Verified by reading `alamops-landing-cms/app/blueprints.py`, which registers **exactly**
`news_bp` and `newsletter_bp`:

| What this site calls | Does it exist in `alamops-landing-cms`? |
|---|---|
| `/news`, `/news/<id>`, `/news/slug/<slug>` | ✅ Yes |
| `/newsletter/subscribe`, `/newsletter/subscribers`, `/newsletter/unsubscribe` | ✅ Yes |
| **`/auth/login`** (admin login) | ❌ **No.** The CMS authenticates with **static API key middleware** (`app/middleware/auth_middleware.py`), not with a login endpoint |
| **`/status`, `/status/incidents`, `/status/admin/...`** | ❌ **No** |
| **`/chat/message`** (chat widget) | ❌ **No** |

So those three areas (**admin auth, status page and chat**) are either served by **another
backend outside the workspace** hosted at the same `NEXT_PUBLIC_API_URL` host, or they are
**unbuilt on the frontend side**.

> **Don't assume `alamops-landing-cms` is the complete backend.** If you touch auth, status or
> chat, verify it against the CMS directly.

---

## 2. Commands

```bash
pnpm dev         # next dev --turbopack
pnpm build       # next build --turbopack
pnpm start       # next start (serves the production build)
pnpm lint        # eslint (flat config in eslint.config.mjs)
pnpm typecheck   # tsc --noEmit
pnpm test        # vitest run (node environment)
```

Run `pnpm lint` and `pnpm typecheck` explicitly as well as the production build.

Vitest covers health, utilities, bundled news normalization, locale key/array parity and
scroll-pin math. Keep tests colocated and named in English. Do not submit the contact or
newsletter forms during verification: both send real email.

---

## 3. Architecture

### `src/app` — App Router

`layout.tsx` is the root layout and a **server component**: it reads the `lang` cookie (or falls
back to geo/`Accept-Language` detection with `detectLocaleFromHeaders`), wraps everything in
`LocaleProvider`, mounts `GoogleAnalytics` (`@next/third-parties/google`), injects the
`Organization`/`WebSite` JSON-LD, and mounts the global `ChatWidgetMount` and the `Toaster`
(sonner).

### Content fetching (`src/lib/*-api.ts`)

Every module reads `process.env.NEXT_PUBLIC_API_URL` (exported as `API_URL` from
`src/lib/utils.ts`, and **re-read separately** in `src/lib/admin-api.ts`).

**Two different behaviors, and it's worth not mixing them up:**

| Path | How it fails |
|---|---|
| **Public server components** (`news/page.tsx`, `status/page.tsx`) | They call `fetch` directly with `next: { revalidate: N }` for ISR-style caching and **fail soft**: `news/page.tsx` falls back to `src/components/data/news-fallback.tsx` if the fetch fails or the API isn't configured, and `status-api.ts`'s functions return `null`/`[]` instead of throwing |
| **Authenticated admin calls** (`admin-api.ts`, and `status-api.ts`'s `adminFetch`/`adminUpdateGroupStatus` helpers) | They read the `admin_token` cookie on the client, attach it as `Bearer`, and **throw on a non-2xx** so the caller can show a toast |

### Admin panel auth

`src/middleware.ts` protects every `/admin/*` route except `/admin/login`.

> ⚠️ **It's only a presence check**: it looks for the `admin_token` cookie and redirects to
> `/admin/login` if it's missing. **It does not validate the token** — that happens server-side
> on every API call.

`src/app/admin/login/page.tsx` sends the credentials to `admin-api.ts`'s `login()`
(`POST /auth/login`) and, on success, sets `admin_token` as an **8-hour** `SameSite=Strict`
cookie, and routes to `/admin/news`.

The `(protected)` route group renders the CMS shell (side navigation to News/Newsletters/Status
and a log-out button that clears the cookie) around `news/page.tsx`, `news/new/page.tsx`,
`news/[id]/edit/page.tsx`, `newsletters/page.tsx` and `status/page.tsx`. The create/edit article
forms are built on `src/components/admin/article-form.tsx` (a shared component,
`mode: "create" | "edit"`), which sends multipart `FormData` — for the image upload — to
`createNews`/`updateNews`.

### i18n, and a deployment gotcha

`src/lib/i18n.ts` exports the `en`/`es` dictionaries (`dict`) and the `SPANISH_COUNTRIES` geo
set, used by both `middleware.ts` and `layout.tsx`.

`middleware.ts` also does language detection: on every non-admin, non-static request it sets the
`lang` cookie (`en`/`es`) **once**, from Vercel/Cloudflare geo headers (`x-vercel-ip-country`,
`cf-ipcountry`) checked against `SPANISH_COUNTRIES`, falling back to `Accept-Language`.

> 🔴 **The `Dockerfile` builds and runs this as a plain Node container** (`npm run build` /
> `npm start`), **not as a Vercel deployment** — there is no `vercel.json` in the repo. So **the
> `req.geo`/`x-vercel-ip-country` path is effectively dead** in that deployment, and only the
> `cf-ipcountry` and `Accept-Language` fallbacks apply.

> 🔴 **The `Dockerfile` hardcodes `NEXT_PUBLIC_API_URL=https://back.alamops.com` as a build-time
> `ENV`.** Since Next.js **inlines `NEXT_PUBLIC_*` variables at build time**, that is the
> effective backend of any image built with that Dockerfile as-is. Changing it at runtime does
> nothing.

`LocaleProvider` is a client context provider, seeded with the server-detected `initialLocale`,
which also re-syncs from the `lang` cookie on mount and exposes `useLocale()`
(`{ locale, setLocale, t }`). `LanguageSwitcher` is the EN/ES button pair.

> **Almost every marketing component consumes `t` from `useLocale()` rather than carrying
> hardcoded text. Look at `i18n.ts` first when changing any user-visible string.**

### UI components

`src/components/ui` holds shadcn-style primitives (`components.json`: `new-york` style,
`neutral` base color, `lucide` icons, no prefix) — today **only seven**: `badge.tsx`,
`button.tsx`, `card.tsx`, `input.tsx`, `label.tsx`, `sonner.tsx` (Toaster), `textarea.tsx`.
Built on `@radix-ui/react-slot`/`@radix-ui/react-label` + `class-variance-authority` + `cn()`.

The new home sections and their typed canvas/pin engines live in `src/components/site/`.
`src/app/site.css` ports the approved mockup and scopes every style under `.site` using
native CSS nesting; it is imported only by `SiteShell`. Keep its tokens scoped, especially
`--accent` and `--muted`, so legal/news/admin styles retain their shadcn tokens.
`site-fonts.ts` loads Outfit, Newsreader and JetBrains Mono from `src/app/fonts/`;
`public/site/` holds the approved video and logo masks. The root layout already owns
`<main>`: page roots use `<div className="site">`, never a second main.

Navbar, Footer, contact, newsletter, retained team component and chat live flat in
`src/components/`. Newsletter and the older routes retain their `.landing` styles.
The approved reference is `../.claude/landing-mockup/` (read only); copy assets into this
repository, never import files from that directory.

**Specs and plans are local artifacts.** Nothing under `docs/superpowers/specs/` or
`docs/superpowers/plans/` is staged or committed.
