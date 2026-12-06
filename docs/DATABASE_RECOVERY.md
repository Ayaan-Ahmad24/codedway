# Database Recovery

Last verified: 2026-11-01

## Verified state

- Vercel project `codedway` has the Neon Marketplace resource `neon-apricot-pendant` linked and available.
- The active local Development connection reports Neon project `calm-dream-53664510`, branch ID `br-orange-bird-b8gmgrp8`, endpoint ID `ep-small-pine-b8ht9les`, database `neondb`, and role `neondb_owner`. The branch name is not exposed by the SQL connection and remains a Neon-console lookup; these identifiers are not credentials.
- `DATABASE_URI`, `PAYLOAD_SECRET`, and `SITE_URL` are present for Development. The corresponding application variables are not configured for Production.
- The Neon Marketplace variables currently scoped to Development and Production identify the same Neon project and connection identity. Development and Production database isolation is therefore **not established**. Do not launch until Production has a separate branch/database role and an environment-scoped `DATABASE_URI`.
- All four version-controlled Payload migrations are applied to the confirmed Development database.
- The current Neon plan, branch inventory, configured restore window, earliest restorable timestamp, and snapshot schedule could not be read: the current Vercel Marketplace identity returned `403` for that configuration. No recovery resource was created and no restore drill was performed.

## Required environment assignment

- **Development:** preserve branch `br-orange-bird-b8gmgrp8` and endpoint `ep-small-pine-b8ht9les`, including the existing Development administrator and records. Scope its connection only to Vercel Development with `DATABASE_ENVIRONMENT=development` and `DATABASE_ENDPOINT_ID=ep-small-pine-b8ht9les`.
- **Preview:** use an independently writable Preview branch/endpoint and least-privilege role, scoped only to Preview. Populate schema through an approved isolated migration workflow and use synthetic preview content only; do not share the Development endpoint.
- **Production:** provision a clean branch/database or, for stronger isolation, a separate Neon project with a least-privilege runtime role. Do not branch from the current Development data because that would copy Development administrators or QA records. Scope Production values only to Production with `DATABASE_ENVIRONMENT=production`, its own `DATABASE_ENDPOINT_ID`, a distinct `PAYLOAD_SECRET`, and `SITE_URL=https://www.codedway.com`.

Creating branches/projects, additional computes, snapshots, or longer retention may affect Neon usage or plan charges. No resource should be provisioned until the owner reviews the current plan and explicitly approves the proposed topology and any displayed cost.

## Recovery capabilities and limits

Neon can restore by timestamp or LSN within a project's configured history window. A safe recovery investigation creates an isolated branch first, validates it, and only then considers an explicitly approved cutover. Current Neon plan documentation describes plan maxima of up to six hours on Free, seven days on Launch, and thirty days on Scale; these limits are **not** evidence of this resource's actual plan or configured retention.

Snapshots may preserve a recovery point beyond the PITR window when the selected plan supports them. Their availability and configuration for `neon-apricot-pendant` are unverified. Vercel deployment rollback does not roll back PostgreSQL, and Neon branches or snapshots are not an off-provider backup. SMTP-only career applications are never stored in PostgreSQL and cannot be recovered from Neon.

Official references: [Neon pricing and restore windows](https://neon.com/blog/new-usage-based-pricing), [Neon point-in-time restore](https://neon.com/blog/announcing-point-in-time-restore), and [Neon on Vercel Marketplace](https://vercel.com/marketplace/neon).

## Incident runbook

1. Stop or minimize writes and declare maintenance. Record the incident time, active deployment, branch/endpoint identity, and migration version.
2. In Neon Backup & Restore, use Time Travel to inspect a point immediately before the incident. Create a new isolated recovery branch; do not restore over or repoint the live branch during investigation.
3. Attach a temporary non-production compute and least-privilege role. Disable outbound SMTP, then validate schema and migrations, expected row counts, administrator login, published reads, and critical workflows.
4. With explicit production-change approval, either reconcile only the required data or cut over the production endpoint/`DATABASE_URI` to the validated branch. Redeploy and monitor application and database errors.
5. Retain the damaged branch until business sign-off. Remove disposable recovery resources only after approval, and record recovery point, elapsed time, data loss, and cleanup.

## Required pre-launch actions

- A Neon/Vercel resource owner must open `neon-apricot-pendant` in the Neon console and record the plan, branch names/IDs, roles, configured restore window, earliest restorable time, and snapshot policy without copying credentials into project documentation.
- Create a distinct Production branch/database and least-privilege role. Scope Production `DATABASE_URI` only to it, and use a distinct high-entropy `PAYLOAD_SECRET` plus the final canonical `SITE_URL`.
- Approve an RPO/RTO and snapshot or encrypted off-provider logical-backup policy.
- After explicit approval, drill a point-in-time restore into a disposable Development branch, validate it, record elapsed recovery time, and delete the drill resources after sign-off.
