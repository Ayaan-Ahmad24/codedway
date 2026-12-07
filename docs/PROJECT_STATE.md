# Codedway Project State

Last updated: 2026-11-01

## Current Status

- Active phase: Phase 06.2 — Pre-launch Fixes
- Phase status: local safeguards and full regression passed; launch remains blocked by approved Neon isolation/provisioning, verified recovery retention/drill, SMTP configuration, authentic content, legal approval, and administrator credential rotation
- Database/admin verification: Development database connected and migrated; the user created the first administrator and the authenticated `/admin` dashboard was verified
- Phase 05: Articles and Jobs CMS, Insights/Careers public routes, SMTP-only no-persistence applications, approved media references, dynamic homepage/navigation/sitemap, and cache revalidation complete
- Phase 06: About, Contact, Privacy, Terms, private Inquiries, public error handling, social metadata, security headers, dependency fixes, and launch-readiness checks complete

## Approved Foundation

- Payload `3.92.0`, Next.js `16.4.1`, React `19.2.6`, strict TypeScript, Tailwind CSS `4.3.3`, and server-first rendering.
- Node.js `^22.23.4 || >=24.22.1`; pnpm `11.28.8` is the sole project package manager.
- Public and Payload route groups remain separate; `/admin` retains Payload's own theme and authentication.
- Neon PostgreSQL uses the server-only `DATABASE_URI`; generated migrations under `src/migrations` remain the production schema source of truth.
- Vercel uses framework-default install and build settings; migrations must never run from its Build Command. Explicit local install/build commands are `pnpm install --frozen-lockfile` and `pnpm build`; `pnpm ci` is a local build-only alias.
- `DATABASE_URI`, `PAYLOAD_SECRET`, and `SITE_URL` remain server-only and validated. Preview/development remain no-index.

## Theme System

- `next-themes` `0.4.6` is scoped to the public layout only.
- Modes: Light, Dark, and System. System is the default; preference persists under `codedway-theme`.
- The selector is a labelled native control visible in responsive navigation at desktop and mobile widths.
- `suppressHydrationWarning`, the provider's pre-hydration script, and transition suppression prevent hydration mismatch and visible theme transitions.
- Light tokens: canvas `#FAF9F6`, surface `#FFFFFF`, alternate `#F0F0EC`, text `#1D2226`, secondary `#60696C`, accent `#C8FF57`.
- Dark tokens: canvas `#15191B`, surface `#232A2D`, text `#F5F6F4`, secondary `#B3BEBA`, accent `#C8FF57`.
- Fonts remain Plus Jakarta Sans for headings and DM Sans for body text. The lime showcase card deliberately retains charcoal text in both modes.
- Browser theme-color metadata follows resolved light/dark mode.

## Installed Development Capabilities

- Official `build-web-apps@openai-curated-remote` plugin `0.1.2`: frontend implementation, React guidance, responsive/browser testing, and debugging workflows.
- Official `vercel@openai-curated-remote` plugin `0.54.1`: Next.js, environment, deployment/CI, and Vercel platform practices.
- Official focused skills: `frontend-app-builder`, `frontend-testing-debugging`, `react-best-practices`, `nextjs`, `env-vars`, and `deployments-cicd` for implementation, QA, framework, configuration, and deployment guidance.
- Existing Sites, browser/computer-use, security-audit, performance-analysis, GitHub code-review, and verification tooling were reused; duplicate or unrelated plugins were skipped.

## Phase 02 Design System

- Server-compatible primitives live in `src/components/ui`: buttons/button links, text links, headings/body text, section headers, cards/surfaces, form controls, badges, and icon wrappers.
- Layout primitives live in `src/components/layout`: containers, responsive grids, sections, and the public footer. Responsive section spacing follows the approved mobile/tablet/desktop bands.
- Typed navigation configuration lives in `src/config/navigation.ts`; the public header provides a desktop Services disclosure and a dedicated mobile drawer without ARIA menu roles.
- Services, About, and Contact are functional homepage anchors. Work, Insights, and Careers remain visibly unavailable until real routes and verified content exist, avoiding broken links and fabricated content.
- Desktop navigation supports click toggle, outside-click close, Escape close with focus restoration, ordinary Tab order, active hash indication, and reduced-motion behavior.
- Mobile navigation supports an expandable Services group, 44px+ targets, focus containment, Escape close/focus restoration, body scroll lock, and no viewport overflow.
- CSS motion covers navigation, disclosure, button/link feedback, card lift, underline effects, reveal, and stagger primitives. Server-rendered reveal content is visible before enhancement and all motion resolves immediately for reduced-motion users.
- The public layout owns the header/footer inside the existing ThemeProvider. Payload admin remains independent.

## MCP Integrations

- Vercel MCP is globally registered at `https://mcp.vercel.com`; OAuth completed successfully and Codex reports it enabled with OAuth. No deployment or project setting was changed. A direct resource read requires the refreshed client/tool session.
- GitHub MCP is globally registered at `https://api.githubcopilot.com/mcp/` with `GITHUB_PAT_TOKEN` as its bearer-token environment source.
- `GITHUB_PAT_TOKEN` is not currently set, so GitHub authentication and read-only connectivity remain unverified. No token was requested, printed, or stored in the repository.

## Phase 01.1 Validation

| Check | Status | Notes |
| --- | --- | --- |
| Theme: System default | Passed | Browser resolved the current OS preference and selected System. |
| Theme: Light | Passed | Selector, class, background `#FAF9F6`, and text `#1D2226` verified. |
| Theme: Dark | Passed | Selector, class, background `#15191B`, text `#F5F6F4`, and theme-color verified. |
| Persistence | Passed | Light selection survived a full page reload. |
| Mobile/responsive | Passed | Theme and Contact controls remained visible at 375×812 with no horizontal overflow. |
| Hydration/browser console | Passed | Control enabled after hydration; no browser errors or warnings were reported. |
| `pnpm install --frozen-lockfile` | Passed | Lockfile is current under pnpm `11.28.8`. |
| `pnpm typecheck` | Passed | Strict TypeScript completed without errors on Node.js `22.23.4`. |
| `pnpm lint` | Passed | ESLint completed without warnings or errors. |
| `pnpm build` | Passed | Next.js production build completed successfully. |
| Payload/Next integration | Passed | Build retained `/`, `/admin/[[...segments]]`, `/api/[...slug]`, robots, and sitemap routes. |
| Migration integrity | Passed | Existing initial migration and snapshot remain present and unmodified by Phase 01.1. |
| Neon migration status | Passed | Development connection verified; initial migration ran successfully in batch 1. |
| `/admin` bootstrap | Passed | First-user setup renders successfully; no admin account was created. |

## Required Manual Actions

1. Set a user-scoped, least-privilege `GITHUB_PAT_TOKEN` outside the repository, restart Codex so it inherits the variable, and make one read-only GitHub MCP call.
2. Restart or refresh Codex to expose the newly installed plugin skills and Vercel MCP tools in a new tool session; then make one read-only Vercel resource call.
3. Before any Production deployment, explicitly approve and configure Production-scoped `DATABASE_URI`, `PAYLOAD_SECRET`, and `SITE_URL`; Development values must not be promoted silently.
4. In Vercel, retain framework-default install and build settings. Never use an install or migration command as the Build Command.

## Next Phase Readiness

Phase 03 is complete and ready for the next explicitly approved phase. Production configuration remains a deployment blocker only. Do not yet add CMS CRUD for Services, Projects/Case Studies, Blogs, Jobs/Applications, Testimonials, Inquiries, Media, Vercel Blob, or a page builder.

## Final Phase 01 Verification — 2026-10-25

| Check | Status | Evidence |
| --- | --- | --- |
| Vercel project identity | Passed | The authenticated account contains `ayaan-ahmads-projects/codedway` with production URL `https://www.codedway.com`; this checkout is now linked to that existing project through local `.vercel` metadata. |
| Vercel MCP registration | Passed | `codex mcp get vercel` reports the official `https://mcp.vercel.com` endpoint enabled with OAuth. The refreshed client still does not expose a callable Vercel resource tool, so project evidence was gathered through authenticated read-only Vercel CLI calls. |
| Neon installation | Passed | One available Neon resource, `neon-apricot-pendant`, exists in the Vercel team. |
| Neon → `codedway` connection | Passed | `vercel integration list codedway --integration neon` returns the connected `neon-apricot-pendant` resource. |
| Required Vercel variables | Partial | Development now has `DATABASE_URI`, `PAYLOAD_SECRET`, and `SITE_URL`. Production was not modified and still lacks these application-specific keys. |
| Local development credentials | Passed | Development variables were pulled into ignored `.env.local`; required key presence was verified without printing values. |
| PostgreSQL connectivity | Passed | Payload migration status connected successfully through the Development-scoped `DATABASE_URI`. |
| Payload migration status/apply | Passed | The sole pending `20261025_125551_initial` migration was applied to Development and re-check reports batch 1 / ran yes. |
| Payload `/admin` | Passed | The user created the first administrator; the authenticated `/admin` dashboard rendered successfully and reported no browser errors. |
| `pnpm typecheck` | Passed | Strict TypeScript completed without errors on Node.js `22.23.4`. |
| `pnpm lint` | Passed | ESLint completed without warnings or errors. |
| `pnpm build` | Passed | Production build completed with validation-only process placeholders and retained public, admin, API, robots, and sitemap routes. No database connection was attempted. |

### Exact Unblocking Actions

1. Development is unblocked. The Neon resource is connected, `DATABASE_URL` was mapped to Development-only `DATABASE_URI`, a generated Development-only `PAYLOAD_SECRET` was stored as Secret, and `SITE_URL=https://www.codedway.com` was stored as Development Config.
2. The integration also exposes these names: `DATABASE_URL`, `DATABASE_URL_UNPOOLED`, `POSTGRES_URL`, `POSTGRES_PRISMA_URL`, `POSTGRES_URL_NON_POOLING`, `POSTGRES_URL_NO_SSL`, standard `PG*`/`POSTGRES_*` parts, and Neon project/auth/realtime identifiers. Values were not printed or recorded.
3. The database connection emits a forward-compatibility warning for `sslmode=require`; current libraries treat it as `verify-full`. Reassess when upgrading to `pg` 9 or `pg-connection-string` 3 rather than rewriting the integration-managed URL now.
4. The first admin is complete. Production application variables require separate explicit approval and configuration.

Development database, migrations, and admin authentication are verified. Production remains blocked until its application-specific variables are approved and configured.

## Phase 02 Validation — 2026-10-25

