<div align="center">

[![Root](https://img.shields.io/badge/←_Root-0F172A?style=for-the-badge&logo=github)](../../README.md)
[![Architecture Hub](https://img.shields.io/badge/Architecture_Hub-3AB1EC?style=for-the-badge)](./README.md)
[![Frontend Architecture](https://img.shields.io/badge/Frontend-6366F1?style=for-the-badge)](./frontend-architecture.md)
[![Maintenance Playbook](https://img.shields.io/badge/Maintenance-22C55E?style=for-the-badge)](../maintenance.md)

</div>

# 🏛️ System, Technology & Logical Architecture Overview

**KENENISA OS** is an enterprise-architected personal engineering, ASTU 5th-year academic, career pipeline, and grounded AI operating system structured as a strict **npm workspaces monorepo** (`apps/web`, `apps/api`, `packages/shared`).

---

## 🛠️ Complete Technology Stack Matrix

| Architectural Tier | Technologies &amp; Verified Versions | Role &amp; Architectural Rationale |
| :--- | :--- | :--- |
| **Web Runtime &amp; Language** | `React 19.0`, `React DOM 19.0`, `TypeScript 5.5+` | Concurrent SPA UI with `flushSync` View Transition frame commits &amp; strict DTO safety |
| **Frontend Routing &amp; Bundler** | `React Router DOM 7.18.4`, `Vite 5.4` | Static public routes (`PublicLayout`) + lazy chunk splitting (`lazyWithRetry`) for `/app/*` |
| **Styling &amp; GPU Motion** | `Tailwind CSS 3.4`, `clsx 2.1.1`, `tailwind-merge 3.7` | Utility design tokens + Houdini `@property`, View Transitions &amp; `@supports (animation-timeline)` |
| **Backend API Runtime** | `Node.js >= 20`, `Express 4.21`, `TypeScript` (ESM) | Modular monolith REST server (`/api/v1/*`) with `10s` bounded graceful shutdown |
| **Persistence &amp; Schema** | `PostgreSQL 16` (`Neon` / `Docker`), `Prisma ORM 6.19.3` | `46` models, `30` enums, transactional ACID writes &amp; `3x` serverless cold-start backoff |
| **Security &amp; Cryptography** | `Argon2 0.45.1` (`Argon2id`), `Helmet 8.3`, `express-rate-limit 8.7`, `CORS 2.8.5`, `cookie-parser 1.4.7`, Node `crypto` (`SHA-256`, `AES-256-GCM`) | Memory-hard password hashing, `HttpOnly` cookie sessions, RBAC (`OWNER`/`ADMIN`/`USER`), encrypted integration tokens &amp; 3-tier rate limits |
| **Contracts &amp; Serialization** | `Zod 3.23`, `ExcelJS 4.4`, `dotenv 16.4` | Shared validation parity via `@kenenisa-os/shared` &amp; styled 3-sheet `.xlsx` reporting |
| **AI Core &amp; Telemetry** | `OpenAI SDK 7.47`, Gemini REST Adapter, `GroundedReasoningEngine`, `Pino 10.3.1`, `AsyncLocalStorage`, `process.hrtime.bigint()` | Resilient provider factory with automatic DB-grounded fallback, microsecond SQL spans &amp; `Server-Timing` headers |
| **Testing &amp; Code Quality** | `Vitest 2.1`, `Supertest 7.0`, `jsdom 29.1.1`, `Playwright 1.47`, `ESLint 9`, `Prettier 3.3`, `tsx 4.19` | `21` API suites, `16` Web suites (`64` tests), `10` Playwright E2E specs, zero-warning CI lint |
| **Hosting &amp; Delivery** | `Vercel` ([`vercel.json`](../../vercel.json)), `Render` ([`render.yaml`](../../render.yaml)), `Docker` + `Nginx`, `GitHub Actions` ([`ci.yml`](../../.github/workflows/ci.yml)) | Edge CDN SPA caching (`no-store` HTML, immutable assets), PaaS API hosting &amp; 3-stage CI |

---

## 🧩 Logical Architecture Layers

```mermaid
flowchart TB
    subgraph L1 ["1. Edge & Delivery Logic"]
        Vercel["Vercel Edge Headers (no-store HTML, 1y immutable JS/CSS)"]
        LazyRetry["lazyWithRetry() Stale-Chunk Recovery"]
    end

    subgraph L2 ["2. Client Presentation & State Logic (apps/web)"]
        Router["PublicLayout (4 Static) + ProtectedRoute /app/* (27 Lazy incl. Users RBAC) + Auth Recovery (3)"]
        Motion["runViewTransition() + Pinned Chrome (.vt-*) + easeOutQuint Smooth Scroll + 320px Reveal"]
        Transport["api-client.ts (45s GET Cache • Dedup • 60s Cold Wake • Server-Timing)"]
    end

    subgraph L3 ["3. Security Gateway & Middleware Logic (apps/api)"]
        Sec["Helmet -> CORS -> 3-Tier RateLimit (100/20/30) -> X-Request-ID -> Pino Server-Timing"]
        Auth["requireAuth (SHA-256 cookie/Bearer) -> requireRole(OWNER/ADMIN/USER) -> Zod Validate"]
    end

    subgraph L4 ["4. 21 Modular Monolith Domain Engines & Cascades"]
        Strat["6-Tier Hierarchy: Workstream -> Goal -> Project -> Milestone -> Task DAG -> TimeBlock"]
        NBA["100-Pt Deterministic NBA + Overlap Guard + ASTU Academics + Graduation"]
        AI["AIProviderFactory (Gemini/OpenAI/Grounded) + PROPOSE->CONFIRM Safety Shield"]
        Bus["InternalCascadeService & DomainEventBus (MAX_CASCADE_DEPTH = 3) + ExcelJS Export"]
    end

    subgraph L5 ["5. Persistence & Self-Healing Data Logic (Prisma + PostgreSQL)"]
        Tx["userId Anti-IDOR Scoping + ACID $transaction (e.g. Atomic User + UserSettings)"]
        Retry["Prisma $allOperations Proxy (3x Exponential Backoff on P1001/P1002/P1008/P1017/57P01)"]
    end

    L1 --> L2 --> L3 --> L4 --> L5
```

### Key Logical Invariants & Domain Flows
1. **Strict RBAC & Independent Users Menu (`OWNER` / `ADMIN` vs `USER`)**:
   - All `/api/v1/users` endpoints enforce `requireAuth` + `requireRole('OWNER', 'ADMIN')` server-side while `/app/users` (`UsersPage`) provides a standalone UI directory gated in `Sidebar`, `GlobalSearchModal`, and `QuickActionModal` (preventing self-deactivation, self-role downgrade, and self-deletion).
2. **Deterministic Strategy & Execution Logic**:
   - Tasks reject circular DAG dependencies (`DEPENDENCY_CYCLE_DETECTED`), enforce max 5-level subtask nesting, block premature starts (`TASK_HAS_UNRESOLVED_DEPENDENCIES`), rank candidates deterministically on a 100-point rubric, and cascade completion up through `Milestones → Projects`.
3. **Time & Capacity Mathematical Logic**:
   - Plans span 4 aligned horizons (`Year → Month → Week → Day`) and reject overlapping `TimeBlock` mutations (`TIME_BLOCK_CONFLICT`) using $A.\text{startAt} < B.\text{endAt} \land A.\text{endAt} > B.\text{startAt}$.
4. **Two-Phase Grounded AI Reasoning**:
   - `PageAiCopilot` & `/app/intelligence` inject live PostgreSQL metrics and user memory with mandatory `PROPOSE → CONFIRM` user approval before any state write executes.

---

## 🔗 Deep-Dive Architecture & Operations Links

- **Backend Layering & 21 Domain Modules**: [`backend-architecture.md`](./backend-architecture.md) · [`apps/api/src/domain/README.md`](../../apps/api/src/domain/README.md)
- **Frontend SPA, View Transitions & Motion**: [`frontend-architecture.md`](./frontend-architecture.md) · [`apps/web/src/lib/README.md`](../../apps/web/src/lib/README.md)
- **Database ERD & 46 Prisma Models**: [`database.md`](./database.md) · [`apps/api/prisma/README.md`](../../apps/api/prisma/README.md)
- **System Maintenance, Hygiene & Recovery SOPs**: [`docs/maintenance.md`](../maintenance.md) · [`docs/production-runbook.md`](../production-runbook.md)
