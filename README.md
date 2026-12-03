# AlamOps marketing site

Public consultancy website built with Next.js 15 and the App Router.

## Local development

Requirements: Node.js 20 or newer and pnpm 10.17.1.

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

Before opening a pull request, run:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Do not submit the contact or newsletter forms during verification. They send real email.

## Runtime configuration

| Variable | Scope | Purpose |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Build time, public | Public CMS base URL |
| `API_URL` | Runtime, server-only | CMS base URL for the admin proxy |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Build time, public | Cloudflare Turnstile widget site key |
| `TURNSTILE_SECRET_KEY` | Runtime, secret | Server-side Turnstile verification |
| `EMAILJS_SERVICE_ID` | Runtime, server-only | EmailJS service |
| `EMAILJS_TEMPLATE_ID` | Runtime, server-only | EmailJS contact template |
| `EMAILJS_PUBLIC_KEY` | Runtime, server-only | EmailJS public key |
| `EMAILJS_PRIVATE_KEY` | Runtime, secret, optional | EmailJS private key when enabled |

The contact form fails closed when Turnstile is not configured. Add `TURNSTILE_SITE_KEY` to the GitHub Actions repository secrets so the public key reaches the Docker build, then configure `TURNSTILE_SECRET_KEY` in the production workload.

The public chat widget is intentionally not mounted. Its backend endpoint must use shared rate limiting, bot verification and an ingress-only credential before the widget is enabled again.

## Security behavior

- Unknown URLs return a real `404` with `noindex` metadata.
- `/robots.txt` allows public content and excludes admin and API routes.
- `/sitemap.xml` contains the public static routes and published news articles.
- CMS article HTML is sanitized before rendering.
- Admin API calls pass through a same-origin proxy; the bearer token is stored in an `HttpOnly`, `SameSite=Strict` cookie.
- Contact submissions are validated server-side, protected by Turnstile, a honeypot and a local rate limit.

The local rate limit is a defense-in-depth layer. Production ingress or a shared store must enforce the authoritative distributed limit.