| Check | Status | Evidence |
| --- | --- | --- |
| Responsive public shell | Passed | Header, minimal foundation page, contrasting CTA section, and footer render without viewport overflow in the available 855px browser surface; mobile and desktop navigation modes were exercised. |
| Mega menu | Passed | Click, outside-click, Escape/focus restoration, Tab order, disclosure state, active hash handling, and service links were verified. |
| Mobile navigation | Passed | Drawer scroll lock, focus containment, expandable Services group, Escape/focus restoration, large targets, and theme selector were verified. |
| Theme modes | Passed | Light, Dark, and System selection resolved to the approved colors; preference persisted after reload. Payload admin remained independently themed. |
| Motion | Passed | Transform/opacity transitions and progressive reveal primitives are shipped; reduced-motion CSS removes transition delays/transforms and never hides content. |
| Browser console | Passed | No public-site or Payload-admin errors/warnings were reported during the final browser pass. |
| `/admin` regression | Passed | Existing authenticated Dashboard rendered; no Payload collections, auth settings, or admin theme were changed. |
| `pnpm typecheck` | Passed | Strict TypeScript completed without errors on Node.js `22.23.4`. |
| `pnpm lint` | Passed | ESLint completed without warnings or errors. |
| `pnpm build` | Passed | Next.js production build completed and retained static `/`, dynamic Payload admin/API, robots, and sitemap routes. |

## Phase 03 Homepage — 2026-10-26

### Implementation

- Typed homepage content and withheld-content states live in `src/config/homepage.ts`; future Payload wiring can replace this source without coupling section layouts to CMS access.
- Server-rendered homepage sections cover the hero, positioning, services, why Codedway, development approach, technology expertise, people/culture, FAQs, final contact CTA, and refined footer.
- Selected work, testimonials, insights, and careers intentionally render nothing until verified source content exists. Reusable typed renderers are retained in `DeferredHomepageSections.tsx` without publishing fabricated claims.
- The composition uses open editorial rails, asymmetric lime geometry, and deliberate ivory/charcoal section changes rather than repetitive card grids. No external images, client marks, portraits, project mockups, or stock assets were shipped, so no production asset attribution is required.
- Homepage metadata includes a canonical URL, description, Open Graph and Twitter defaults. JSON-LD is limited to Organization, WebSite, and the same visible FAQ answers; unverified address, people, social, and review properties are omitted.
- Motion remains dependency-free and CSS-first: hero entrance choreography, reveal/stagger utilities, interaction feedback, and a restrained view-timeline parallax accent. Reduced-motion CSS removes animation while keeping all content visible.
- The public mobile drawer containment bug discovered during QA was fixed by removing the header backdrop-filter containing block; the drawer now covers the viewport while retaining its focus trap, scroll lock, and Escape restoration.

### Validation

| Check | Status | Evidence |
| --- | --- | --- |
| Desktop rendering | Passed | Browser verified the 1280×720 first viewport, editorial hero, navigation, section anchors, FAQ, and final content with no horizontal overflow. |
| Responsive navigation | Passed | The available 870×715 responsive surface verified a full-height drawer, body scroll lock, expandable Services group, Escape close, and trigger focus restoration. |
| Mobile rendering | Passed | Installed headless Chrome captured the mobile navigation/hero at 500×844 with no clipping or horizontal overflow; the in-app browser also verified responsive interaction at 870×715. Its requested 390px override was ignored, and no testing dependency was added solely for capture. |
| Theme modes | Passed | Light, Dark, and System controls were exercised; approved light/dark computed colors and dark persistence across reload were verified. |
| FAQ interaction | Passed | Native disclosure expansion works and the open-state icon resolves to a clear minus. |
| Accessibility/semantics | Passed | One H1, logical section headings, landmark navigation, native details/summary controls, labelled theme controls, visible focus patterns, and disabled unreleased destinations were verified. |
| Reduced motion | Passed (static) | The media-query override removes hero/reveal/parallax/navigation animation and preserves opacity/transform visibility; the current test OS did not advertise reduced motion. |
| SEO/AEO/GEO | Passed | Canonical, description, Open Graph, Twitter metadata, safe Organization/WebSite/FAQPage JSON-LD, crawlable visible answers, sitemap, and robots behavior remain intact. |
| Browser console | Passed | No warnings, errors, or framework overlay appeared in the final desktop/responsive checks. |
| `pnpm typecheck` | Passed | Strict TypeScript completed without errors on Node.js `22.23.4`. |
| `pnpm lint` | Passed | ESLint completed without warnings or errors. |
| `pnpm build` | Passed | Next.js production build retained static `/`, dynamic Payload admin/API, robots, and sitemap routes. |

Screenshot artifacts: `outputs/codedway-homepage-desktop.png` and `outputs/codedway-homepage-mobile-500.png`.

### Next Tasks and Constraints

- Phase 03 is complete. Start no additional public page or Payload CRUD work without explicit Phase 04 scope.
- Replace withheld homepage modules only with verified, approved work, testimonial, article, and role records; never infer or fabricate proof.
- Production deployment remains blocked on explicit approval and Production-scoped `DATABASE_URI`, `PAYLOAD_SECRET`, and `SITE_URL` configuration.

## Phase 03.1 Visual Refinement — 2026-10-26

### Implementation

- Replaced the oversized decorative lime plane with a code-native editorial practice map connecting product direction, experience design, and software engineering. Lime is now reserved for the route, nodes, brand mark, focus, and primary action.
- Rewrote the hero positioning around dependable product and platform delivery without adding unverified clients, results, projects, or people. The headline uses a stable three-line desktop lockup and a legible mobile rhythm.
- Refined the public wordmark treatment and header proportions without changing navigation structure, disclosure behavior, routes, theme controls, or Payload admin.
- Added independent light and dark treatments for the practice map and surrounding surfaces. The intentional transition into the charcoal positioning section is visible immediately rather than waiting for a scroll observer.
- Mobile CTAs remain full-width with 48px targets; the compact vertical practice map is readable at 390px and remains overflow-safe at 320px.
- Motion remains CSS-first and transform/opacity based. Hero text, map entrance, route drawing, and node sequencing resolve to fully visible static content under reduced motion.
- No external imagery or production asset was added; there are no new licensing or attribution requirements.

### Validation

| Check | Status | Evidence |
| --- | --- | --- |
| Desktop Light / Dark | Passed | Production-browser captures at 1440×1000 show the refined hero, distinct theme treatment, and the opening of the next dark section. |
| Tablet / System | Passed | 768×1024 resolved the emulated system preference correctly with no horizontal overflow. |
| Mobile Light / Dark | Passed | 390×844 captures show readable copy, 48px full-width actions, compact practice map, and no horizontal overflow. |
| 320px minimum width | Passed | 320×700 System/Dark retained contained content, readable hierarchy, and 44px+ navigation/action targets. |
| Theme behavior | Passed | Light, Dark, and System modes resolved to the approved palette; System matched the emulated OS preference. |
| Navigation regression | Passed | Services click disclosure, Escape close, focus restoration, and active theme control were verified; browser console reported no errors or warnings. |
| Reduced motion | Passed | All hero/map animation targets computed to `animation-name: none`, `opacity: 1`, and `transform: none`. |
| Accessibility | Passed | One H1, semantic figure/caption, non-heading practice labels, clear CTA hierarchy, accessible navigation, and adequate target sizing were verified. |
| `pnpm typecheck` | Passed | Strict TypeScript completed without errors. |
| `pnpm lint` | Passed | ESLint completed without warnings or errors. |
| `pnpm build` | Passed | Next.js production build retained `/`, Payload admin/API, robots, and sitemap routes. |

Final screenshot artifacts: `outputs/codedway-hero-desktop-light.png`, `outputs/codedway-hero-desktop-dark.png`, `outputs/codedway-hero-mobile-light.png`, and `outputs/codedway-hero-mobile-dark.png`.

### Next Tasks and Constraints

- Phase 03.1 is complete. Do not rebuild later homepage sections, add public pages, enable withheld proof sections, or begin CMS CRUD without an explicitly approved next phase.
- Preserve the connected-practice hero concept, selective lime usage, theme-specific treatments, and immediate editorial transition unless a future visual review explicitly changes them.

## Phase 03.2 Homepage Visual Polish — 2026-10-26

### Implementation

- Replaced the equal-card services grid with two asymmetric capability chapters and connected editorial rails sourced from the existing typed navigation configuration.
- Reworked Why Codedway as a typographic manifesto, the development approach as a responsive path diagram, technology as a compact index, and culture as a horizontal principles band. These compositions remain server-rendered and add no runtime dependency.
- Added a reusable intentional-light section tone so Services, Technology, and FAQ retain warm ivory contrast in Dark mode; deliberate charcoal and alternate-dark bands prevent a continuous flat dark canvas.
- Unavailable Work, Insights, and Careers destinations remain in typed configuration for future routes but no longer render in desktop or mobile navigation. No `SOON` labels or broken links are exposed.
- Tightened the Services mega menu and mobile drawer without changing disclosure semantics, focus containment, Escape restoration, outside-click behavior, body scroll lock, or touch-target sizing.
- Added CSS-first capability, process-path, technology, and principle interactions. The process route uses a progressive view-timeline enhancement; reduced-motion rules restore all new elements to a stable visible state.
- Mobile capability pairs group at 360px and above, the decorative manifesto word is suppressed below `sm`, and the final 390px page height fell from approximately 10,306px to 8,905px without hiding useful content.
- No external or generated asset was shipped. Concept imagery was used only as a composition reference; no licensing or attribution requirement was introduced.

### Fidelity Ledger

- Services: concept evidence favored a connected capability rail over equal cards; the render uses two offset chapters with semantic service rows and restrained lime markers.
- Section rhythm: concept evidence alternated strong light/dark bands; the render preserves ivory Services/Technology/FAQ inside Dark mode and distinct charcoal/alternate-dark sections between them.
- Approach: concept evidence used a process-as-path composition; the render uses a code-native progressive route on desktop and a compact vertical sequence on mobile.
- Mobile density: concept evidence grouped technology and culture content; the render uses a two-column technology index, paired capabilities at 390px, and a compact principles band.
- Trust: concept references containing unverified photography or claims were intentionally rejected; the render contains only approved copy, code-native geometry, and verified platform names.

### Validation

| Check | Status | Evidence |
| --- | --- | --- |
| Desktop Light / Dark | Passed | Production captures at 1440×1000 show varied editorial compositions, deliberate surface cadence, and complete revealed content. |
| Tablet / System | Passed | 768×1024 had equal client/scroll widths; System persisted through reload and matched the current dark OS preference. |
| Mobile 390px | Passed | Light/Dark full-page captures show paired capability content, compact technology indexing, readable CTAs, and no horizontal overflow. |
| Mobile 320px | Passed | Equal client/scroll widths and 44px+ header/navigation/action targets were verified. |
| Navigation | Passed | Unavailable destinations are absent. Desktop Services opens and closes with Escape/focus restoration; mobile Services expands and Escape closes the drawer with trigger focus restored. |
| Reduced motion | Passed (static) | The current OS did not advertise reduced motion; the production stylesheet was verified to cover the new path, capability, and technology motion classes inside the reduced-motion media query. |
| SEO / server rendering | Passed | One H1, canonical metadata, Organization/WebSite/FAQ JSON-LD, semantic section content, and existing crawlability controls remain intact. |
| Browser console | Passed | No errors or warnings were reported in the final production-browser pass. |
| `pnpm typecheck` | Passed | Strict TypeScript completed without errors. |
| `pnpm lint` | Passed | ESLint completed without warnings or errors. |
| `pnpm build` | Passed | Next.js production build retained static `/`, dynamic Payload admin/API, robots, and sitemap routes. |

