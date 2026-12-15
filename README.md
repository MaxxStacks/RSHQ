# Rank Sniper HQ — `rank-sniper-hq-next`
> For this visual overhaul, see [OVERHAUL.md](OVERHAUL.md). The historical project notes below describe the original deployment.

Greenfield website for **Rank Sniper HQ — Search Intelligence Group**, built in Next.js 16, React 19 and TypeScript with a custom design system. No code, styles or templates were taken from the legacy site, which is untouched.

- Repository: `github.com/MaxxStacks/rank-sniper-hq-next` (private), branch `main`
- Isolated preview: **https://web-production-ed1c5e76.up.railway.app** (Railway project `rank-sniper-hq-next`, service `web`, with its own Postgres). It is `noindex` with robots disallow-all.
- Evidence: `qa/README.md` · Assets: `assets/asset-register.json`, `assets/ASSET-BRIEF.md` · Keyword map: `content/keyword-map.md`

## Run locally
```bash
npm install
cp .env.example .env.local   # optional; everything works with no env vars (file storage, knowledge-navigator assistant)
npm run dev                  # http://localhost:3100
npm run build && PORT=3100 npm start
npm test                     # integration tests against a running server (BASE=http://localhost:3100)
```
On Windows, `npm start` reads `PORT` from the environment.

## Architecture
| Area | Implementation |
|---|---|
| Routing / i18n | `app/[locale]/…`. `proxy.ts` rewrites unprefixed paths to `/en/*`; French lives at `/fr`. Only routes in `lib/i18n.ts → frenchRoutes` are published in French (home, services, visibility audit, contact). Other `/fr/*` paths return 404, and hreflang is emitted only for real pairs. |
| Scenes | `scene/hero-scene.mjs` and `scene/section-scenes.mjs` (Three.js). Rendered offline: `node scripts/render-assets.mjs <preset\|kind:x> <w> <h> <out.png>`, then `node scripts/optimize-assets.mjs` produces AVIF/WebP variants in `public/media` plus `content/media-manifest.json`. Exported anchors (`content/hero-anchors.json`) position the HTML labels. |
| Global UI | Header with dropdowns; desktop hamburger overlay (focus trap, Escape, scroll lock, focus restore); Ctrl/Cmd+K search over `/search-index.json`; Rank Sniper AI; back-to-top with progress; context-aware audit prompt; mega-footer. |
| APIs | `/api/audit` (SSRF-safe crawler, `lib/audit.ts`), `/api/contact`, `/api/newsletter` (CASL consent record), `/api/assistant`, `/api/health`. All use zod validation, an origin check, honeypot and time-trap, and per-IP rate limits. |
| Storage | Postgres when `DATABASE_URL` is set (table `submissions`, created automatically); JSONL files in `DATA_DIR` otherwise. IP addresses are stored only as salted hashes. |
| SEO | Per-page metadata, canonical URLs, Organization/WebSite/Service/FAQPage/Article/Breadcrumb JSON-LD, `sitemap.xml` with alternates, HTML sitemap, and redirects for legacy-style paths. Pages are indexable only when `SITE_INDEXABLE=true`. |

## Environment
See `.env.example`. **`SITE_URL` and `SITE_INDEXABLE` are baked in at build time**, so set them before building. Contact details, socials and the status-page URL stay hidden until they are set with verified values.

## Status

| Item | Status |
|---|---|
| Homepage: all 20 sections, interactive demos, audit, FAQ, footer | **Done.** Demos are labelled illustrative or demo. |
| 15 service pages, 6 industry pages, solutions, 5 insights, tools (3 working), plans, about, contact, legal drafts, sitemap | **Done** (legal copy is a draft pending counsel) |
| Visibility audit (real crawl checks) | **Done**: live on the preview, persisted in Postgres |
| Rank Sniper AI | **Done as knowledge navigator** (disclosed). Live generative chat is **blocked: no `ANTHROPIC_API_KEY`**. Code is ready (Claude Opus 5.5, streaming, server-side refusal fallback). |
| Lead / newsletter email notifications | **Blocked**: needs `RESEND_API_KEY`, `LEAD_NOTIFY_TO`, `MAIL_FROM`. Submissions are stored. |
| French | **Partial**: home, services, audit and contact are fully translated; the remaining pages are English-only and return 404 at `/fr/*`. The French homepage marks four English-only data sections `lang="en"`. |
| Hero and section imagery | **Interim CGI**. Visual gate **open** pending photographic clean plates (`assets/ASSET-BRIEF.md`). Industry photography is **blocked**. |
| Plan prices | Hidden (provisional, from boards); no checkout. |
| Analytics / consent manager | Not implemented (no tracking is set). |
| Production cutover | **Not performed.** See below. |

