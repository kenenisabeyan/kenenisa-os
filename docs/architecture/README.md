<div align="center">

<a href="../README.md">
  <img src="../assets/architecture-blueprint.svg" alt="KENENISA OS Modular Monolith Architecture Blueprint" width="100%" />
</a>

<br />

[![Root](https://img.shields.io/badge/←_Root-0F172A?style=for-the-badge&logo=github)](../../README.md)
[![Docs Portal](https://img.shields.io/badge/Docs_Portal-3AB1EC?style=for-the-badge)](../README.md)
[![API Reference](https://img.shields.io/badge/API_Reference-3B82F6?style=for-the-badge)](../api/README.md)
[![ADRs](https://img.shields.io/badge/ADRs-6366F1?style=for-the-badge)](../decisions/README.md)

</div>

# 🏛️ Architecture Overview — KENENISA OS

**Architectural Style:** **Modular Monolith Monorepo** enforced by strict REST API (`/api/v1`), Zod contract validation, and PostgreSQL/Prisma persistence.

All backend domains run inside a single deployable Node.js service (`apps/api`) with crisp internal domain isolation — avoiding distributed-system overhead today while staying cleanly extractable tomorrow.

---

## 🧩 Monorepo Stack & Responsibilities

| Layer | Workspace | Stack | Core Responsibility |
| :--- | :--- | :--- | :--- |
| **Client UI** | [`apps/web`](../../apps/web/README.md) | React 19, Vite 5, Tailwind v3, Router v7 | Public marketing portal + 33-page authenticated OS shell |
| **API Server** | [`apps/api`](../../apps/api/README.md) | Node.js 20+, Express 4, Zod, Pino, ExcelJS | Middleware shield, 21 domain services, AI core & event cascade |
| **Contracts** | [`packages/shared`](../../packages/shared/README.md) | TypeScript 5.5+, Zod | Single-source DTO interfaces, validation schemas & constants |
| **Persistence** | `apps/api/prisma` | PostgreSQL 16+ (Neon Cloud), Prisma 6.19.3 | 46 relational models, 30 enums, ACID transactions & cascade rules |

---

## ⚙️ Backend Request Execution Pipeline

```mermaid
flowchart LR
    Req([Client HTTPS]) --> Sec["Helmet + CORS + RateLimit"]
    Sec --> Obs["X-Request-ID + Pino Logger"]
    Obs --> Auth["HttpOnly Cookie Session / Anti-IDOR"]
    Auth --> Zod["Zod Middleware Validator"]
    Zod --> Domain["Controller → Domain Service → Prisma TX"]
    Domain --> Timing["sendSuccess / ErrorHandler + Server-Timing"]
```

---

## 📚 Complete Architecture Library (`12 Specifications`)

### System & Layer Architecture
| Specification | Description | Link |
| :--- | :--- | :--- |
| **System Overview** | End-to-end structural blueprint & monorepo relationships | [`system-overview.md`](./system-overview.md) |
| **Frontend Architecture** | React 19 workspace layout, providers, API client cache & UI tokens | [`frontend-architecture.md`](./frontend-architecture.md) |
| **Backend Architecture** | Express 4 lifecycle, middleware chain, controllers & services | [`backend-architecture.md`](./backend-architecture.md) |
| **Domain Boundaries** | Strict module ownership rules across all 21 backend domains | [`domain-boundaries.md`](./domain-boundaries.md) |

### Data & Deterministic Engines
| Specification | Description | Link |
| :--- | :--- | :--- |
| **Database Architecture** | Connection pooling, Serverless timeouts & Prisma instrumentation | [`database.md`](./database.md) |
| **Data Model & ERD** | Entity relationships across Workstreams, Planning, Learning & AI | [`data-model.md`](./data-model.md) |
| **Data Strategy** | Consistency invariants, soft archiving & audit retention | [`data-strategy.md`](./data-strategy.md) |
| **Next Best Action Engine** | 100-point deterministic scoring & tie-breaking algorithm | [`next-best-action.md`](./next-best-action.md) |
| **Capacity Engine** | TimeBlock overlap invariants & daily/weekly utilization math | [`capacity-engine.md`](./capacity-engine.md) |
| **Task Dependencies** | Directed Acyclic Graph (DAG) cycle detection & blocker locking | [`dependencies.md`](./dependencies.md) |

### Security & Verification
| Specification | Description | Link |
| :--- | :--- | :--- |
| **Security Baseline** | Argon2id password hashing, SHA-256 session tokens & OWASP controls | [`security.md`](./security.md) |
| **Testing Strategy** | Vitest integration suites, Supertest HTTP checks & Playwright E2E | [`testing.md`](./testing.md) |

> [!NOTE]
> Major architectural trade-offs and rationales are recorded chronologically in [`docs/decisions/`](../decisions/README.md).
