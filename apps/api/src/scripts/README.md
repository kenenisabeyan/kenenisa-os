<div align="center">

<a href="../../../../docs/architecture/README.md">
  <img src="../../../../docs/assets/architecture-production-topology.svg" alt="KENENISA OS Operational CLI Scripts" width="100%" />
</a>

<br />

[![API Workspace](https://img.shields.io/badge/←_apps/api-0F172A?style=for-the-badge)](../../README.md)
[![Prisma Schema](https://img.shields.io/badge/Prisma_Schema-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](../../prisma/README.md)
[![Dev Guide](https://img.shields.io/badge/Dev_Guide-FF5A00?style=for-the-badge)](../../../../docs/development/README.md)

</div>

# 🖥️ Operational & Database CLI Scripts (`apps/api/src/scripts`)

Stand-alone TypeScript operations tooling executed via `npx tsx` or npm workspace scripts for owner bootstrapping, session hygiene, and remote PostgreSQL diagnostics.

---

## 🛠️ Script Catalog

| Script | CLI / NPM Invocation | Operational Responsibility |
| :--- | :--- | :--- |
| **[`create-owner.ts`](./create-owner.ts)** | `npm run db:create-owner --workspace=apps/api` | Validates Owner payload via Zod, hashes Argon2id credentials, migrates legacy email if needed, and upserts Owner + `UserSettings` inside a serverless-safe `$transaction` (`maxWait: 15000, timeout: 45000`) |
| **[`cleanup-sessions.ts`](./cleanup-sessions.ts)** | `npm run db:cleanup-sessions --workspace=apps/api` | Invokes `cleanupExpiredSessions()` to purge expired and revoked session rows from PostgreSQL cleanly |
| **[`check-db.ts`](./check-db.ts)** | `npx tsx src/scripts/check-db.ts` | Introspects `information_schema.tables` and `_prisma_migrations` to verify live cloud/local DB readiness |
| **[`apply-academic-migration.ts`](./apply-academic-migration.ts)** | `npx tsx src/scripts/apply-academic-migration.ts` | Idempotently executes `20261031000000_add_academic_courses_and_semesters` SQL statements and verifies `AcademicSemester` &amp; `AcademicCourse` tables |
