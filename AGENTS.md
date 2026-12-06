# Codedway Project Instructions

Read this file and `docs/PROJECT_STATE.md` before every implementation pass. Reuse working code, update project state after each phase, and never silently change an approved decision.

## Architecture

- Next.js App Router with strict TypeScript and server-first rendering.
- Payload CMS is integrated into the Next.js application as a modular monolith.
- PostgreSQL is provided by Neon through Payload's Postgres adapter.
- Vercel is the hosting target; Vercel Blob media storage is deferred to a later phase.
- Keep frontend and Payload routes clean and separated with route groups. The public site is rooted at `/`; Payload admin is at `/admin`.
- Use pnpm exclusively, stable compatible dependencies, and the smallest practical dependency set.
- Use Node.js `^22.23.4 || >=24.22.1` and pnpm `11.28.8` for the pinned Payload 3.92 compatibility line.
- Keep fixed, coded layouts. Do not introduce a page builder.
- Database schema changes must use version-controlled Payload migrations. Do not rely on production schema auto-push.
- Keep Vercel's framework-default install and build settings. Never run database migrations from the Vercel Build Command; migrations require a separate, explicitly approved environment-specific operation.
- Bind each Vercel scope to `DATABASE_ENVIRONMENT` and `DATABASE_ENDPOINT_ID`; both must match `VERCEL_ENV` and the Neon endpoint encoded in `DATABASE_URI` before the application starts.
- Validate configuration at server boundaries. Secrets and database URLs must never be exposed through `NEXT_PUBLIC_*`, logged, hardcoded, or committed.

## Brand and Experience

- Visual direction: premium, trustworthy, human-centered, light-first, with selective dark sections and generous whitespace.
- Avoid generic futuristic styling and breadcrumb/slash visual motifs.
- Colors: lime `#C8FF57`, ivory `#FAF9F6`, white `#FFFFFF`, stone `#F0F0EC`, charcoal `#1D2226`, slate `#60696C`.
- Typography: Plus Jakarta Sans for headings and DM Sans for body copy.
- Meet WCAG 2.2 AA: semantic HTML, keyboard access, visible focus, adequate contrast, meaningful accessible names, logical headings, and responsive layouts without horizontal overflow.
- Optimize Core Web Vitals. Prefer server components and crawlable content; keep client JavaScript deliberate. Respect `prefers-reduced-motion` whenever animation is added.

### Public Theme System

- Public routes support Light, Dark, and System modes through `next-themes`; System is the default and follows the OS preference.
- Persist the preference under `codedway-theme`. Keep the theme provider inside the public route group so Payload admin retains its own independent theme system.
- Use semantic UI variables rather than hardcoded mode-specific component colors.
- Light tokens: canvas `#FAF9F6`, surface `#FFFFFF`, alternate `#F0F0EC`, text `#1D2226`, secondary `#60696C`, accent `#C8FF57`.
- Dark tokens: canvas `#15191B`, surface `#232A2D`, text `#F5F6F4`, secondary `#B3BEBA`, accent `#C8FF57`.
- Preserve deliberately contrasting showcase sections across theme changes. Keep theme controls keyboard-accessible, hydration-safe, flash-free, and available at mobile and desktop widths.

### Public Design System and Navigation

- Reuse server-compatible primitives from `src/components/ui` and layout primitives from `src/components/layout`; extend their typed variants instead of duplicating component styling.
- Section spacing bands are 56–72px on mobile, 80–96px on tablet, and 112–144px on desktop. Use `Container`, `ResponsiveGrid`, and `Section` for consistent layout rhythm.
- Public navigation data is centrally typed in `src/config/navigation.ts`. Published Services are loaded at the server boundary and mapped to that serializable shape; `/work` remains hidden until a published case study exists.
- The Services mega menu is a disclosure inside semantic navigation, not an ARIA `menu`/`menubar`. Click is authoritative; Tab/Shift+Tab, Escape with focus restoration, outside click, and mobile focus trapping must remain supported.
- Do not expose links for routes that do not exist. Unreleased destinations remain visibly unavailable until their pages are implemented.
- Keep the public header/footer in the public route-group layout. Payload admin remains outside the public theme and navigation system.

### Motion Conventions

