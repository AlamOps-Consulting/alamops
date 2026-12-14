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
| `EMAILJS_SERVICE_ID` | Runtime, server-only | EmailJS service |
| `EMAILJS_TEMPLATE_ID` | Runtime, server-only | EmailJS contact template |
| `EMAILJS_PUBLIC_KEY` | Runtime, server-only | EmailJS public key |
| `EMAILJS_PRIVATE_KEY` | Runtime, secret, optional | EmailJS private key when enabled |

The public chat widget is intentionally not mounted. Its backend endpoint must use shared rate limiting, bot verification and an ingress-only credential before the widget is enabled again.

## Security behavior

- Unknown URLs return a real `404` with `noindex` metadata.
- `/robots.txt` allows public content and excludes admin and API routes.
- `/sitemap.xml` contains the public static routes and published news articles.
- CMS article HTML is sanitized before rendering.
- Admin API calls pass through a same-origin proxy; the bearer token is stored in an `HttpOnly`, `SameSite=Strict` cookie.
- Contact submissions are validated server-side and protected by a honeypot and a local rate limit.
- In production, the regional AWS WAF attached to the Kubernetes ALB applies a silent browser challenge and a distributed rate limit to `/contact` and `/api/contact`.

The local rate limit is a defense-in-depth layer. The AWS WAF rule is the authoritative distributed limit in production; see `docs/security/aws-edge-protection.md` and the Terraform in `k8s-aws/waf_alamops.tf`.
