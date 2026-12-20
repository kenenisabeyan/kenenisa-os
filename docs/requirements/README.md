<div align="center">

<a href="../README.md">
  <img src="../assets/architecture-functional-matrix.svg" alt="KENENISA OS Functional Architecture Capability Map" width="100%" />
</a>

<br />

[![Root](https://img.shields.io/badge/←_Root-0F172A?style=for-the-badge&logo=github)](../../README.md)
[![Docs Portal](https://img.shields.io/badge/Docs_Portal-3AB1EC?style=for-the-badge)](../README.md)
[![Architecture](https://img.shields.io/badge/Architecture-6366F1?style=for-the-badge)](../architecture/README.md)
[![Product Baseline](https://img.shields.io/badge/Baseline_Matrix-22C55E?style=for-the-badge)](../strategic-product-baseline.md)
[![ISO/IEC 25010](https://img.shields.io/badge/Standard-ISO/IEC_25010-FF5A00?style=for-the-badge)](#-non-functional-requirements-isoiec-25010)

</div>

# 📋 Functional & Non-Functional Engineering Requirements

Formal **Systems Requirements & Quality Governance Specification** aligning KENENISA OS capabilities across **Functional Domains (`FR-01`–`FR-10`)** and **Non-Functional Quality Attributes (`NFR-01`–`NFR-07`, ISO/IEC 25010)**.

---

## 🧩 System Actors & Access Scope

| Actor Role | Access Level | Primary Responsibilities |
| :--- | :--- | :--- |
| **`OWNER`** | Root Administrative Tenant | Executes personal engineering, academic, planning, AI, and RBAC user management flows (`beyankenenisa@gmail.com` bootstrapped via `seed.ts`) |
| **`ADMIN`** | Privileged Workspace Manager | Provisions users & settings atomically, inspects directories (`/api/v1/users`) |
| **`USER`** | Isolated Tenant Workspace | Executes strictly scoped personal domains (`req.user.id`); blocked (`403`) from admin RBAC routes |
| **External Systems** | Controlled Adapters & Probes | Gemini / OpenAI LLMs, PostgreSQL (Neon), GitHub / Google Calendar / Gmail / Drive adapters, Custom Webhooks |

---

## ⚙️ Functional Requirements (`FR-01` – `FR-10`)

Every core workflow is backed by persisted Prisma models, Zod runtime schemas, REST `/api/v1/*` routes, and React 19 workspaces:

| ID | Functional Capability | Core Rules &amp; System Behavior | Backend Slice | Verification |
| :--- | :--- | :--- | :--- | :--- |
| **`FR-01`** | **Strategic Workstream Hierarchy** | Organizes execution across 7 weighted pillars (`Workstream → Goal → Project → Milestone`); rejects cross-workstream goal/project mismatches | [`workstreams`](../../apps/api/src/domain/workstreams), [`projects`](../../apps/api/src/domain/projects) | `domain.test.ts` |
| **`FR-02`** | **Task DAG &amp; Next Best Action** | Enforces 5-level max subtask nesting, DFS/BFS cycle rejection, `/start` blocker gating, smart `/reopen`, and 100-pt deterministic NBA ranking | [`tasks`](../../apps/api/src/domain/tasks/README.md), [`dashboard`](../../apps/api/src/domain/dashboard/README.md) | `tasks.test.ts`, `dashboard.test.ts` |
| **`FR-03`** | **4-Horizon Time &amp; Capacity Engine** | Unifies `Year → Month → Week → Day` plans with non-overlapping `TimeBlock` checks (`TIME_BLOCK_CONFLICT`) and `480m`/`2,400m` capacity math | [`planning`](../../apps/api/src/domain/planning/README.md) | `planning.test.ts`, `multi-horizon-planning.test.ts` |
| **`FR-04`** | **Results Intelligence &amp; Excel Export** | Classifies 9 verified outcome states, tracks multi-period trends, and streams formatted 3-sheet workbooks (`Summary`, `Outcomes`, `Recommendations`) via `ExcelJS` | [`results`](../../apps/api/src/domain/results/README.md), [`analytics`](../api/analytics.md) | `result-intelligence-excel.test.ts`, `analytics.test.ts` |
| **`FR-05`** | **ASTU 5th-Year &amp; Graduation** | Idempotently bootstraps Graduation 2026/2027 workspace, 6 goals, Individual + Group capstone projects, and 7 ASTU engineering courses | [`graduation`](../../apps/api/src/domain/graduation/README.md), [`academics`](../../apps/api/src/domain/academics) | `graduation.test.ts` |
| **`FR-06`** | **Skill Graph &amp; Learning Tracks** | Tracks courses/books/tutorials, cumulative practice minutes, and proficiency depth (`BEGINNER → EXPERT`) | [`learning`](../api/learning.md), [`skills`](../api/skills.md) | `learning.test.ts` |
| **`FR-07`** | **Proof-of-Work &amp; Weekly Reviews** | Links verifiable evidence (repos, deployments, certificates) to tasks/projects/skills and summarizes factual weekly retrospectives | [`evidence`](../api/evidence.md), [`reviews`](../api/reviews.md) | `evidence.test.ts`, `reviews.test.ts` |
| **`FR-08`** | **Career &amp; Freelance Pipeline** | Tracks opportunities (`DISCOVERED → ACCEPTED/ACTIVE`), activity logs, and direct skill/project/evidence linkages | [`opportunities`](../api/opportunities.md) | `opportunity.test.ts` |
| **`FR-09`** | **Grounded AI &amp; Copilot Proposals** | Resolves `Gemini → OpenAI → Grounded Engine`, injects live DB + `UserMemory`, and guards mutations behind Two-Phase `PROPOSE → CONFIRM` | [`intelligence`](../../apps/api/src/domain/intelligence/README.md) | `intelligence.test.ts`, `ai-cross-module-evaluation.test.ts` |
| **`FR-10`** | **Event Cascades, Sync &amp; RBAC Auth** | Auto-unblocks tasks &amp; rolls up Milestones/Projects (`InternalCascadeService`), triggers `AutomationRule` actions (`MAX_CASCADE_DEPTH = 3`), and manages Argon2id/RBAC/Recovery | [`integration`](../../apps/api/src/domain/integration/README.md), [`automation`](../../apps/api/src/domain/automation/README.md), [`users`](../../apps/api/src/domain/users/README.md) | `automation-engine.test.ts`, `auth.test.ts`, `users.test.ts` |

---

## 🛡️ Non-Functional Requirements (`ISO/IEC 25010`)

<div align="center">
  <img src="../assets/architecture-nfr-iso25010.svg" alt="KENENISA OS ISO/IEC 25010 Non-Functional Quality Architecture" width="100%" />
</div>

| Quality Characteristic | NFR ID | Quantitative Target / SLO | Implemented Engineering Control | Proof Module |
| :--- | :---: | :--- | :--- | :--- |
| **Performance Efficiency** | **`NFR-01`** | Zero cache-redundant waterfalls; sub-millisecond timing visibility; `0` initial hero scroll latency | `45s` in-memory GET TTL cache + in-flight request deduplication; lazy route chunks (`lazyWithRetry` + `AppShellPage`); `vercel.json` immutable assets; `Server-Timing` (`hrtime.bigint()`); slow-query warnings `&gt; 150ms`; `320px` `IntersectionObserver` pre-reveal + `1.5×` viewport reveal + `touch-action: pan-y` | [`apps/web/src/lib/README.md`](../../apps/web/src/lib/README.md), [`apps/api/src/lib/README.md`](../../apps/api/src/lib/README.md) |
| **Security &amp; Privacy** | **`NFR-02`** | Fail-closed auth; zero plaintext credentials; zero cross-tenant IDOR reads | `Argon2id` password hashing; `256-bit` random tokens stored solely as `SHA-256` hashes; `HttpOnly` + `Secure` + `SameSite` cookies; 3-tier `express-rate-limit` (`100` Global / `20` Auth / `30` AI per 15m); `helmet()`; strict Zod validation; `AuditLog` persistence | [`middleware/README.md`](../../apps/api/src/middleware/README.md), [`security.md`](../architecture/security.md) |
| **Reliability &amp; Fault Tolerance** | **`NFR-03`** | Graceful recovery from Neon DB &amp; Render cold starts without partial state writes | Prisma `$allOperations` retries transient failures (`P1001`, `P1002`, `P1008`, `P1017`, `57P01`, `ETIMEDOUT`, `ECONNRESET`) up to `3×` (`1.2s`/`2.4s`/`3.6s`); client `60s` cold-start timeout; `$transaction` isolation (`maxWait: 15s, timeout: 45s`); `10s` graceful `SIGTERM` shutdown | [`prisma.ts`](../../apps/api/src/lib/prisma.ts), [`api-client.ts`](../../apps/web/src/lib/api-client.ts) |
| **Observability &amp; Operability** | **`NFR-04`** | 100% HTTP-to-SQL correlation and live readiness probes | `X-Request-ID` middleware + Pino JSON logger; `AsyncLocalStorage` per-request SQL counter; `RouteProfiler` cold vs warm metrics; `/api/v1/health`, `/live`, `/ready`; `PerformanceInspectorModal` | [`observability.md`](../observability.md), [`performance-profiler.ts`](../../apps/api/src/lib/performance-profiler.ts) |
| **Maintainability &amp; Quality** | **`NFR-05`** | Strict compilation parity &amp; `0` lint warnings across all PRs | `npm workspaces` monorepo + composite TypeScript references (`@kenenisa-os/shared`); `eslint . --max-warnings 0`; Prettier check; `21` API + `16` Web (`66` tests) Vitest + `10` Playwright E2E suites | [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml), [`__tests__/README.md`](../../apps/api/src/__tests__/README.md) |
| **Usability &amp; Accessibility** | **`NFR-06`** | High contrast, consistent typography &amp; non-blocking UI feedback | Light canvas (`#F8FAFC`), crisp card hierarchy (`#FFFFFF`), `Roboto` scale (`300–700`), `ErrorBoundary`, `LoadingSkeleton`, `EmptyStateCard`, toast feedback, responsive `MobileNav` + `Sidebar` | [`design-system.md`](../design-system.md), [`components/README.md`](../../apps/web/src/components/README.md) |
| **Portability &amp; Evolvability** | **`NFR-07`** | Cloud-agnostic deployment across local Docker or PaaS serverless hosts | 2-stage Docker containers (`postgres:16-alpine`, `node:20-alpine`, `nginx:alpine`), Vercel SPA hosting, Render API hosting, Neon Cloud Postgres, and 8 MADR ADRs | [`docker/README.md`](../../docker/README.md), [`decisions/README.md`](../decisions/README.md) |

---

## 🔗 Traceability & Governance Links

- 📊 **[`strategic-product-baseline.md`](../strategic-product-baseline.md)** — Authoritative 28-domain audit & operational completeness verification
- 🗺️ **[`strategic-roadmap.md`](../strategic-roadmap.md)** — Execution priority roadmap (`NOW`, `NEXT`, `LATER`)
- 🧪 **[`system-qa.md`](../system-qa.md)** &amp; **[`product-evolution.md`](../product-evolution.md)** — QA release gates & empirical product evolution loop