- Prefer CSS transitions using transform and opacity; do not add a motion dependency unless a future interaction demonstrably needs it.
- Reuse `Reveal` and `StaggerReveal` for below-the-fold entrances. Their server-rendered state must remain visible if JavaScript fails.
- Keep navigation, button, link, card, and surface motion brief and purposeful. Avoid scroll hijacking, layout animation, and excessive initial-load motion.
- Every motion primitive must resolve immediately under `prefers-reduced-motion: reduce` without hiding content.

## Content, SEO, and Trust

- SEO, AEO, and GEO are cross-phase requirements. Preserve semantic structure, server rendering, metadata, canonical URLs, and structured data where appropriate.
- Build canonical URLs from validated `SITE_URL`.
- Prevent indexing in preview and non-production environments; keep production indexable.
- Never add fabricated testimonials, clients, statistics, projects, or other claims.

### Phase 04 Content Collections

- Payload collections `services`, `projects`, and `testimonials` use drafts/versions, authenticated writes and version reads, and published-only anonymous reads. Public Local API queries must keep `overrideAccess: false` and `draft: false` with an explicit published filter.
- Services and Projects use unique normalized slugs. Public routes are `/services`, `/services/[slug]`, `/work`, and `/work/[slug]`; missing or draft documents resolve to the themed no-index 404.
- Project publication requires case-study approval, verified outcomes, approved client identity when present, and confirmed media rights. Testimonial publication requires approval for the exact quote and attribution.
- Collection hooks revalidate homepage, navigation/listing, detail, and sitemap caches after changes and deletions. Sitemap entries and navigation links include published, indexable content only.
- Featured, published Projects and Testimonials populate the existing withheld homepage proof sections without changing approved homepage styling.
- Content media fields accept version-controlled root-relative image assets or stable approved HTTPS references with dimensions, alt text, and confirmed rights. A durable Payload Media library and Vercel Blob adapter remain deferred; do not treat references as an upload or storage solution.

### Phase 05 Insights, Careers, and Applications

- Payload collections `articles` and `jobs` use drafts/versions, authenticated writes/version reads, and published-only anonymous reads. Public routes are `/insights`, `/insights/[slug]`, `/careers`, and `/careers/[slug]`; public queries must preserve access enforcement and draft isolation.
- Published articles may populate the homepage Insights section. Published, open, unexpired jobs may populate Careers and accept applications. Closed or expired jobs remain non-applicable and must not emit `JobPosting` schema.
- Job applications are SMTP-only. Never add an Applications collection or persist applicant fields/CVs in PostgreSQL, Payload, Blob, object storage, or the filesystem. Attachments are processed in memory and sent only after the referenced job is confirmed published, open, and unexpired.
- CVs are limited to 3 MB PDF/DOCX with matching extension, MIME, and file signature. Preserve same-origin checks, honeypot, bounded rate limiting, verified SMTP From identity, applicant Reply-To, TLS/timeouts, sanitized errors, and no personal-data logging.
- Required server-only mail variables are `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`, and `CAREERS_NOTIFICATION_EMAIL`. The JSON transport is allowed only for localhost non-production E2E and must never become a Production fallback.
- SMTP acceptance means only that the configured server accepted the message; it is not proof of final inbox delivery. Real external delivery tests require explicit authorization and a designated test inbox.

### Phase 06 V1 Contact, Legal, and Launch Hardening

- Payload `inquiries` is private and admin-only. Public visitors submit only through `/api/contact`, which validates same-origin JSON, field bounds, consent, honeypot, and HMAC-keyed rate limits before a deliberate server-side Local API create. Never expose public Inquiry reads or direct collection writes, and never log submitted personal data.
- Inquiry storage is limited to contact details, topic, message, consent, submission time, and workflow status. It is not a CRM and must not gain automation or applicant data without explicit scope.
- `/about`, `/contact`, `/privacy`, and `/terms` are V1 routes. Privacy and Terms remain visibly marked as drafts and noindex until company/legal approval supplies the controller identity, retention schedule, rights process, governing terms, and required jurisdictional details.
- Public pages provide a keyboard-visible skip link, a public error boundary, branded icon/Open Graph metadata, baseline response headers, and TLS enforcement for non-local Production database connections.
- Next.js is pinned to `16.4.1` for published security fixes. pnpm overrides keep vulnerable build/admin transitive packages on patched releases; remove an override only after verifying the owning package has adopted an equal or newer safe version and the full suite passes.

