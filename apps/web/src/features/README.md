<div align="center">

[![Web Workspace](https://img.shields.io/badge/←_apps/web-0F172A?style=for-the-badge)](../../README.md)
[![Shared Types](https://img.shields.io/badge/Shared_Contracts-3178C6?style=for-the-badge)](../../../../packages/shared/README.md)
[![Client Lib](https://img.shields.io/badge/API_Client-6366F1?style=for-the-badge)](../lib/README.md)

</div>

# 🧩 Frontend Feature Data & Contract Layer (`apps/web/src/features`)

Feature-colocated API clients, auth context state, and Vitest domain contract test suites (**19 functional directories**).

---

## 🗂️ Feature API & Hook Catalog

| Domain Group | Feature Directories | Verified Suites |
| :--- | :--- | :--- |
| **Auth & Session Context** | `auth/` (`AuthContext.tsx`, `useAuth.ts`) | `auth/auth.test.ts` (`2 tests`) |
| **Strategy & Execution** | `dashboard/`, `workstreams/`, `goals/`, `projects/`, `milestones/`, `tasks/` | `domain/dashboard.test.ts`, `domain.test.ts`, `tasks.test.ts` |
| **Planning, Analytics & Results** | `planning/`, `analytics/`, `results/`, `reviews/` | `domain/planning.test.ts`, `analytics.test.ts`, `reviews.test.ts` |
| **ASTU, Learning & Career** | `graduation/`, `academics/`, `learning/`, `evidence/`, `opportunities/` | `domain/learning.test.ts`, `evidence.test.ts`, `opportunities.test.ts` |
| **AI & External Sync** | `intelligence/`, `integrations/` | `domain/intelligence.test.ts` |

---

## 🛡️ Architectural Guarantees

- All API functions route cleanly through [`apiClient`](../lib/api-client.ts), inheriting automatic GET cache hits (`45s` TTL), request deduplication, `credentials: 'include'` cookie transport, and strict `@kenenisa-os/shared` DTO typing.
- `domain/*.test.ts` + `auth/auth.test.ts` verify request construction and response parsing deterministically via Vitest (`49/49` passing web tests).
