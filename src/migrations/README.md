# Database migrations

Payload-generated PostgreSQL migrations are committed here. Generate the initial migration with `pnpm migrate:create initial` after configuring a disposable development database, then review and commit both the migration and generated index.

Do not run development schema push and migrations against the same production database.