## Engineering Quality

- Keep modules cohesive and files under 500 lines where practical.
- Use typed interfaces for public APIs and validate all untrusted input, including file paths.
- Prevent traversal, XSS, injection, and accidental data exposure; use parameterized database access.
- Payload user data is private by default. Do not create an unintended public signup or user-listing API.
- Prefer London-school TDD for business logic. Cover public APIs and security-critical behavior; target at least 80% line coverage and 100% for security-critical code as the project grows.
- Before completing a phase, run typecheck, lint, production build, and relevant tests. Verify database, migrations, and `/admin` when credentials are available; otherwise record the blocker without inventing or bypassing credentials.
- Do not deploy or provision paid resources without explicit authorization.

## Development Integrations

- Installed official plugins: `build-web-apps@openai-curated-remote` for React/frontend implementation and browser QA; `vercel@openai-curated-remote` for official Next.js/Vercel platform guidance.
- Installed official focused skills: `frontend-app-builder`, `frontend-testing-debugging`, `react-best-practices`, `nextjs`, `env-vars`, and `deployments-cicd`. Reuse these before adding more web-development skills.
- Existing official Sites/browser/computer-use capabilities remain available; do not install duplicate frontend, security, performance, or code-review tooling.
- Global MCP registrations: Vercel at `https://mcp.vercel.com` using OAuth; GitHub at `https://api.githubcopilot.com/mcp/` using only the `GITHUB_PAT_TOKEN` environment variable.
- Never store, print, or commit GitHub/Vercel credentials. Keep MCP use read-only unless a later request explicitly authorizes an external mutation.
- Prefer Vercel framework defaults. If explicit local commands are needed, install with `pnpm install --frozen-lockfile` and build with `pnpm build`. `pnpm ci` is a local build-only alias and must not run migrations.
- Local migration commands are guarded by the pinned Development database fingerprint and reject Preview/Production. Production migration planning requires separate explicit authorization and a verified recovery point; never weaken the guard to make a deployment pass.
- Reusable Payload browser QA uses Playwright Test under `tests/e2e` with a headed, human-completed authentication setup. The ignored state is stored only under `playwright/.auth/`; never commit, print, attach, screenshot, or document its contents.
- E2E execution is restricted to `http://localhost:3000` and the locally pinned Development Neon database fingerprint. Run `pnpm test:e2e:auth` again whenever the state expires, and keep destructive test data uniquely QA-prefixed with reverse-order cleanup.
- Phase 05 coverage lives in `tests/e2e/phase05.spec.ts`; `pnpm test:e2e:phase05` runs the focused Articles, Jobs, SMTP-only application, media, SEO, theme, and responsive lifecycle. Keep browser/API actions bounded so suspended sessions fail safely and cleanup can retry transient Development reads.
- Phase 06 coverage lives in `tests/e2e/phase06.spec.ts`; `pnpm test:e2e:phase06` covers the complete static V1 route set, Inquiry access/validation/admin workflow/rate limiting/cleanup, skip navigation, metadata, sitemap, 404 canonicals, and baseline security headers.

## Phase Boundaries

Phase 06 completes the coded V1 route set, private Inquiry workflow, SEO/social/error metadata, accessibility hardening, patched dependency baseline, and launch verification. It does not add applicant storage, arbitrary uploads, Blob, CRM automation, deployment, or any Production mutation.

Keep homepage motion CSS-first: short hero choreography, progressive reveal/stagger utilities, and one restrained view-timeline parallax accent. Preserve visible server-rendered content and the reduced-motion override. Homepage structured data is limited to verified Organization, WebSite, and visible FAQ content.

Do not build future CMS collections or workflows without an explicit phase. Deferred scope includes a durable Media library, Vercel Blob integration, applicant tracking/storage, CRM automation, and additional public pages.

For every iteration:

1. Read this file and `docs/PROJECT_STATE.md`.
2. Inspect and reuse existing implementation.
3. Stay within the requested phase.
4. Validate changes proportionately and fix introduced errors.
5. Update `docs/PROJECT_STATE.md` with status, decisions, checks, blockers, and next tasks.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