## Release and rollback
**Preview deploy:** `railway up --service web --detach` from this directory, while linked to project `rank-sniper-hq-next`.

**Rollback:** in Railway → `web` → Deployments, redeploy any earlier successful deployment, or use `railway redeploy`. Each deployment is immutable.

**Production cutover** (requires explicit owner authorization; not done):
1. Confirm the domain registrar/DNS owner and identify the current host of the legacy site (unknown; not inspected). Record the legacy DNS records for rollback.
2. Owner approves the visual gate (or accepts the interim plates), the legal copy, the Law 25 privacy officer details, the platform-logo decision and the headline-colour deviation.
3. Set `ANTHROPIC_API_KEY` (if live chat is wanted), the Resend variables, the verified contact variables, `SITE_URL=https://<production-domain>` and `SITE_INDEXABLE=true`, then redeploy.
4. Add the custom domain in Railway (`railway domain <domain>`), create the CNAME/ALIAS it provides, and wait for TLS.
5. Verify HTTPS, all routes (`node scripts/crawl.mjs` with `BASE`), forms (`npm test` against production with throwaway data), assistant, canonical URLs, sitemap, robots, logs, and 301s from legacy URLs (add mappings to `next.config.ts → redirects`).
6. **Rollback:** restore the recorded legacy DNS records. The legacy hosting stays untouched until the new site has been accepted.


## Client and administrator portal

Use a private PostgreSQL database via DATABASE_URL. For local PostgreSQL without TLS only, set PGSSLMODE=disable. The first portal request creates its tables. Keep the production database and backups private. The file fallback for public submissions does not support portal accounts. Existing JSONL submissions are not imported automatically.

### First administrator

Set PORTAL_OWNER_CODE to a private random 32-byte token in the hosting environment. Visit /client-access?mode=owner and enter the code, your email and a unique password of at least 12 characters. Setup works only while the members table is empty. Remove the environment variable after setup. Keep the owner password in a password manager. Clients and staff cannot reset the owner account.

### Access

- Sign in at /client-access. The server selects the dashboard by role. Sessions expire after 12 hours. Sign out on shared devices.
- Create a workspace for each client. In Accounts, issue a code for the exact email address. Verify the recipient before sharing it privately. The recipient selects Activate your account at /client-access and sets their password within 24 hours. Codes are single use.
- Password recovery is assisted. Verify identity before using Reset password in Accounts. This invalidates the previous password and sessions. Account disabling also ends sessions.
- A client can see only their workspace. Staff can see all workspaces and manage reports, measurements and messages. Only the owner manages accounts, keys, leads, plans and invoice records.
- Use private, access-controlled HTTPS document links. The dashboard tracks approvals and invoice status. No card details are collected and payments are handled separately.
- The public /client-access/preview page always uses fictional data. Real workspaces start empty.

### Reporting

Publish measurements manually under Overview or generate a workspace key under Accounts. In your reporting platform, schedule an HTTPS POST to /api/portal with an Authorization header containing Bearer followed by a space and the key. Send application/json in this format.

```json
{"seo":84,"geo":71,"aeo":78,"aio":76,"mentions":142,"citations":87,"keyword":"RV dealers","rank":2,"competitor":"Example dealer","competitorRank":5}
```

One accepted request creates one dated report and trend point. Use a consistent reporting interval and keyword. Scores range from 0 to 100 and the headline score is their rounded mean. The system tracks one keyword and competitor per snapshot. Replacing or disconnecting a key invalidates the old one. Never expose keys in client-side code. External providers and scheduled data collection require separate configuration.

### Order processing

Staff land on All orders, grouped by action and sorted by due date. Select a workspace to enter an order, or use Leads → Prepare order to prefill a client brief. Check the destination workspace before submitting. Enquiries do not automatically become orders or charges.

Clients can request work in Orders. The team assigns a responsible member and due date, creates deliverables, saves private drafts and submits versions for review. Clients can approve or request revisions with feedback. Only staff can close orders, after every deliverable is approved. Use private HTTPS document links for external files. Plan & billing stores current services, agreed price, interval and renewal. Each order retains the original plan name. The Performance tab retains measurement history.

The public preview allows both roles and resets on reload. Private orders persist in PostgreSQL.