Screenshot artifacts: `outputs/codedway-phase032-desktop-light.png`, `outputs/codedway-phase032-desktop-dark.png`, `outputs/codedway-phase032-mobile-light.png`, `outputs/codedway-phase032-mobile-dark.png`, `outputs/codedway-phase032-mega-menu.png`, and `outputs/codedway-phase032-mobile-navigation.png`.

### Remaining Visual Notes

- The approved hero remains intentionally prominent on mobile; later reductions should not alter it without a new hero review.
- Withheld work, testimonial, insights, and careers modules still require verified content before they can become credibility sections or public routes.
- Phase 03.2 is complete. Do not begin CMS CRUD, new public pages, or deployment without an explicitly approved next phase.

## Phase 04 Services, Portfolio & Testimonials CMS — 2026-10-27

### Implementation

- Added Payload collections for Services, Projects/Case Studies, and Testimonials with draft/published versions, ordered/featured fields, authenticated CRUD/version access, published-only anonymous reads, and unique normalized service/project slugs.
- Services include category, summary/description, capabilities, deliverables, optional technologies, FAQs, approved media metadata, and SEO fields. Projects include scope, permission-gated client identity, verified outcomes with private evidence, related services, approved media metadata, SEO, and explicit publication approval. Testimonials require exact-quote publication approval and may reference a project and one approved image.
- Publication hooks reject unapproved testimonials, unapproved case studies, unverified outcomes, unpermitted client identities, and media lacking confirmed publication rights. Internal approval/evidence fields remain admin-only.
- Added cached server-only public query helpers with `overrideAccess: false`, `draft: false`, explicit published filters, minimal relationship depth, and tag/path revalidation after CMS writes/deletes.
- Added responsive server-rendered `/services`, `/services/[slug]`, `/work`, and `/work/[slug]` routes with honest empty states, canonical metadata, conservative Service/CreativeWork and visible FAQ structured data, and themed no-index 404 handling.
- Published Services now populate the existing accessible mega-menu; when empty, Services is a normal listing link. Work remains absent from navigation and sitemap until a published case study exists. Featured published Projects and Testimonials feed the existing withheld homepage proof sections without changing homepage styling.
- Optional media is represented as validated HTTPS asset metadata with dimensions, alt text, and rights approval. No local upload collection or non-durable Vercel filesystem storage was introduced; Vercel Blob remains deferred.
- Added version-controlled migration `20261026_174244_phase04_content`; the original migration remains unchanged. Development had briefly auto-pushed the empty Phase 04 tables, so the empty schema only was verified, removed, and recreated through the official migration. Existing Users/admin data was preserved.

### Validation

| Check | Status | Evidence |
| --- | --- | --- |
| Development migration | Passed | `20261025_125551_initial` is batch 1 and `20261026_174244_phase04_content` is batch 2; both report ran yes. All Phase 04 tables, slug indexes, and lock-document relationships are present. |
| Authenticated CRUD | Passed | Transient Development-only drafts were created, updated, read, and deleted for all three collections using the existing administrator identity. All test records were removed; collections returned to zero records. |
| Access control | Passed | Anonymous create/update/delete/version reads were rejected. Anonymous normal and `draft=true` reads returned no draft documents. Public Local API calls enforce access rather than using Payload's default override. |
| Publication safeguards | Passed | Duplicate normalized slugs, unapproved project publication, and unapproved testimonial publication were rejected. No QA record was published. |
| Relation deletion | Passed | Deleting a related Service cleared the Project join row; deleting a referenced Project set the Testimonial relation to null. Transient drafts were removed afterward. |
| Public routes / 404 | Passed | Empty Services and Work listings render honest one-H1 states; missing detail slugs render the themed 404 with `noindex`. |
| Navigation / sitemap | Passed | Services links to `/services` while empty; Work is hidden. Sitemap includes `/services` and excludes `/work` while no published case study exists. |
| Responsive / themes | Passed | Browser checks at 1440, 768, 390, and 320 widths found no horizontal overflow. Light persisted after reload, System resolved to the OS dark preference, and the mobile drawer retained scroll lock and Escape focus restoration. |
| Browser console | Passed | No browser warnings or errors on the public routes or Payload login screen. |
| Payload admin shell | Partial | `/admin` securely renders the login screen and the existing administrator was used for authenticated Local API CRUD. Collection screens were not rechecked in-browser because no authenticated browser session or password was available. |
| `pnpm typecheck` | Passed | Strict TypeScript completed without errors. |
| `pnpm lint` | Passed | ESLint completed without warnings or errors. |
| `pnpm build` | Passed | Next.js production build retained `/`, Payload admin/API, robots, sitemap, static Services/Work listings, and dynamic detail routes. |

### Blockers and Readiness

- No authentic approved Service, Case Study, or Testimonial records exist. Content-rich public flow verification and requested public screenshots remain blocked; no fake records or screenshots were created.
- Durable CMS uploads remain blocked until an explicitly approved Vercel Blob/Media phase. Current media metadata must reference only stable, permissioned HTTPS assets.
- Authenticated browser verification of the new admin collection screens requires the user to sign in at `/admin`; credentials were not requested, exposed, or bypassed.
- Production was not changed or deployed. Phase 04 is ready for authentic content entry in Development and later editorial approval; do not begin another phase without explicit scope.

## Phase 04.1 Authenticated CMS QA — 2026-10-27

### Verification Results

| Check | Status | Evidence |
| --- | --- | --- |
| Secure browser authentication | Blocked | No development admin credential variables are configured in the project or process environment, the in-app browser has no authenticated Payload session, and its login fields contain no saved autofill values. Credentials were not requested, printed, stored, or bypassed. |
| Login / logout | Blocked | `/admin` and protected collection routes redirect to the Payload login screen; completing login and logout requires a secure Development administrator session. |
| Services lifecycle | Blocked | Browser create/edit/draft/publish/unpublish/delete, required-field validation, and unique-slug validation require the authenticated session. |
| Projects and relations | Blocked | Authenticated CRUD, publication safeguards, and relationship UI behavior could not be re-exercised in-browser. |
| Testimonials approval | Blocked | Authenticated CRUD and approval workflow could not be re-exercised in-browser. |
| Anonymous access control | Passed | Unauthenticated create requests and version reads for Services, Projects, and Testimonials each returned HTTP 403. |
| Draft isolation | Passed (empty state) | Anonymous `draft=true` REST queries returned zero records for all three collections. A populated draft-isolation regression remains part of the blocked authenticated lifecycle. |
| Public rendering | Passed (empty state) | `/services` and `/work` render their intentional empty states with one H1, no horizontal overflow in the available browser viewport, and no console warnings or errors. |
| Revalidation / dynamic navigation | Blocked | Publication-driven cache and navigation changes require a disposable authenticated publish/unpublish cycle. Empty-state navigation remains correct and exposes no Work link. |
| Public themes / responsive shell | Passed (available viewport) | Light, Dark, and System selection worked; Dark persisted across reload, System resolved to the OS dark preference, and the 855px public viewport had equal client/scroll widths with no console issues. |
| Payload login shell | Passed | The 870px login view rendered without horizontal overflow, framework overlay, or console warnings/errors. Authenticated admin responsiveness remains blocked. |
| Development migrations | Passed | `20261025_125551_initial` remains batch 1 and `20261026_174244_phase04_content` remains batch 2; both report ran yes. |
| `pnpm typecheck` | Passed | Strict TypeScript completed without errors. |
| `pnpm lint` | Passed | ESLint completed without warnings or errors. |
| `pnpm build` | Passed | Next.js production build completed and retained the public, Payload admin/API, robots, sitemap, Services, and Work routes. |

### Cleanup, Blocker, and Readiness

- No disposable QA record was created because authentication was unavailable. Services, Projects, and Testimonials remain at zero public records, so no cleanup or data rollback was needed.
- No Production resource, database data, environment variable, credential, or deployment setting was changed.
- Required manual action: sign in to `http://localhost:3000/admin` in the Codex in-app browser with the existing Development-only administrator, without sharing the password in chat, and leave that browser session authenticated before rerunning Phase 04.1.
- No implementation bug was confirmed and no application code was changed.
- Phase 05 is not ready: the mandatory authenticated CRUD, validation, relation, approval, publication, cache-revalidation, dynamic-navigation, logout, and authenticated responsive-admin checks must pass first.

## Phase 04.1 Final QA Attempt — 2026-10-27

- **Result: Blocked.** The user reported a manual Development login, but the browser automation inventory contained no reusable tab. A newly opened Codex in-app browser tab briefly rendered the dashboard shell and then redirected to `/admin/login`; the final URL was the login route and no authenticated collection UI was accessible.
- Credentials were not requested, printed, stored, inferred, or bypassed. No Production resource or setting was accessed.
- The required browser E2E lifecycle remains unverified: Services CRUD/draft/publish/unpublish/delete; Projects CRUD/relations/publication; Testimonials CRUD/approval; required-field and duplicate-slug validation; populated draft/public permission isolation; publication cache revalidation; dynamic navigation/sitemap changes; and logout/protected-route behavior.
- No disposable QA records were created, so no record cleanup was required and the Development collections remain unchanged.
- No implementation defect was confirmed and no application code was changed.
- `pnpm typecheck`, `pnpm lint`, and `pnpm build` passed. The production build retained `/`, `/admin/[[...segments]]`, `/api/[...slug]`, robots, sitemap, Services, and Work routes.
- This in-app-browser handoff is superseded by the reproducible headed Playwright workflow documented below. Phase 05 remains blocked until that authenticated suite completes and all disposable records are removed.

## Phase 04.1 Reproducible Playwright QA — 2026-10-28

### Implementation

