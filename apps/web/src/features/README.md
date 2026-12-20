<div align="center">

[![Web Workspace](https://img.shields.io/badge/←_apps/web-0F172A?style=for-the-badge)](../../README.md)
[![Shared Types](https://img.shields.io/badge/Shared_Contracts-3178C6?style=for-the-badge)](../../../../packages/shared/README.md)
[![Client Lib](https://img.shields.io/badge/API_Client-6366F1?style=for-the-badge)](../lib/README.md)

</div>

# 🧩 Frontend Feature Data & Contract Layer (`apps/web/src/features`)

Feature-colocated API clients, auth context state, and Vitest domain contract test suites (**20 functional directories**).

---

## 🗂️ Feature API & Hook Catalog

| Domain Group | Feature Directories | Verified Suites |
| :--- | :--- | :--- |
| **Auth, Users RBAC &amp; Session Context** | `auth/` (`AuthContext.tsx`, `useAuth.ts`), `users/` (`api.ts`) | `auth/auth.test.ts` (`2`), `users/users.test.ts` (`7`) |
| **Strategy & Execution** | `dashboard/`, `domain/`, `workstreams/`, `goals/`, `projects/`, `milestones/`, `tasks/` | `domain/dashboard.test.ts` (`1`), `domain.test.ts` (`4`), `tasks.test.ts` (`5`) |
| **Planning, Analytics & Results** | `planning/`, `analytics/`, `results/`, `reviews/` | `domain/planning.test.ts` (`3`), `analytics.test.ts` (`9`), `reviews.test.ts` (`4`) |
| **ASTU, Learning & Career** | `graduation/`, `academics/`, `learning/`, `evidence/`, `opportunities/` | `domain/learning.test.ts` (`4`), `evidence.test.ts` (`4`), `opportunities.test.ts` (`6`) |
| **AI & External Sync** | `intelligence/`, `integrations/` | `domain/intelligence.test.ts` (`5`) |

---

## 🛡️ Architectural Guarantees

- All API functions route cleanly through [`apiClient`](../lib/api-client.ts), inheriting automatic GET cache hits (`45s` TTL), request deduplication, `credentials: 'include'` cookie transport, `60s` Render cold-start tolerance, and strict `@kenenisa-os/shared` DTO typing.
- Combined with `lib/*.test.ts` (`viewTransitions.test.ts`, `smoothScroll.test.ts`, `useScrollSpy.test.ts`, `dateTime.test.ts`), the frontend test suite runs **16 files / 66 deterministic Vitest assertions** with zero warnings.
