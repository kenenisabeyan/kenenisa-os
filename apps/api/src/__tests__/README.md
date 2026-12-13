<div align="center">

[![API Workspace](https://img.shields.io/badge/←_apps/api-0F172A?style=for-the-badge)](../../README.md)
[![Testing Strategy](https://img.shields.io/badge/Testing_Strategy-22C55E?style=for-the-badge)](../../../../docs/architecture/testing.md)
[![CI Pipeline](https://img.shields.io/badge/GitHub_Actions-CI-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)](../../../../.github/workflows/ci.yml)

</div>

# 🧪 API Integration & Unit Test Architecture (`apps/api/src/__tests__`)

Comprehensive **21-suite Vitest + Supertest verification battery** asserting domain invariants, Anti-IDOR isolation, DAG cycle rejection, Excel binary generation, and AI safety proposals.

---

## 🗂️ Complete Test Suite Catalog (`21 Suites`)

| Suite Category | Test Files | Verified Guarantees |
| :--- | :--- | :--- |
| **Security, Auth & RBAC** | `auth.test.ts`, [`users.test.ts`](./users.test.ts) | Argon2id hashing, HttpOnly cookie flow, `OWNER`/`ADMIN` gates (`403` for `USER`), session revocation |
| **Strategy & Task DAG** | `domain.test.ts`, `tasks.test.ts`, `dashboard.test.ts` | Workstream/Goal/Project IDOR isolation, 5-level subtasks, cycle detection, 100-pt NBA determinism |
| **Multi-Horizon & Export** | `planning.test.ts`, `multi-horizon-planning.test.ts`, `analytics.test.ts`, `result-intelligence-excel.test.ts` | Non-overlapping `TimeBlock` checks, capacity math, ExcelJS `.xlsx` binary workbook streaming |
| **ASTU & Mastery Pillars** | `graduation.test.ts`, `learning.test.ts`, `evidence.test.ts`, `reviews.test.ts`, `opportunity.test.ts` | ASTU 7-course GPA readiness, skill graph tracking, evidence linking, weekly retro aggregation |
| **AI Core, Automation & Infra** | `intelligence.test.ts`, `ai-cross-module-evaluation.test.ts`, `automation-engine.test.ts`, `integrations.test.ts`, `performance-profiler.test.ts`, `database.test.ts`, `health.test.ts` | Prompt sanitization, `PROPOSE → CONFIRM` guard, event cascades, microsecond profiler & `/ready` probes |

---

## ▶️ Execution & Environment Requirements

```bash
# Run full API test battery against configured PostgreSQL instance
npm test --workspace=@kenenisa-os/api

# Run single suite (e.g. RBAC users suite)
npm test --workspace=@kenenisa-os/api -- src/__tests__/users.test.ts
```

> [!NOTE]
> Integration suites bind ephemeral loopback HTTP sockets via `supertest` and connect to `DATABASE_URL`; restricted sandboxes that block `127.0.0.1` binds require standard host network/loopback execution (see [`.github/workflows/ci.yml`](../../../../.github/workflows/ci.yml) Postgres service config).