- Added the direct, pinned `@playwright/test` `1.64.1` development dependency and reusable commands: `pnpm test:e2e:pin-db`, `pnpm test:e2e:auth`, `pnpm test:e2e`, and `pnpm test:e2e:cms`.
- Added a headed authentication setup that waits for a human-completed Payload login, verifies authenticated collection navigation, writes storage state atomically to ignored local storage, and applies restrictive permissions where supported. Credentials and storage-state contents are never read, printed, attached, or documented.
- Added fail-closed environment guards: browser traffic is restricted to `http://localhost:3000`; the effective PostgreSQL connection must be TLS-enabled Neon; Production indicators are rejected; and the connection identity must match an ignored, password-free Development database fingerprint.
- Added a single-worker CMS lifecycle suite using Payload's stable field/action locators. It covers authentication, anonymous denial, Services validation/draft/publish/edit/duplicate/unpublish/delete, Projects relations/approval/publication, Testimonials approval/publication, public visibility/404s, cache revalidation, navigation, sitemap changes, logout, and protected-route redirects.
- Every generated record uses a unique `QA E2E` prefix. IDs are retained after save, normal deletion is exercised through the admin UI, and an authenticated `finally` cleanup verifies the exact QA identity before reverse-order deletion.
- Screenshots, traces, videos, page snapshots, and persistent Playwright output are disabled or confined to ignored local storage so admin identity and session material do not enter source control or project memory.
- Added `docs/E2E_TESTING.md` with the authentication renewal, database pinning, execution, cleanup, and future-CMS extension workflow. Added `playwright/.auth/`, Playwright reports, and test results to `.gitignore`.

### Validation

| Check | Status | Evidence |
| --- | --- | --- |
| Development database pin | Passed | The current verified Development connection identity was saved as an ignored password-free fingerprint; no connection value was printed. |
| Production database rejection | Passed | A synthetic Production-like PostgreSQL override was rejected during Playwright configuration before a server or browser started. |
| Test discovery | Passed | Playwright lists the focused CMS lifecycle test under the `cms` project. |
| Headed auth setup | Blocked | The dedicated Google Chrome for Testing window remained on Payload login and no human sign-in completed. No `admin.json` state was written. An initial redirect-race defect in the setup was confirmed and fixed so it now waits for authenticated dashboard content rather than the transient `/admin` shell. |
| Authenticated CMS E2E | Not run | `pnpm test:e2e` failed closed before mutation with `Authenticated state is missing. Run pnpm test:e2e:auth.` No CRUD assertion is recorded as passed. |
| QA data cleanup | Passed / no-op | Authentication never completed, so no QA record was created and no Development data required deletion. Production remained untouched. |
| `pnpm typecheck` | Passed | Strict TypeScript completed without errors. |
| `pnpm lint` | Passed | ESLint completed without warnings or errors. |
| `pnpm build` | Passed | Next.js production build retained all public, Payload admin/API, robots, sitemap, Services, and Work routes. |

### Remaining Actions and Readiness

- Run `pnpm test:e2e:auth`, complete the Development administrator login in the exact **Google Chrome for Testing** window, and allow the command to finish successfully before running `pnpm test:e2e`.
- The current Codex shell reports Node.js `22.18.0` and pnpm `11.25.0`, below the approved project pins (`^22.23.4 || >=24.22.1` and `11.28.8`). Use the pinned runtime for the final authenticated execution.
- Phase 05 is not ready. The permanent infrastructure is in place, but the actual authenticated CRUD, approval, publication, revalidation, logout, and cleanup suite remains unexecuted.

## Phase 04.1 Automatic QA Attempt — 2026-10-28

- Local readiness was verified: Playwright `1.64.1` is installed, the Development database fingerprint exists, `pnpm dev` served the homepage from `http://localhost:3000`, and no Production target was accessed. The active shell remains below the approved runtime pins at Node.js `22.18.0` and pnpm `11.25.0`.
- No Development administrator credential variables were present in `.env.local` or the process environment, and no matching Windows credential-manager target was available. No credential value, token, or storage state was read or logged.
- `pnpm test:e2e:auth` opened the dedicated headed Chrome for Testing window and waited nine minutes. Human authentication did not complete, so the setup timed out and did not create `playwright/.auth/admin.json`.
- `pnpm test:e2e` then failed closed before any mutation with `Authenticated state is missing. Run pnpm test:e2e:auth.` Consequently, authenticated Services, Projects, and Testimonials lifecycle assertions remain blocked and are not recorded as passed.
- No disposable QA record was created; cleanup was a no-op and legitimate Development data remained untouched. No application defect was confirmed and no code fix was made.
- `pnpm typecheck`, `pnpm lint`, and `pnpm build` passed. The production build retained the public site, Payload admin/API, robots, sitemap, Services, and Work routes.
- Required human action: rerun `pnpm test:e2e:auth` and complete the Development administrator login in the exact Chrome for Testing window before its timeout, then run `pnpm test:e2e`. Phase 05 remains blocked until that authenticated suite and cleanup complete successfully.

## Phase 04.1 Authenticated Playwright QA Complete — 2026-10-29

### Verified Results

- `pnpm test:e2e:auth` completed in the dedicated headed Chrome for Testing browser and saved a reusable ignored Development session. Credentials, cookie values, and storage-state contents were not printed, committed, or documented.
- The Development database fingerprint guard passed and all browser traffic remained restricted to `http://localhost:3000`. The ignored local `SITE_URL` was corrected from the public production origin to localhost so Payload CSRF protection permits Development admin writes; no Vercel or Production setting changed.
- `pnpm test:e2e` passed both tests in 2.4 minutes: the authenticated CMS lifecycle plus public theme/responsive/metadata coverage.
- Services passed required-field rejection, draft isolation, publish, edit, duplicate-slug rejection, public detail rendering, dynamic mega-menu content, sitemap updates, unpublish, 404, and deletion.
- Projects passed draft isolation, Service relationship selection, publication-approval rejection, approval/publish, public detail rendering, dynamic Work navigation, sitemap updates, unpublish, 404, and deletion.
- Testimonials passed draft isolation, publication-approval rejection, approved publication, verified homepage rendering, unpublish, and deletion.
- Anonymous collection writes and version reads returned 403. Protected admin routes rendered Payload login in a clean browser context. The logout endpoint was exercised in a real browser, cleared authentication, redirected to `/admin/login`, and was followed by secure regeneration of the reusable QA state.
- Cache revalidation was verified by polling server-rendered homepage, detail, navigation, and sitemap output after publish/edit/unpublish. Public Light/Dark/System persistence, theme-color metadata, desktop/mobile navigation, 390px overflow, canonical metadata, Organization JSON-LD, and authenticated 390px admin layout passed.

### Confirmed Fixes and Cleanup

- Corrected Playwright harness defects found by real execution: explicitly empty anonymous storage state, Payload's current validation response assertions, accessible array-row locators, post-draft URL synchronization, authenticated cleanup with a local Origin header, cache-revalidation polling, non-exact composite accessible names, and a realistic eight-minute lifecycle timeout.
- No Phase 04 application collection/security defect was found. The only runtime configuration defect was the ignored local `SITE_URL` origin mismatch; Production remained untouched.
- The passing lifecycle removed its QA records in reverse dependency order. A guarded sweep found and deleted six `QA E2E ` records left by earlier interrupted harness runs; zero deletions failed and no non-QA record was targeted.
- `pnpm typecheck`, `pnpm lint`, and `pnpm build` passed. The final build retained all public, Payload admin/API, robots, sitemap, Services, and Work routes.

### Readiness

- Phase 04.1 is complete and Phase 05 is functionally ready when explicitly authorized. No CMS QA blocker remains.
- Toolchain alignment remains recommended before the next phase: the active shell reports Node.js `22.18.0` and pnpm `11.25.0`, below the approved project pins (`^22.23.4 || >=24.22.1` and `11.28.8`).

## Phase 05 Blogs, Careers, SMTP Applications & Media References — 2026-10-30

### Implementation

- Aligned the active toolchain to Node.js `22.23.4` and pnpm `11.28.8`. Added only `@payloadcms/richtext-lexical` `3.92.0` and Nodemailer `10.3.0`.
- Added versioned Payload `articles` and `jobs` collections with unique normalized slugs, drafts/versions, authenticated mutation/version access, published-only anonymous reads, SEO fields, publication safeguards, cache revalidation, and generated Payload types/import map.
- Added premium server-rendered `/insights`, `/insights/[slug]`, `/careers`, and `/careers/[slug]` routes with category filtering, pagination, related articles, closed-role states, canonical metadata, conservative `BlogPosting`/`JobPosting` structured data, dynamic sitemap entries, 404 behavior, and homepage/navigation feeds.
- Added an accessible public application form and server-only `/api/careers/apply` route. Applications are delivered by SMTP only; no Applications collection, applicant database, upload storage, filesystem persistence, or CRM dashboard exists.
- SMTP uses a verified configured From identity and applicant Reply-To, text and HTML alternatives, bounded TLS/STARTTLS timeouts, awaited acceptance, and sanitized operational errors. PDF/DOCX CVs are limited to 3 MB and validated by extension, MIME, and signature/OOXML structure before in-memory attachment.
- Added same-origin/CSRF checks, input normalization and bounds, LinkedIn/email validation, consent, honeypot, HMAC-keyed bounded in-memory rate limiting, job publication/open/deadline checks, and no applicant-data logging. Rate limiting is per application instance and remains best-effort on serverless infrastructure.
- Extended approved media references to version-controlled root-relative AVIF/GIF/JPEG/PNG/SVG/WebP assets or stable HTTPS references with required alt text, dimensions, and publication-rights confirmation. Added `/public/brand/editorial-grid.svg`; no Blob, S3, Media upload collection, or arbitrary persistent upload was introduced.
- Added focused reusable Playwright coverage and `pnpm test:e2e:phase05`. The localhost-only JSON mail transport prevents external delivery; a pure message test verifies subject, verified From, applicant Reply-To, recipient, text/HTML bodies, and exact attachment bytes.

### Database and Validation

| Check | Status | Evidence |
| --- | --- | --- |
| Development safety | Passed | Playwright accepted only the pinned Neon Development fingerprint and localhost origin; Production was never accessed. |
| Migration | Passed | `20261029_104619` is version controlled and ran as batch 3 after confirming the dynamically pushed Phase 05 tables contained zero records; prior migrations/admin data were preserved. |
| Articles CRUD | Passed | Browser create, required-field rejection, draft isolation, media rights/path/alt validation, publish, edit, duplicate slug rejection, related content, unpublish, 404, and delete passed. |
| Jobs CRUD | Passed | Browser create, draft isolation, open publish, duplicate slug rejection, public render, close, expired deadline denial, reopen, unpublish, and delete passed. |
| SMTP/application | Passed (mock) | Valid PDF and DOCX reached Nodemailer's localhost JSON transport; missing/invalid/oversized files, cross-origin, honeypot, simulated SMTP failure, rate limiting, closed/expired jobs, and absence of an Applications API were verified. |
| Real external delivery | Not run | No approved Production SMTP delivery test or designated external test inbox was authorized. SMTP acceptance does not prove inbox delivery. |
| SEO / AEO / GEO | Passed | Canonicals, public metadata, `BlogPosting`, conditional `JobPosting`, sitemap publish/unpublish changes, crawlable server content, categories, related articles, and homepage/navigation revalidation passed. |
| Responsive / themes | Passed | 320, 390, 768, and 1440 widths, Light/Dark/System persistence, reduced motion, keyboard form order, and horizontal overflow checks passed without browser console errors. |
| Full E2E | Passed | `pnpm test:e2e`: 4 tests passed in 5.1 minutes, including all Phase 04 regression tests, Phase 05 lifecycle, and SMTP message construction. |
| `pnpm typecheck` | Passed | Strict TypeScript completed without errors. |
| `pnpm lint` | Passed | ESLint completed without errors. |
| `pnpm build` | Passed | Next.js production build retained public, Payload admin/API, application API, robots, sitemap, Services/Work, Insights, and Careers routes. |
| QA cleanup | Passed | Current lifecycle removed three QA records; guarded sweeps removed interrupted-run records and verified no QA-prefixed Phase 05 records remained. |

