# Payload CMS E2E Testing

The Playwright suite exercises the real Payload admin UI and the public Next.js routes against the pinned Development database. It refuses Production-like environments, unknown database identities, occupied localhost servers, and off-origin browser requests.

## First-time setup

1. Install the locked dependencies with `pnpm install --frozen-lockfile`.
2. Build the application with `pnpm build`; Playwright starts it with `pnpm start` on `http://localhost:3000`.
3. Run `pnpm test:e2e:pin-db` and type `DEVELOPMENT` only after confirming `.env.local` contains the Development Neon connection. This stores a password-free database fingerprint under the ignored `playwright/.auth/` directory.
4. Run `pnpm test:e2e:auth`. Sign in manually in the opened **Google Chrome for Testing** window. The setup waits for the authenticated Payload dashboard and saves local browser state without recording keystrokes, screenshots, traces, or video.

Never paste credentials into a terminal, test, report, chat, source file, or project document. If the session expires, rerun `pnpm test:e2e:auth`; do not edit the storage-state file.

## Commands

- `pnpm test:e2e:auth` — renew the headed, human-authenticated admin state.
- `pnpm test:e2e` — run the complete CMS E2E suite headlessly.
- `pnpm test:e2e:cms` — run the focused current CMS lifecycle suite.
- `pnpm test:e2e:phase05` — run focused Articles, Jobs, SMTP-only application, media, SEO, theme, and responsive coverage.
- `pnpm test:e2e:phase06` — run focused V1 routes, Contact/Inquiry, metadata, accessibility, security-header, rate-limit, and cleanup coverage.
- `pnpm test:e2e:pin-db` — deliberately replace the local Development database fingerprint after an approved Development database change.

## Migration safety

`pnpm migrate`, `pnpm migrate:create`, and `pnpm migrate:down` first run `config/assert-development-database.mjs`. The guard requires a local `SITE_URL`, a TLS-enabled Neon connection, and an exact match to the ignored Development fingerprint; it rejects Preview and Production environment markers. Do not bypass or remove this guard. `pnpm migrate:status` is read-only. Vercel builds use framework defaults and never run migrations.

The suite disables screenshots, traces, videos, and persistent failure output so administrator identity and session material do not enter artifacts. Auth state, database fingerprints, reports, and test results are ignored by Git.

## Extending future CMS phases

- Add real admin interactions using accessible roles, labels, or stable Payload field/action IDs; do not inject records directly as a substitute for browser coverage.
- Prefix every disposable record with the run-specific `QA E2E` identifier and retain created IDs immediately after the first successful save.
- Put cleanup in `finally` blocks. Verify the record still has the exact QA identity before deleting it, and remove related records in reverse dependency order.
- Cover draft isolation, publication safeguards, anonymous permissions, public list/detail behavior, cache revalidation, navigation, sitemap changes, and 404 behavior for each new public collection.
- Use the localhost-only JSON mail transport for automated application delivery checks. Never route QA applicant data to a real mailbox; verify the pure message builder for From/Reply-To, text/HTML alternatives, subject, and attachment bytes.
- Use a fresh browser context without stored state for unauthorized tests. Never broaden the localhost or database safety allowlist to make a failing test pass.
