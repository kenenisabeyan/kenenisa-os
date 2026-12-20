<div align="center">

[![Root](https://img.shields.io/badge/←_Root-0F172A?style=for-the-badge&logo=github)](../README.md)
[![Docs Portal](https://img.shields.io/badge/Docs_Portal-3AB1EC?style=for-the-badge)](./README.md)
[![System Overview](https://img.shields.io/badge/System_Architecture-6366F1?style=for-the-badge)](./architecture/system-overview.md)
[![Runbook](https://img.shields.io/badge/Incident_Runbook-EF4444?style=for-the-badge)](./production-runbook.md)

</div>

# 🔧 System Maintenance, Hygiene & Diagnostics Playbook

Engineering reference for routine maintenance, schema/session hygiene, cold-start resilience diagnostics, post-deploy verification, and zero-downtime upgrades across **KENENISA OS**.

---

## 📅 Routine Preventive Maintenance Matrix

| Cadence | Maintenance Task | Command / Interface | Target Outcome |
| :--- | :--- | :--- | :--- |
| **Daily / Per Deploy** | Liveness &amp; DB readiness verify | `GET /api/v1/health` · `GET /api/v1/ready` | Confirms Express process (`200 ok`) &amp; PostgreSQL connection within `2s` probe budget |
| **Weekly** | Expired &amp; revoked session purge | `npm run db:cleanup-sessions --workspace=apps/api` or `/app/users` → *Purge Stale Sessions* | Keeps `Session` table lean via `cleanupExpiredSessions()` without disrupting active logins |
| **Weekly** | Query &amp; route latency audit | `PerformanceInspectorModal` · `Server-Timing` (`db;dur`) · Pino `> 150ms` warnings | Flags SQL regressions (`P95`, query count spikes) before users notice UI lag |
| **Before Every Release** | Static, lint, format &amp; build gates | `npm run typecheck && npm run lint && npm run format:check && npm run build` | Enforces zero TS errors, `0` ESLint warnings, Prettier alignment, and Vite/TSC output |
| **Schema Change** | Safe additive migration workflow | `npx prisma migrate status` → `npx prisma migrate deploy` | Applies additive migrations cleanly; never runs `migrate reset` on shared/prod DB |
| **Periodic** | Live DB table &amp; migration audit | `npx tsx apps/api/src/scripts/check-db.ts` | Inspects `information_schema.tables` and `_prisma_migrations` against expected schema |

---

## 🛠️ Operational CLI Scripts (`apps/api/src/scripts/`)

| Tool | Exact Command | Safe Usage Notes |
| :--- | :--- | :--- |
| **Generate Prisma Client** | `npm run db:generate --workspace=apps/api` | Required after modifying `schema.prisma` or installing dependencies (also configured in `render.yaml`) |
| **Create / Bootstrap Owner** | `npm run db:create-owner --workspace=apps/api` | Zod-validates payload, hashes password with Argon2id, and upserts `Owner` + `UserSettings` inside a `15s/45s` cold-start-safe `$transaction` |
| **Idempotent Seed** | `npm run db:seed --workspace=apps/api` | Upserts the 7 core strategic workstreams and baseline owner credentials without duplicate records |
| **Purge Stale Sessions** | `npm run db:cleanup-sessions --workspace=apps/api` | Deletes expired and previously revoked sessions safely in production or dev |
| **Schema Diagnostics** | `npx tsx src/scripts/check-db.ts` *(inside `apps/api`)* | Verifies live database table presence and applied Prisma migration history |
| **Academic Table Verify** | `npx tsx src/scripts/apply-academic-migration.ts` *(inside `apps/api`)* | Idempotently verifies or applies `AcademicSemester` &amp; `AcademicCourse` schema statements |

---

## 🔍 Failure Isolation & Diagnostic Matrix

| Observed Failure Mode | Root Architectural Layer | Built-In Mitigation | Operator Corrective Step |
| :--- | :--- | :--- | :--- |
| **`Failed to fetch dynamically imported module` post-Vercel deploy** | `apps/web` chunk hashing vs cached HTML | [`lazyWithRetry.ts`](../apps/web/src/lib/lazyWithRetry.ts) performs a `sessionStorage`-guarded reload; [`vercel.json`](../vercel.json) enforces `no-store` on `/index.html` | Hard-refresh once; verify `Cache-Control: no-store` on `/index.html` response headers |
| **Render free-tier wake-up timeout on login / initial load** | Render spin-down (`~30–50s`) | [`wakeBackend()`](../apps/web/src/lib/api-client.ts) pre-warms `/api/v1/health`; `apiClient` grants **`60s`** timeout; `LoginPage` surfaces wake status | Wait 30–50s cleanly and retry; confirm `/api/v1/health` returns `200` |
| **Neon PostgreSQL transient sleep (`P1001`, `P1002`, `P1008`, `P1017`, `57P01`)** | Serverless DB pooling | [`prisma.ts`](../apps/api/src/lib/prisma.ts) retries `$allOperations` up to `3x` with `1.2s`/`2.4s` backoff | Inspect `level >= 40` Pino logs with `X-Request-ID`; verify pooled `DATABASE_URL` SSL flags |
| **Unexpected `403` on `/app/users` or `/api/v1/users`** | RBAC boundary (`OWNER` / `ADMIN`) | `requireRole('OWNER', 'ADMIN')` server middleware + fail-closed `UsersPage` UI guard | Inspect user `role` in Users Directory (`/app/users`) as an `OWNER`/`ADMIN` |
| **External AI key outage or 20s timeout** | Intelligence Provider Adapter | `AIProviderFactory` falls back automatically to `GroundedReasoningEngine` (`AI_TIMEOUT_MS=20000`) | Audit `AI_PROVIDER`, `AI_MODEL`, and `AI_API_KEY` env vars; core REST workspaces stay 100% online |
| **`429 Too Many Requests`** | 3-Tier `express-rate-limit` (`100` Global / `20` Auth / `30` AI per 15m) | Per-route brute-force and LLM token burst protection | Identify client IP in logs or tune `RATE_LIMIT_MAX` env var in Render dashboard |

---

## 🔄 Standard Release & Dependency Maintenance SOP

1. **Contract & Dependency Sync**: Update `@kenenisa-os/shared` schemas/DTOs first whenever request/response shapes change, then run `npm run build --workspace=@kenenisa-os/shared`.
2. **Pre-Deploy Verification Gate**:
   ```bash
   npm run typecheck
   npm run lint
   npm run test --workspace=@kenenisa-os/web
   npm test --workspace=@kenenisa-os/api
   npm run build
   ```
3. **Production Deployment Rollout**:
   - **Backend (Render)**: [`render.yaml`](../render.yaml) executes `npm install --include=dev && npx prisma generate --schema=apps/api/prisma/schema.prisma && npm run build --workspace=@kenenisa-os/api`, then starts `node apps/api/dist/server.js` probed at `/api/v1/health`. Run `npx prisma migrate deploy --schema=apps/api/prisma/schema.prisma` for schema additions before traffic cutover.
   - **Frontend (Vercel)**: [`vercel.json`](../vercel.json) executes `npm run build --workspace=@kenenisa-os/web`, publishes `apps/web/dist`, caches hashed `/assets/*` as `immutable`, and rewrites SPA routes cleanly to `/index.html`.
4. **Post-Deploy Verification**: Confirm `GET /api/v1/health`, `GET /api/v1/ready`, login session cookie creation (`SameSite=None; Secure; HttpOnly`), and View Transitions/lazy navigation on desktop &amp; mobile.
5. **Rollback Procedure**: Consult [`rollback.md`](./rollback.md) or [`hotfix-runbook.md`](./hotfix-runbook.md) immediately if `/ready` degrades or fatal error logs increase after release.