### Configuration and Readiness

- Required server-only values: `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`, and `CAREERS_NOTIFICATION_EMAIL`. Names are documented in `.env.example`; values remain uncommitted and unprinted.
- Arbitrary admin uploads remain intentionally unavailable until a separately approved durable Media/Vercel Blob phase. Referenced external images still require a stable permissioned HTTPS origin and confirmed rights.
- Production remains untouched and no external email was sent. Phase 05 is complete and ready for authentic editorial/job content plus authorized SMTP configuration; Phase 06 may begin only when explicitly scoped.

## Phase 06 V1 Completion, SEO/AEO/GEO, Performance & Security — 2026-11-01

### Completed V1 Scope

- Added `/about`, `/contact`, `/privacy`, and `/terms` using approved company positioning only. Privacy and Terms are visibly marked as drafts and remain noindex pending legal/company approval.
- Added a functional accessible contact form, same-origin `/api/contact` boundary, and private Payload `inquiries` collection with admin-only direct CRUD, necessary contact fields, consent record, submission time, and new/in-progress/resolved status.
- Contact submissions enforce bounded normalized fields, email validation, consent, honeypot, HMAC-keyed best-effort rate limiting, sanitized errors, and no personal-data logging. Anonymous direct Inquiry reads/writes remain forbidden.
- Added migration `20261030_111822_phase06_v1_inquiries` as Development batch 4, updated generated Payload types, wired public navigation/footer/CTAs, and added focused authenticated Playwright coverage.
- Added route-specific social metadata, branded icon/Open Graph image, self-canonical pagination, noindex category filters, correct closed-job sitemap discovery, no inherited home canonical on dynamic 404s, public error UI, skip navigation, and explicit form error associations.
- Added baseline response headers, Production database TLS validation, Next.js `16.4.1`, and tested pnpm overrides for patched DOMPurify, esbuild, GraphQL Scalars, and Happy DOM releases.

### Verification Evidence

| Check | Status | Evidence |
| --- | --- | --- |
| V1 routes | Passed | Home, Services/detail, Work/detail, Insights/detail, Careers/detail, About, Contact, Privacy, Terms, themed 404, and public error handling build and render. |
| Inquiry lifecycle | Passed | Browser validation, public submission, authenticated admin read/status update/delete, anonymous denial, honeypot, rate limit, and reverse cleanup passed. |
| SEO/AEO/GEO | Passed with legal blocker | Unique metadata/canonicals, branded social metadata, robots, published-only sitemap, structured data, heading hierarchy, internal links, and draft isolation passed. Draft legal pages intentionally remain noindex. |
| Accessibility/HCI | Passed | Lighthouse Accessibility 100 mobile/desktop; skip link, associated form errors, keyboard flows, themes, responsive navigation, reduced motion, touch targets, and overflow passed. |
| Lighthouse mobile | Passed (warm lab) | Performance 99, Accessibility 100, Best Practices 100, SEO 66; FCP/LCP 0.92s, CLS 0, TBT 113ms, Speed Index 0.96s. Development SEO is intentionally reduced by noindex. |
| Lighthouse desktop | Passed (lab) | Performance 100, Accessibility 100, Best Practices 100, SEO 66; FCP/LCP 0.27s, CLS 0, TBT 14ms, Speed Index 0.52s. |
| INP | Unverified | No real-user field data exists; TBT is reported only as a lab interaction proxy. |
| Dependency audit | Passed with accepted residual | Critical/high/moderate advisories reduced to zero. One low-severity `deepmerge` advisory remains in Payload transitive dependencies with no published patched version. |
| Full E2E | Passed | `pnpm test:e2e`: 5 tests passed in 5.5 minutes, covering all prior CMS regressions plus Phase 06. |
| Static validation | Passed | `pnpm typecheck`, `pnpm lint`, and `pnpm build` passed on Node.js `22.23.4` and pnpm `11.28.8`. |
| QA cleanup | Passed | Current suites cleaned their records; a guarded exact-prefix sweep removed four records from earlier interrupted runs, and all six CMS collections now contain zero `QA E2E` records. |

### Remaining Launch Blockers

- Legal/company approval is required for the Privacy notice and Terms, including controller/company identity, retention schedule, rights/contact procedure, governing terms, jurisdiction, and registration details. Keep both pages visibly draft and noindex until approved.
- Real external SMTP delivery remains unverified: the Development SMTP variables are not configured, and no explicitly authorized designated test inbox was provided. SMTP acceptance would not prove final inbox delivery.
- Neon backup/PITR retention and a recovery/restore runbook were not verifiable from repository evidence. Confirm the Development/Production recovery policy and document a restore drill before launch without changing Production during this phase.
- The low-severity unpatched Payload `deepmerge` transitive advisory remains tracked. Reassess when Payload publishes an upstream fix.
- Production was not deployed or modified. Phase 07 launch readiness is conditional on the legal, recovery, environment, authentic-content, and authorized deployment checks above.

## Phase 06.1 Pre-launch Readiness — 2026-11-01

### Verified Results

- Repeated Lighthouse 13.6 mobile audits used fresh browser profiles and the same local production build. A cold server scored 87 (LCP 1.548s, TBT 246ms, CLS 0, document TTFB 3.937s); two warm runs scored 94 and 92 (LCP 1.463–1.466s, TBT 284–338ms, CLS approximately 0, TTFB 9–10ms). The earlier Phase 06 single warm score was 99 under a different warmed run. No field Core Web Vitals or INP claim is made.
- Cold latency is dominated by Payload, Neon, and ISR/cache initialization. Fonts passed, total local WOFF2 transfer was 65.5KB, no images loaded, and no non-composited animation failure was found. Because no measured low-risk application change addressed the cold database initialization, the UI and motion code were not altered speculatively.
- Vercel project `codedway` is linked to available Neon resource `neon-apricot-pendant`. Development and Production Marketplace variables identify the same Neon project/connection identity, so database isolation is not established. Actual plan, branch inventory, retention window, and snapshots remain unverified due Marketplace access returning 403; no restore drill or resource mutation occurred. See `docs/DATABASE_RECOVERY.md`.
- Local Development has valid server-only core configuration and all four migrations report ran. Vercel has `DATABASE_URI`, `PAYLOAD_SECRET`, and `SITE_URL` only for Development, not Preview or Production. Phase 06.2 subsequently approved the unset framework-default Build Command and prohibited build-time migrations.
- The final domain is available at `https://www.codedway.com`, with the apex redirecting to `www`; future Production `SITE_URL` must use that HTTPS origin. Canonical/indexing behavior cannot be Production-verified until the Production variables and deployment configuration exist.
- SMTP variables are absent locally and on Vercel, so no real email was sent. Static implementation review confirmed verified From, applicant Reply-To, text/HTML alternatives, attachment bytes, TLS/STARTTLS, bounded timeouts, acceptance checks, sanitized errors, and no applicant/CV persistence. Real inbox delivery remains unverified.
- Development contains zero Services, Projects, Testimonials, Articles, Jobs, and Inquiries. `docs/LAUNCH_CONTENT_CHECKLIST.md` records the authentic content, ownership, rights, SEO, mailbox, legal, and approval gates. Empty Insights now emits `noindex, follow` and is omitted from the sitemap; it returns to the sitemap when published articles exist.
- Privacy and Terms remain visibly draft, noindex, and absent from the sitemap pending human legal approval. The bootstrap administrator credential must be rotated before launch and prior sessions invalidated.
- Payload collection access remains fail-closed: CMS writes/version reads require authentication, public content reads are published-only, and Inquiries are administrator-only. Form boundaries retain origin, honeypot, validation, HMAC-keyed in-memory rate limits, and PII-safe logging.
- Operations blockers: add Production firewall/rate-rule coverage or formally accept per-instance rate-limit reset behavior; configure a safe Payload email adapter or restrict password-reset email so reset material is not written through the console fallback; stage and test CSP before enforcement; add Production uptime, 5xx/latency/function, form 429/503, SMTP-code, Neon, and migration alerts without logging bodies or secrets.
- Migration deployment must start from a verified Neon restore point/branch, favor additive migrations, and validate rollback on an isolated branch. Vercel deployment rollback alone cannot undo PostgreSQL changes. The single low-severity unpatched Payload `deepmerge` advisory remains tracked.

### Validation and Readiness

| Check | Status | Evidence |
| --- | --- | --- |
| Typecheck | Passed | `pnpm typecheck` completed without errors. |
| Lint | Passed | `pnpm lint` completed without warnings or errors. |
| Production build | Passed | `pnpm build` completed on Next.js `16.4.1`; all expected public, admin, API, robots, and sitemap routes remain present. |
| Development migrations | Passed | Batches 1–4 report `Ran: Yes`; no migration was applied during this phase. |
| Insights empty-state SEO | Passed | Production server returned HTTP 200 with `noindex, follow`; `/sitemap.xml` omitted `/insights` while no Articles exist. |
| Playwright regression | Blocked | `pnpm test:e2e` ran all five tests: the SMTP message test passed, while four authenticated suites failed before mutation because the ignored saved administrator state expired. Rerun `pnpm test:e2e:auth`, complete Development login in the headed browser, then rerun `pnpm test:e2e`. |
| QA cleanup | Passed / no-op | Authentication failed before records were created; all six application collections were verified at zero records after the run. |

### Phase 07 Gate

- **NOT READY.** Before Phase 07, separate Production from Development at the Neon branch/database/role level; verify the actual plan/retention and complete an approved isolated recovery drill; configure environment-scoped runtime variables while retaining Vercel defaults; approve legal text and authentic content; configure and authorize SMTP delivery testing; rotate the administrator credential; and address the email-adapter and rate-limit operational controls.
- Production resources and deployments were not modified.

## Phase 06.2 Pre-launch Fixes — 2026-11-01

### Isolation and Runtime Safeguards

