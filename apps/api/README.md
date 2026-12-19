<div align="center">

<a href="../../README.md">
  <img src="../../docs/assets/architecture-blueprint.svg" alt="KENENISA OS Express Backend Architecture" width="100%" />
</a>

<br />

[![Root](https://img.shields.io/badge/←_Root-0F172A?style=for-the-badge&logo=github)](../../README.md)
[![Express 4](https://img.shields.io/badge/Express-4.21-339933?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Prisma 6.19](https://img.shields.io/badge/Prisma-6.19.3-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Argon2id](https://img.shields.io/badge/Auth-Argon2id_%2B_SHA--256-8B5CF6?style=for-the-badge)](../../docs/architecture/security.md)
[![Tests](https://img.shields.io/badge/Vitest-21_API_Suites-22C55E?style=for-the-badge&logo=vitest&logoColor=white)](#-testing--verification)

</div>

# ⚙️ `@kenenisa-os/api` — Express Modular Monolith

The authoritative backend engine of **KENENISA OS**: a strict modular monolith exposing RESTful `/api/v1/*` contracts, deterministic scheduling & prioritization engines, nanosecond DB instrumentation, and the Safety-Guarded AI Intelligence Core.

---

## 🏗️ Internal Pipeline & Architecture

```text
Request ──▶ Helmet ──▶ CORS ──▶ RateLimit ──▶ JSON Parser ──▶ X-Request-ID
         ──▶ Pino RequestLogger (Server-Timing) ──▶ Zod Validator ──▶ Domain Service
         ──▶ Prisma Client (Neon Cold-Start Retry + Perf Telemetry) ──▶ PostgreSQL
```

### Core Differentiators
- **Neon Serverless Resilience** ([`src/lib/prisma.ts`](./src/lib/prisma.ts)): Wraps every `$allOperations` query with up to 3 automatic exponential retries on transient cold-start codes (`P1001`, `P1002`, `P1008`, `P1017`, `57P01`, `ETIMEDOUT`, `ECONNRESET`).
- **Nanosecond Performance Profiler** ([`src/lib/performance-profiler.ts`](./src/lib/performance-profiler.ts)): Measures exact DB query counts/durations via `AsyncLocalStorage`, logs slow queries (`> 150ms`), and emits HTTP `Server-Timing` response headers.
- **21 Domain-Driven Modules** ([`src/domain/README.md`](./src/domain/README.md)): Cohesive vertical slices spanning Strategy, Planning, Tasks/NBA, Academics, Graduation, Evidence, Opportunities, Reviews, Analytics, ExcelJS Exports, Automation, Integrations, and AI Core.
- **Production Safety**: Strict environment validation via Zod on boot ([`src/config/index.ts`](./src/config/index.ts)) and bounded 10s graceful shutdown on `SIGTERM` / `SIGINT`.

---

## 🛠️ Scripts & Commands

```bash
# Development server (tsx hot-reload on port 3000)
npm run dev --workspace=apps/api

# Compile TypeScript production bundle (dist/server.js)
npm run build --workspace=apps/api

# Run PostgreSQL migrations, seed & owner account bootstrap
npm run db:generate --workspace=apps/api
npm run db:migrate --workspace=apps/api
npm run db:seed --workspace=apps/api
npm run db:create-owner --workspace=apps/api

# Purge expired sessions
npm run db:cleanup-sessions --workspace=apps/api
```

---

## 🧪 Testing & Verification

```bash
# Execute 21 Vitest + Supertest API test suites
npm test --workspace=@kenenisa-os/api

# Run strict TypeScript typecheck & ESLint
npm run typecheck --workspace=@kenenisa-os/api
npm run lint --workspace=@kenenisa-os/api
```

---

## 📂 Directory Index

| Path | Role | Documentation |
| :--- | :--- | :--- |
| `src/domain/` | 21 domain slices (controllers, services, routes, AI core) | [`src/domain/README.md`](./src/domain/README.md) |
| `src/domain/workstreams/` | `Workstream → Goal → Project → Milestone` Hierarchy | [`workstreams/README.md`](./src/domain/workstreams/README.md) |
| `src/domain/auth/` | Argon2id, SHA-256 Sessions, Recovery &amp; Audit Logs | [`auth/README.md`](./src/domain/auth/README.md) |
| `src/domain/dashboard/` | Command Center &amp; 100-Pt Deterministic NBA Engine | [`dashboard/README.md`](./src/domain/dashboard/README.md) |
| `src/domain/tasks/` | 5-Level Tasks, Cycle-Safe DAGs &amp; Cascade Hooks | [`tasks/README.md`](./src/domain/tasks/README.md) |
| `src/domain/planning/` | 4-Horizon Plans, TimeBlocks &amp; Capacity Math | [`planning/README.md`](./src/domain/planning/README.md) |
| `src/domain/results/` | Multi-Horizon Analytics &amp; 3-Sheet ExcelJS `.xlsx` | [`results/README.md`](./src/domain/results/README.md) |
| `src/domain/analytics/` | 17 Live Velocity, Capacity, Risk &amp; Growth Endpoints | [`analytics/README.md`](./src/domain/analytics/README.md) |
| `src/domain/academics/` | ASTU Semesters, Courses, Exams &amp; Syllabus Depth | [`academics/README.md`](./src/domain/academics/README.md) |
| `src/domain/graduation/` | ASTU 5th-Year Academics &amp; Capstone Readiness | [`graduation/README.md`](./src/domain/graduation/README.md) |
| `src/domain/learning/` | Learning Tracks &amp; 5-Tier Skill Matrix | [`learning/README.md`](./src/domain/learning/README.md) |
| `src/domain/evidence/` | 16 Artifact Types &amp; Weekly Retro Context Loop | [`evidence/README.md`](./src/domain/evidence/README.md) |
| `src/domain/opportunities/` | 13-Stage Career &amp; Freelance CRM Pipeline | [`opportunities/README.md`](./src/domain/opportunities/README.md) |
| `src/domain/users/` | `OWNER`/`ADMIN`/`USER` RBAC Governance &amp; Provisioning | [`users/README.md`](./src/domain/users/README.md) |
| `src/domain/intelligence/` | AI Context Builder, Gemini/OpenAI/Grounded &amp; Two-Phase safety | [`intelligence/README.md`](./src/domain/intelligence/README.md) |
| `src/domain/integration/` | Bidirectional state cascades &amp; external sync adapters | [`integration/README.md`](./src/domain/integration/README.md) |
| `src/domain/automation/` | `DomainEventBus` &amp; loop-guarded automation rule engine | [`automation/README.md`](./src/domain/automation/README.md) |
| `src/config/` | Boot-Time Zod Env Guard &amp; Auth Cookie Policy | [`src/config/README.md`](./src/config/README.md) |
| `src/lib/` | Prisma Cold-Start Retry, `AsyncLocalStorage` Profiler &amp; Pino | [`src/lib/README.md`](./src/lib/README.md) |
| `src/utils/` | Argon2id, `AES-256-GCM` Vault, `AppError` &amp; JSON Envelopes | [`src/utils/README.md`](./src/utils/README.md) |
| `src/services/` | Audit Secret Redaction, `/ready` Probe &amp; DTOs | [`src/services/README.md`](./src/services/README.md) |
| `src/scripts/` | Owner Bootstrap, Session Purge &amp; DB Introspection CLI | [`src/scripts/README.md`](./src/scripts/README.md) |
| `src/repositories/` | Encapsulated Prisma data-access rules &amp; patterns | [`src/repositories/README.md`](./src/repositories/README.md) |
| `src/schemas/` | Endpoint-specific Zod validators | [`src/schemas/README.md`](./src/schemas/README.md) |
| `src/middleware/` | Security headers, 3 rate-limiters, `Server-Timing`, Auth &amp; Zod guard | [`middleware/README.md`](./src/middleware/README.md) |
| `prisma/` | 46-model relational schema (`schema.prisma`), migrations & seeds | [`prisma/README.md`](./prisma/README.md) |
| `src/__tests__/` | 21 API Vitest suites covering IDOR, cycles, AI & `.xlsx` export | [`__tests__/README.md`](./src/__tests__/README.md) |