- The active Development connection reports Neon project `calm-dream-53664510`, branch ID `br-orange-bird-b8gmgrp8`, endpoint ID `ep-small-pine-b8ht9les`, database `neondb`, and role `neondb_owner`. SQL does not expose the branch name; a Neon resource owner must map the ID to its console name. No credential value was printed.
- Vercel resource `neon-apricot-pendant` remains linked and available to project `codedway`. Marketplace variables are scoped to Development and Production and still identify one connection identity. Application variables `DATABASE_URI`, `PAYLOAD_SECRET`, and `SITE_URL` exist only in Development; Preview and Production are unconfigured. All seven SMTP variables are absent.
- Added required Vercel runtime binding: `DATABASE_ENVIRONMENT` must match `VERCEL_ENV`, and `DATABASE_ENDPOINT_ID` must match the endpoint encoded by `DATABASE_URI`. Existing scopes do not yet define these names, so Vercel builds fail closed until an approved environment assignment is configured.
- Added `config/assert-development-database.mjs` before all write-capable migration scripts. It rejects Preview/Production markers, non-local `SITE_URL`, non-Neon or non-TLS connections, and any connection not matching the ignored pinned Development fingerprint. A synthetic Production marker was rejected; the confirmed Development fingerprint passed.
- `pnpm ci` is now a build-only alias. Vercel retains framework-default Next.js install/build detection, and migrations never run from the Build Command. No Production/Preview variable, deployment, branch, database, or paid resource was changed.
- Proposed assignments are recorded in `docs/DATABASE_RECOVERY.md`: preserve the current Development branch and records; use an independent synthetic-data Preview branch; use a clean Production branch/database or separate project with no cloned Development administrators or QA data. Provisioning and any displayed cost require explicit owner approval.

### Recovery, SMTP, Content, and Operations

- Actual Neon plan, branch name/inventory, configured PITR window, earliest restorable timestamp, and snapshot policy remain blocked by Marketplace configuration access (`403`) and unavailable Neon owner/API access. No restore drill was attempted. A resource owner must verify these facts and approve an isolated disposable-branch drill before launch.
- SMTP implementation and the localhost JSON transport passed. Real delivery remains blocked until Development receives `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`, and `CAREERS_NOTIFICATION_EMAIL`, plus explicit authorization and a designated recipient for one synthetic attachment test.
- Development still contains zero authentic Services, Projects, Testimonials, Articles, Jobs, and Inquiries after QA cleanup. The launch checklist remains `docs/LAUNCH_CONTENT_CHECKLIST.md`; no content was fabricated or published.
- Privacy and Terms remain draft/noindex and require human legal approval. Rotate the sole administrator credential before launch and invalidate prior sessions. The Payload console email fallback, Production rate-limit/firewall coverage, monitoring, and CSP rollout remain operational gates.

### Validation

| Check | Status | Evidence |
| --- | --- | --- |
| Headed administrator authentication | Passed | Human login completed twice; final state was captured after the final build without exposing credentials or token contents. |
| Full Playwright regression | Passed | `pnpm test:e2e`: all 5 tests passed in 6.3 minutes against localhost and the pinned Development database. |
| QA cleanup | Passed | Services, Projects, Testimonials, Articles, Jobs, and Inquiries each returned zero records after the suite. |
| Migration status | Passed | All four Development migrations remain `Ran: Yes`; no migration was applied. |
| Typecheck / lint / build | Passed | `pnpm typecheck`, `pnpm lint`, and `pnpm build` completed successfully on the approved toolchain. |

### Phase 07 Gate

- **BLOCKED.** Approval is required before any Neon/Vercel provisioning or Production configuration. Phase 07 additionally requires verified plan/PITR facts and recovery drill, isolated environment assignments, SMTP delivery verification, administrator rotation, authentic launch content, legal approval, and the remaining Production operations controls.

## Phase 06.3 V1 Functional Completion — 2026-11-02

### Completed and Corrected

- Audited all implemented public routes, CMS collections, navigation, forms, empty states, metadata, sitemap behavior, themes, and responsive layouts without changing the approved design or architecture.
- Replaced the contact endpoint's advisory-only `Content-Length` check with a streamed 32 KiB JSON reader. Missing, invalid, chunked, and oversized request bodies now fail safely without unbounded buffering or creating an Inquiry.
- Added publication integrity for case-study relationships: a Project cannot publish while any related Service is a draft, and a Service referenced by a published Project cannot be unpublished or deleted.
- Removed the public layout's homepage canonical fallback. Valid routes retain their own canonicals; missing dynamic Service, Project, Article, and Job routes now return the themed noindex 404 without an incorrect homepage canonical.
- Hardened authenticated E2E record tracking and cleanup. Draft IDs are taken from Payload mutation responses, draft cleanup is explicit, deletion must reach 404, and no legitimate record is selected by cleanup.
- No schema change or migration was required. Production, Vercel, Neon resources, and external SMTP were not accessed or modified.

### Verification Evidence

| Check | Status | Evidence |
| --- | --- | --- |
| Public route audit | Passed | Home, Services, Work, Insights, Careers, About, Contact, Privacy, and Terms returned 200 with one H1; deliberate missing dynamic routes returned 404/noindex without a canonical. No broken internal links or browser console errors were found. |
| Responsive/theme audit | Passed | 320, 390, 768, and 1440 widths had no horizontal overflow. Light/Dark/System, navigation, focus behavior, reduced motion, and intentional section contrast remained intact. |
| Full authenticated E2E | Passed | `pnpm test:e2e`: all 5 tests passed in 6.0 minutes, covering CMS lifecycles, relations, publication safeguards, public revalidation, inquiries, SMTP mock delivery/security, metadata, themes, responsive behavior, and anonymous denial. |
| Focused CMS rerun | Passed | `pnpm test:e2e:cms`: both tests passed after cleanup hardening; the final post-run audit found Services, Projects, Testimonials, Articles, Jobs, and Inquiries all at zero records and zero `QA E2E` residue. |
| Typecheck / lint | Passed | `pnpm typecheck` and `pnpm lint` completed without errors or warnings after the final test changes. |
| Production build | Passed | `pnpm build` completed on Next.js `16.4.1` after all production-code fixes and retained every expected public, admin, API, robots, and sitemap route. |
| Screenshots | Passed | Full-page Desktop Light/Dark and Mobile Light/Dark captures report visible reveal content, no overflow, and no console errors under `C:\\Users\\dell\\AppData\\Local\\Temp\\codedway-phase063`. |

### Remaining External and Content Requirements

- Development currently has no authentic Services, Projects, Testimonials, Articles, or Jobs, so their verified empty states remain visible and proof-dependent homepage sections stay withheld. Populate only approved real content and media rights before launch.
- Real SMTP delivery, Production database isolation, Neon recovery/PITR, Production environment binding, administrator rotation, legal approval for Privacy/Terms, monitoring, rate-limit operations, and live deployment remain separate launch tasks and are not verified here.
- No unresolved V1 application defect was found after the final regression and cleanup audit. V1 is functionally complete in the approved Development environment; Phase 07 remains blocked by the external launch gates above.

## Phase 06.4 Authentic Content, SEO & Final Visual QA — 2026-11-02

### Development Content Prepared

- Added four authenticated Development CMS drafts, all unpublished: Product Strategy & Discovery, Product Experience Design, Product Engineering, and Content Platforms & Systems. Each contains buyer-fit context, capabilities, deliverables, cautious technology references where demonstrated, FAQs, ordering, and bounded SEO metadata.
- Added three original unpublished Article drafts: “Define the product problem before choosing the software,” “Accessibility, performance and maintainability belong in the same conversation,” and “When structured content needs more than a static website.” Author, publication date, media, and featured status remain unset pending editorial approval.
- The four-service taxonomy is the only hierarchy supported by approved repository decisions. Mobile App Development, AI & Business Automation, E-commerce Development, Staff Augmentation, broad Custom Software Development, and a separate Website Development claim remain unapproved and were not created.
- Homepage, About, Contact, Services, Work, Insights, Careers, FAQ, and CTA copy were reviewed. Existing public language remains intentionally cautious; it was not strengthened with unsupported company history, team facts, delivery claims, proof, or results.
- `docs/LAUNCH_CONTENT_CHECKLIST.md` now records content-owner approval, internal-link, service-scope, and editorial gates. Draft Services should link to Contact and published peer Services only after approval; draft Articles should link to relevant published Services and genuinely related Articles only after publication.

### SEO / AEO / GEO Corrections

- Empty Work and Careers listings now emit `noindex, follow` until genuine published records exist, matching the existing empty-Insights policy while retaining accessible empty states.
- Out-of-range Insights pagination now resolves to the themed 404 instead of creating unlimited thin self-canonical pages.
- Root-relative Article images are resolved to absolute validated-site URLs in `BlogPosting` structured data.
- Removed `hello@codedway.com` from Organization structured data because mailbox ownership and monitoring remain unverified. Existing visible contact links remain an explicit launch-approval blocker.
- Route titles, descriptions, canonicals, non-production robots protection, published-only sitemap entries, draft isolation, server rendering, heading structure, and conservative structured data remained correct.

### Visual and Functional Verification

| Check | Status | Evidence |
| --- | --- | --- |
| Development draft isolation | Passed | Four Service and three Article records have non-null IDs, remain `_status: draft`, and produce zero published public records. Projects, Testimonials, Jobs, and Inquiries remain empty. |
| Visual QA | Passed | 320, 390, 768, and 1440 widths; Light/Dark/System; reduced motion; navigation; forms; 404s; and empty states had no confirmed layout defect, horizontal overflow, or relevant console error. |
| Navigation | Passed | Mobile Escape/focus restoration and scroll unlock passed. A disposable published QA Service verified the desktop Services mega menu, then was deleted by exact identity; the public navigation returned to its empty-CMS Services-link state. |
| SEO regression | Passed | Empty Work/Careers noindex, Insights page-999 404, Organization schema mailbox removal, absolute Article image schema URLs, metadata, sitemap, and draft exclusion are covered by Playwright. |
| Full E2E | Passed | `pnpm test:e2e`: all 5 authenticated suites passed in 6.4 minutes, including CMS lifecycles, publication safeguards, relationships, Contact, SMTP mock security, metadata, responsive behavior, and anonymous denial. |
| Typecheck / lint / build | Passed | `pnpm typecheck`, `pnpm lint`, and `pnpm build` completed successfully on Next.js `16.4.1`; all expected public, admin, API, robots, and sitemap routes remain present. |
| QA cleanup | Passed | No non-null `QA E2E` Service or Article remains. The four authentic Service drafts and three authentic Article drafts were preserved exactly; no genuine Development content was deleted. |
| Screenshots | Passed | Final captures are under `C:\\Users\\dell\\AppData\\Local\\Temp\\codedway-phase064`: Desktop Light/Dark, Mobile Light/Dark, Services mega menu, and mobile navigation. |

### Remaining Approval and Launch Gaps

- A content owner must approve or revise every Service and Article draft before publication. No draft preview route exists, so no authentic public detail screenshot was fabricated; review remains available in authenticated Payload admin.
- Confirm ownership and monitoring of `hello@codedway.com`; provide approved company identity, history, location, team/delivery-model facts for About; add only verified Projects, Testimonials, and genuine Jobs; and provide rights-cleared media if required.
- Privacy and Terms remain draft/noindex pending legal approval. Real SMTP, Production database isolation and recovery, environment bindings, administrator rotation, monitoring, and deployment remain unverified external launch tasks.
- V1 functionality and Development visual QA are complete. Phase 07 remains blocked until authentic content, mailbox, legal, infrastructure, and operational approvals are complete.

## Phase 06.5 Final Design Verification with Sample Content — 2026-11-02

### Preserved Development Representatives

- Created exactly one Phase 06.5 representative in each requested collection and preserved it for authenticated manual review: Service `79` (Website Design & Development), Article `42` (What Makes a Business Website Effective?), Project `23` (DEMO / CONCEPT — Business Website Transformation), Job `16` (SAMPLE — Frontend Developer), Testimonial `22` (DESIGN PLACEHOLDER — No client attribution), and private Inquiry `31` using synthetic non-personal data.
- Service and Article contain detailed editorial copy, structured buyer questions, internal links, and complete noindex SEO fields. Project, Job, and Testimonial are explicitly labelled as non-client demo, closed sample vacancy, and non-endorsement placeholder respectively; none claims real work, outcomes, hiring, or approval.
- Reused one version-controlled approved reference, `/brand/editorial-grid.svg`, with dimensions, alt text, and rights confirmation. No upload storage, Blob service, external hotlink, or infrastructure change was introduced.
- Final state is safe: Service, Article, Project, Job, and Testimonial are drafts/nonpublic; Job remains closed; Inquiry remains private and in progress. Anonymous record APIs return 404 (Inquiry returns 403), and the temporarily exercised detail routes were purged from the production data cache after visual capture.

### Design, CMS, and SEO Verification

- Verified Home, Services/detail, Work/detail, Insights/detail, Careers/detail, About, Contact, Privacy, Terms, mega menu, mobile navigation, footer, form states, and themed 404 at 1440px and 390px in Light/Dark, plus reduced-motion behavior. No overflow, duplicate H1, relevant console error, or theme inconsistency was found.
- Confirmed authenticated Payload editors load for all six records and the existing create, edit, publish/unpublish, relationship, delete, and private-status workflows remain code-free for future content management. The representative records were not deleted; only temporary publication state was rolled back.
- Corrected one confirmed copy defect in the Work detail template: the scope heading is now neutral (`What the work covered.`) and no longer implies an approved client account for a clearly labelled concept record.
- Verified canonicals, heading hierarchy, draft/noindex isolation, sitemap exclusion, conditional schema, closed-job application denial, accessible internal links, descriptive asset text, and the Article's contextual Service and Contact links.

### Evidence and Remaining Limits

| Check | Status | Evidence |
| --- | --- | --- |
| Focused browser QA | Passed | Representative public layouts, authenticated editors, publication rollback, navigation, themes, reduced motion, responsive layouts, metadata, sitemap, draft isolation, and console/overflow checks passed. |
| Typecheck / lint | Passed | `pnpm typecheck` and `pnpm lint` completed without errors or warnings after the Work copy correction. |
| Production build | Passed | `pnpm build` completed on Next.js `16.4.1`; the final cache was sanitized with all representative public records private and the demo Work route returns 404. |
| Screenshots | Passed | Full-page captures are under `C:\\Users\\dell\\AppData\\Local\\Temp\\codedway-phase065`: Home Desktop Light, Home Mobile Dark, Services Desktop Light, Service Mobile Dark, Work Desktop Dark, Article Desktop Light, Career Mobile Light, and Services mega menu. |

- These records are Development design samples, not launch content. A content owner must approve genuine Services/Articles, replace or remove the demo Project, closed sample Job, and placeholder Testimonial, and review the private synthetic Inquiry before Production migration.
- Privacy/Terms approval, authentic company/proof content, mailbox ownership, real SMTP delivery, Production isolation/recovery/environment binding, administrator rotation, monitoring, and deployment remain outside this phase and unverified. Phase 07 remains blocked by those launch gates.

## Phase 06.6 Final Logo Integration & Complete Visual Audit — 2026-11-03

### Official Brand Assets

- Inspected all supplied assets before use. `CodedWayLogo (1).svg` and `CodedWayLogo.svg` are byte-identical black-canvas exports containing only the lime CW symbol; neither includes a wordmark. `CodedWayLogoCW.svg` contains the same official lime CW symbol on transparency.
- Chose the transparent CW artwork for all responsive contexts and preserved its original vector path and `#c4e85c` fill in `public/brand/codedway-mark.svg`, with a tight non-distorting viewBox. The existing accessible text “Codedway” remains beside the mark because no official supplied wordmark exists.
- `BrandLogo` now serves public desktop navigation, mobile navigation, mobile drawer, and footer. Payload uses supported `admin.components.graphics` Logo/Icon components for the login and authenticated shell, plus scoped admin CSS and generated import-map registrations.
- The official mark now powers the App Router `icon.svg`, generated Apple touch icon, Payload admin favicon, and Open Graph artwork. No authentication behavior, content, database, infrastructure, or Production setting changed.

### Final Visual Audit

- Captured **85 public/component** screenshots: all 14 public route templates at 1440px/390px in Light/Dark (including the temporary, explicitly labelled Development samples), empty/404 states, homepage sections, mega menu, desktop/mobile navigation, Services accordion, theme selector, footer, and form idle/validation/mock-success states.
- Captured **24 redacted Payload Admin** screenshots: empty login, dashboard, all collection listings/edit forms, Service create/validation, draft/publish controls, Inquiry status UI, Users, account settings, and meaningful mobile layouts. All login fields are empty; private emails, users, and Inquiry values are redacted.
- The visual audit corrected its Playwright settling behavior so full-page screenshots force CSS reveal elements visible before capture; this fixes artificial blank bands in the artifacts without changing production motion behavior. Final public inventory has 85 captures with no console, H1, HTTP-status, or horizontal-overflow finding; Admin has 24 captures with no console or overflow finding.
- No public visual defect requiring a product-code change was confirmed. Payload has no Media collection by approved architecture, and its current responsive shell has no separate accessible mobile navigation-toggle state to capture.

### Evidence and Validation

- Audit assets: `outputs/codedway-final-audit/` with `reports/screenshot-inventory.{csv,md}`, `reports/visual-qa-report.md`, `reports/contact-sheet.{html,png}`, source inventories, and `outputs/Codedway_Complete_Visual_Audit.zip` (109 screenshot artifacts; no auth state, secrets, or node_modules).
- Authenticated Development state was renewed through the headed Playwright flow without printing or storing credentials in the repository. Representative Service, Article, Project, and Job were temporarily published only for localhost capture, then restored to drafts/closed state; post-capture anonymous record APIs and detail routes returned 404 before the local server was released.
- `pnpm typecheck`, `pnpm lint`, and `pnpm build` passed after logo integration. `pnpm test:e2e:cms` could not start because `localhost:3000` became occupied by an unrelated `E:\\customer\\Imran\\Lonex\\website` Next process; it was not stopped or modified. Rerun the focused suite once that external process releases port 3000.
- Development V1 remains visually audited and functionally unchanged. Existing launch blockers (authentic approved content, legal approval, mailbox/SMTP, Production environment isolation/recovery, administrator rotation, monitoring, and deployment authorization) remain unchanged.

## Frontend Redesign v2 (branch `redesign/frontend-v2`) — 2026-12-07

Status: in progress, local only, not pushed or deployed.

Decisions (owner-approved in chat):
- Studio design system in `src/app/(frontend)/studio.css`; homepage mixes light and dark bands via `tone-light` / `tone-dark`.
- **Theme switch removed from the header (desktop and mobile)** at the owner's request. `next-themes` stays with `defaultTheme="system"`, so pages follow the OS colour scheme. `ThemeSelector.tsx` is kept unused in case the control returns. This changes the Phase 06 "Light/Dark/System control in header" decision.
- Sample content (`src/content/sample.ts`) shows only outside Production until real facts are entered in the CMS.
- Motion: Lenis smooth scroll (off for touch and reduced motion); CSS scroll-timeline parallax; pinned manifesto word reveal, sideways week cards and stacked process cards.
- Pinned 3D product scene (`LayersSection`, three.js loaded lazily): the product separates into Plan, Design, Code and Ship layers with neon frames, connectors and a scan beam. It falls back to a plain caption list without script/WebGL or with reduced motion.
- `NeonLines` canvas background behind the dark bands (layers, week, clients, closing).

- Floating header with a Services mega menu (disclosure, not ARIA menu; Escape/outside click close; entrance via `@starting-style`). Mega and service links point to six code-defined service pages (`src/config/service-pages.ts`, `/services/[slug]`), used when the CMS has no matching published Service.
- Lucide icons through `Glyph`; page heroes take `visual`: three.js globe (Home services, service pages, Contact), slideshow (Work), video slot (About, Careers; neon lines until an approved clip is supplied).
- Six real guides in `src/content/guides/` serve `/insights` and `/insights/[slug]` (BlogPosting JSON-LD, sitemap entries) until CMS articles are published; homepage Journal section shows the latest three.
- Homepage: 3D coverflow quote deck (`VoiceDeck`, grid without JS, no autoplay under reduced motion), tilting price plans with a dark featured plan and promise strip, manifesto key-phrase lime sweep.
- About, Contact and Careers gained principle/role/channel/hiring sections from `src/config/page-content.ts` (process and principles only, no figures).
- Bug Squash mini game (`src/components/game`) on the homepage and 404; best score in `localStorage` key `codedway-bug-best`.
- Public email is `codedwayofficial@gmail.com`.

Checks: typecheck, lint, production build pass; Hallmark sloplint 0 FAIL. E2E not run (needs auth state and Development DB); `tests/e2e/cms.spec.ts` updated to expect no theme switch.

Next: approved stock clips for the About/Careers video heroes; mobile pass on the new sections; E2E run once auth state is refreshed.

## Admin Redesign and Editable Site Content (branch `redesign/frontend-v2`) — 2026-12-07

Status: in progress, local only, not pushed or deployed. The owner asked to restyle the whole admin and make every page, media file and setting editable.

Decisions (owner-approved in chat):
- **Media library brought forward** (it was deferred). New `media` upload collection (`src/collections/Media.ts`): images and MP4/WebM, alt text required, usage rights must be confirmed, SVG refused, paste-URL uploads off (no server-side fetching). Images are processed with `sharp` (added) into thumbnail, card and hero sizes. Files are stored on local disk under `/media/` (ignored by git) for Development. Cloud storage (Vercel Blob or Supabase S3) is still to be chosen and plugs in at config level.
- The database was **not** reset: it holds the admin login and existing drafts and inquiries. Schema changes go through migration `20261207_114155_admin_media_globals`, which is additive. It ran on Development only, as batch 5.
- Dev auto-push is now off (`push: false` in `postgresAdapter`). The running dev server had pushed the new tables before the migration ran, so those empty tables (all 0 rows) were removed with the migration's own `down` SQL in a transaction. The `dev` marker was deleted and the migration was then applied normally. This is the same precedent as Phase 04/05.
- Globals in `src/globals/`, each in the Pages or Settings admin group and editable by authenticated users. Anyone can read them. They are:
  - `site-settings`: company facts, social profiles, SEO title and description, share image, and an optional hero status line.
  - `homepage`: every section's copy, process steps, promises, week cards, pricing plans (behind a "show pricing" switch), FAQs, closing, and switches for each section.
  - `about-page`, `contact-page`, `careers-page`: hero copy and hero video or poster uploads, plus each section's cards, lists and steps.
  - Saving any global expires the `globals` tag and revalidates the whole layout.
- Public pages read globals through `src/lib/cms/globals.ts`. Each field falls back to the code default when it is empty or the database is unreachable, so unsaved globals render the current site unchanged. Code defaults live in `src/config/home-content.ts` and `pageDefaults` in `src/config/page-content.ts`.
- Pricing shows in Production only after an editor turns it on. Outside Production, sample mode still previews it.
- Admin look (`src/app/(payload)/custom.css`, unlayered over Payload's `payload-default` layer):
  - Brand fonts come in through `RootLayout htmlProps`.
  - Neutrals are warm, with charcoal and night in dark mode; the success scale is lime.
  - Primary buttons are lime pills, and the navigation has a lime active marker and nav groups.
  - Cards, tables, form focus rings, tab pills and the upload dropzone are restyled.
  - The login page has a glowing backdrop and a welcome (`LoginIntro`).
  - The navigation ends with a "View the live site" link (`NavExtras`).
  - All motion stops under reduced motion.
- New dashboard (`src/components/admin/Dashboard.tsx`, `beforeDashboard`). It shows:
  - a greeting in Pakistan time;
  - published and draft counts per collection;
  - the five latest inquiries, with a count of new ones;
  - a launch checklist;
  - quick-create shortcuts.

Checks: typecheck, lint and production build pass. The build's `SecurityFatalError` advisory banner cleared on the second run, as before. Hallmark sloplint reports 0 FAIL. Browser checks covered the dashboard (dark, 1440 and 800 wide), the Homepage global editor and the media create view, and confirmed the homepage renders identical content through the CMS layer. All public and admin routes return 200.

Not yet verified: login screen styling (the owner is signed in), light admin theme (the owner's Payload preference is dark), saving a global end to end, a real upload. E2E is not run.

Next:
- Choose cloud media storage before any deployment; local disk does not persist on Vercel.
- Optional: add service-page detail fields (problems, examples, tools, handover) to the Services collection.
- Optional: an article cover image field from Media.

## CMS Team Roles, Password Reset and Auth Hardening — 2026-12-08

Status: local only on `redesign/frontend-v2`, not pushed or deployed.

Decisions (owner request: "forgot password", "admin can't create another", "make the site secure"):
- **Roles.** Users now have a `name` and a `role` (`admin` or `editor`, saved to the session). The admin list is labelled "Team".
  - Admins can create, edit, unlock and delete team members.
  - Editors can see and edit only their own account and cannot change their role.
  - Nobody can delete their own account, and the last admin cannot be demoted or deleted.
  - Public signup stays impossible: create is admin-only.
  - Migration `20261207_191518_users_roles_auth` made every existing account an admin. It ran on Development only, as batch 6.
- **Admin-only areas.** Site settings, deleting media, and creating or deleting inquiries are admin-only. Editors can still read and triage inquiries. Public inquiries still arrive only through `/api/contact` with a deliberate server-side create.
- **Password reset** uses Payload's built-in flow, a one-time link rather than a code.
  - Email adapter: `src/lib/email/payload-email.ts`. It reuses the SMTP settings, and the From address is `SMTP_FROM`.
  - The branded email links to `SITE_URL/admin/reset/<token>`. The link expires in 30 minutes, can be used once, and at most one is sent per account per minute.
  - The response is the same for known and unknown emails, and delivery errors are only logged by code, so the endpoint cannot reveal whether an account exists.
  - Without SMTP, local development prints the email to the server console. Production logs an error and sends nothing.
- **Password policy** (`src/lib/security/password-policy.ts`): 12 to 128 characters, letters and numbers, no single repeated character, no common passwords, no email name. It applies on create, update and reset.
- **Rate limits** (`src/lib/security/rate-limit.ts`, in-memory per instance, HMAC-keyed):
  - login: 20 per 15 minutes per IP, on top of Payload's lockout after 5 failures (now 15 minutes);
  - reset requests: 6 per 15 minutes per IP and 3 per hour per email.
- **Sessions and requests.**
  - Cookies are `SameSite=Lax` and Secure in production; sessions last 8 hours.
  - CORS and CSRF are limited to `SITE_URL`, and GraphQL is disabled.
  - Uploads are capped at 40 MB. Payload already checks file signatures, and SVG and paste-URL uploads stay off.
  - New response headers: `Cross-Origin-Opener-Policy: same-origin` and `X-Permitted-Cross-Domain-Policies: none`.

Checks:
- Typecheck, lint and production build pass. The build needed its usual second run because of the security advisory banner.
- End-to-end on Development with a throwaway QA user, removed afterwards: a weak password was refused, the reset email was built, the token reset the password, the new password signed in, and the token could not be reused.
- Role access functions were checked with a throwaway QA editor:
  - editors cannot create users, edit site settings or delete inquiries, and cannot promote themselves;
  - admins can create users.
- Unknown-email reset returns generic success, and the rate limit returns 429.
- Anonymous `/api/users` returns 403.
- The branded login and forgot-password pages were checked in the browser.

Blockers and next steps:
- Real reset emails need the SMTP variables set, with a verified sender, in each environment.
- In-memory rate limits reset on redeploy and are per instance. A shared store (for example Upstash) is needed for strict limits across serverless instances.
- The changed auth settings ended existing sessions, so the owner must sign in again.
- Possible later additions: two-factor sign-in (TOTP) and an audit log of admin actions.

## Admin Polish and Blog Images — 2026-12-08

- Admin `<html>` hydration warning came from a browser extension attribute (`data-scribe-recorder-ready`). Fixed with Payload's official `admin.suppressHydrationWarning: true`.
- Admin tabs are now a segmented control: the active tab is a raised card with a lime dot, and inactive tabs use readable grey. Text selection is a softer lime, in both admin themes.
- Public text selection is tokenised (`--color-selection*`):
  - softer lime with charcoal text on light pages;
  - lime tint with white text on dark bands;
  - charcoal on the lime kinetic band.
- Blog images:
  - CMS Articles gained a `cover` upload from the Media library. Migration `20261207_193333_article_cover` is additive and ran on Development only, as batch 7.
  - Article queries now use depth 1, and `src/lib/cms/article-media.ts` prefers the cover over the older URL reference.
  - Code guides accept an optional licensed `image` with a credit. Cards show the photo, and the guide page shows a captioned cover. The code-drawn art remains the fallback.
- Pexels photo candidates for the six guides are listed for owner approval. Nothing has been downloaded yet, per the per-file approval rule.

Checks: typecheck, lint and production build pass. Hallmark sloplint reports 0 FAIL on the usual set. `globals.css`, when linted on its own, flags the pre-existing `.dark` theme block literals.

## Guide cover photos (2026-12-08)

- Four code guides now carry licensed Pexels cover photos (Pexels licence, free use, credit given anyway): software brief, fixed vs hourly, choosing a stack, React Native. Files live in `public/media/guides/` with `CREDITS.md` (photographer, page URL, size).
- `GuideImage.position` sets the `object-position` crop for cards and the detail cover; each cover shows a credit caption.
- Rejected: Pexels 1181354 (server room). It has a visible vendor logo wall, and its EXIF names a different photographer's all-rights-reserved copyright.
- Still on generated art: the AI guide and the code-ownership guide. Replacement candidates are waiting for approval before any download.
- Checks: tsc, lint, sloplint (0 FAIL), build pass; `/insights` and a guide detail page verified in the browser.

## Production launch (2026-12-08)

- GitHub: `origin` = github.com/Ayaan-Ahmad24/codedway. The previous unrelated codebase is preserved on `legacy/main`; `main` now carries this project.
- Production Neon database was empty; all 7 migrations ran once from a local one-off command (not the Vercel build) after the owner confirmed a Neon backup branch. Verified 71 tables and 7 rows in `payload_migrations`.
- Vercel Production settings: `SITE_URL=https://www.codedway.com` (apex redirects to www), `DATABASE_ENVIRONMENT`, `DATABASE_ENDPOINT_ID`, `DATABASE_URI`, `PAYLOAD_SECRET`. The Neon-integration `DATABASE_URL` in the Production scope points at the Development database and must not be used.
- SMTP variables are not yet set in Production: password-reset and careers emails will fail until they are.
- Deploys use the Vercel CLI (`npx vercel@latest deploy --prod`); the project is not connected to GitHub. `.vercelignore` keeps `.env*` and Playwright auth state out of uploads.
- Fixed: the first account created at `/admin/create-first-user` is promoted to admin when no admin exists.

## Vercel Blob media storage (2026-12-08)

- Blob store `codedway-media` (public, iad1) is linked to the Production environment only; Vercel set `BLOB_READ_WRITE_TOKEN` itself.
- `@payloadcms/storage-vercel-blob@3.92.0` stores the Media collection in Blob when the token exists. Without it (local development), files fall back to the `/media` folder. `clientUploads` sends files from the browser straight to Blob, past Vercel's 4.5 MB request limit. `disablePayloadAccessControl` serves public Blob URLs directly; Media read access is already public.
- `alwaysInsertFields` keeps the `prefix` and `_objectkey` columns in every environment. Migration `20261207_204008_media_blob_prefix` is applied on Development; Production is pending explicit approval.

## Editable services (2026-12-08)

- Services gained the page fields the public design needs: headline, icon, typical timeline, outcomes, problems, examples, phases, handover, tools, related services, menu group and menu line. The admin shows them in Overview, Page sections and Menu & SEO tabs. Migration `20261207_210331_service_rich_fields` is additive only; it is applied on Development, Production pending approval.
- `src/lib/cms/services.ts` (`getServiceCatalog`) is the single source for the services list, service pages, homepage index and JSON-LD, Services menu, footer, sitemap and llms.txt. Published CMS Services replace the code catalogue as a whole. Inside one Service, an empty field falls back to the code text for the same slug. CMS and code services render through the same `StaticServicePage` layout; the old CMS-only `ServiceDetail` was removed.
- `src/scripts/seed-services.ts` copies the code catalogue into the CMS as published Services. It is a dry run unless given `-- --write`, skips slugs that already exist, and links related services. On Development the 6 services were created, and the text of `/services`, three service pages and the homepage is unchanged (0 lines differ).
- The `published-services` cache key is versioned (`v2`) so lists cached before the new fields are not served.
