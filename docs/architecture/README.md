<div align="center">

<a href="../README.md">
  <img src="../assets/architecture-blueprint.svg" alt="KENENISA OS Modular Monolith Architecture Blueprint" width="100%" />
</a>

<br />

[![Root](https://img.shields.io/badge/←_Root-0F172A?style=for-the-badge&logo=github)](../../README.md)
[![Docs Portal](https://img.shields.io/badge/Docs_Portal-3AB1EC?style=for-the-badge)](../README.md)
[![API Reference](https://img.shields.io/badge/API_Reference-3B82F6?style=for-the-badge)](../api/README.md)
[![8 MADR ADRs](https://img.shields.io/badge/8_ADRs-6366F1?style=for-the-badge)](../decisions/README.md)
[![Style](https://img.shields.io/badge/Pattern-Modular_Monolith-22C55E?style=for-the-badge)](#-architectural-style--package-boundaries)

<p>
  <a href="#-c4-system-context--cloud-topology">C4 Cloud Topology</a> &nbsp;•&nbsp;
  <a href="#-architectural-style--package-boundaries">Package Boundaries</a> &nbsp;•&nbsp;
  <a href="#-request-lifecycle--telemetry">Request Pipeline</a> &nbsp;•&nbsp;
  <a href="#-reactive-cascades--domain-event-bus">Event Cascades</a> &nbsp;•&nbsp;
  <a href="#-system-invariants--failure-contracts">Invariants</a> &nbsp;•&nbsp;
  <a href="#-architecture-specification-library">12 Specs</a>
</p>

</div>

---

# 🏛️ System Architecture Reference — KENENISA OS

**KENENISA OS** is engineered as a **Modular Monolith Monorepo** governed by strict compile-time contracts (`@kenenisa-os/shared`), deterministic domain algorithms, zero-trust multi-tenant `userId` scoping, and microsecond-level observability from browser route transitions down to PostgreSQL queries.

---

## 🌐 C4 System Context & Cloud Topology

<div align="center">
  <img src="../assets/architecture-c4-context.svg" alt="KENENISA OS C4 Production Context and Cloud Topology" width="100%" />
</div>

### Deployment & Boundary Matrix

| Plane | Service / Platform | Runtime & Protocol | Key Engineering Controls |
| :--- | :--- | :--- | :--- |
| **Edge Web SPA** | Vercel (`vercel.json`) | React 19, Vite 5, Tailwind v3, Router v7 | Static CDN caching, 45s GET cache/dedup, 60s Render wake-up timeout |
| **API Monolith** | Render (`render.yaml`) | Node.js 20+, Express 4, `trust proxy: 1` | 3-tier Rate Limiting (`Global: 100`, `Auth: 20`, `AI: 30`), Helmet, CORS |
| **Shared Contracts** | Workspace Package | TypeScript 5.5+ Project References, Zod | Compile-time & runtime validation parity between UI and API |
| **Primary Data Store** | Neon Cloud / Postgres 16 | Prisma ORM v6.19.3 (`46` Models, `30` Enums) | Automatic `3x` backoff retry on serverless wake-up, UUID PKs, TX isolation |
| **Intelligence & Sync** | Gemini / OpenAI / Grounded | HTTPS REST + Provider Adapter Interface | Context injection, `PROPOSE → CONFIRM` safety, GitHub/GCal/Gmail/Drive hooks |

---

## 🧱 Architectural Style & Package Boundaries

```mermaid
flowchart LR
    Web["🖥️ apps/web<br/>(React 19 SPA)"] -->|imports types & schemas| Shared["📦 packages/shared<br/>(Single Source of Truth)"]
    API["⚙️ apps/api<br/>(Express Modular Monolith)"] -->|imports types & schemas| Shared
    Web -.->|"HTTPS JSON /api/v1/* + HttpOnly Cookie<br/>NEVER direct code import"| API
    API -->|Prisma Singleton + Perf Hook| PG[("🐘 PostgreSQL 16")]
```

### Strict Unidirectional Dependency Rules
1. **`apps/web ↔ packages/shared` & `apps/api ↔ packages/shared`**: Both runtime apps consume `@kenenisa-os/shared` for shared DTOs and Zod validation schemas.
2. **No Cross-App Code Leakage**: `apps/web` communicates with `apps/api` exclusively through typed HTTP contracts in `apps/web/src/lib/api-client.ts` over `/api/v1/*`.
3. **Internal API Module Discipline**: HTTP routers validate inputs via Zod middleware before invoking controllers → domain services → Prisma/Cascade services. Controllers never execute raw database queries directly ([Domain Layer Spec](../../apps/api/src/domain/README.md)).

---

## ⚡ Request Lifecycle & Telemetry

<div align="center">
  <img src="../assets/architecture-request-lifecycle.svg" alt="KENENISA OS Request Lifecycle and Telemetry Architecture" width="100%" />
</div>

<details>
<summary><strong>📐 Interactive Mermaid Sequence Diagram — End-to-End API Execution & Server-Timing Flow</strong></summary>

```mermaid
sequenceDiagram
    autonumber
    participant UI as Browser / apiClient.ts
    participant Edge as Helmet + CORS + RateLimit
    participant Ctx as RequestId + AsyncLocalStorage
    participant Guard as requireAuth + Zod validate()
    participant Svc as Controller & Domain Service
    participant DB as Prisma Client ($allOperations)

    UI->>Edge: Request (/api/v1/*) + HttpOnly auth_session
    Edge->>Ctx: Pass rate tier & origin checks
    Ctx->>Ctx: Bind X-Request-ID & requestPerfStorage timing store
    Ctx->>Guard: Forward traced context
    Guard->>DB: SHA-256 tokenHash lookup (Session + User)
    DB-->>Guard: Authenticated req.user + role
    Guard->>Svc: Validated body / query / params (or 400 Fail-Fast)
    Svc->>DB: User-scoped Prisma query / $transaction (max 3 retries)
    DB-->>Svc: Record dbQueryCount & durationUs in AsyncLocalStorage
    Svc-->>UI: JSON Envelope + X-Request-ID + Server-Timing (total;dur, db;dur)
```

</details>

---

## 🔄 Reactive Cascades & Domain Event Bus

<div align="center">
  <img src="../assets/architecture-event-cascade.svg" alt="KENENISA OS Internal Cascade and Domain Event Bus Architecture" width="100%" />
</div>

Single state transitions in **KENENISA OS** propagate deterministically through [`InternalCascadeService`](../../apps/api/src/domain/integration/internal-cascade.service.ts) and [`DomainEventBus`](../../apps/api/src/domain/automation/domain-event-bus.ts) (`MAX_CASCADE_DEPTH = 3`):

<details>
<summary><strong>🧬 Interactive State Rollup Diagram — Task DAG → Milestone → Project Auto-Synchronization</strong></summary>

```mermaid
stateDiagram-v2
    [*] --> BLOCKED: Inserted with BLOCKS prerequisite
    [*] --> READY: Unblocked on creation
    BLOCKED --> READY: Prerequisite reaches DONE (Cascade)
    READY --> IN_PROGRESS: Owner /start action
    IN_PROGRESS --> DONE: Complete task
    DONE --> IN_PROGRESS: Reopen task

    state RollupEffects {
        [*] --> CheckMilestone
        CheckMilestone --> MilestoneREACHED: 100% sibling tasks DONE
        CheckMilestone --> MilestoneINPROGRESS: Any task reopened
        MilestoneREACHED --> ProjectCOMPLETED: 100% project milestones REACHED
        MilestoneINPROGRESS --> ProjectACTIVE: Any milestone reverted
    }

    DONE --> RollupEffects
```

</details>

---

## 🛡️ System Invariants & Failure Contracts

Architectural guarantees enforced structurally across services and database transactions:

| Architectural Concern | Guaranteed Invariant | Failure / Edge Handling | Verification |
| :--- | :--- | :--- | :--- |
| **DAG Acyclicity** | `TaskDependency` (`BLOCKS`) forms a strict Directed Acyclic Graph | DFS/BFS cycle check rejects circular inserts (`DEPENDENCY_CYCLE_DETECTED`) | `tasks.test.ts` |
| **Blocker Gating** | Blocked tasks cannot jump directly into `READY` or `IN_PROGRESS` | `/start` validates all blockers are `DONE`; rejects with `TASK_HAS_UNRESOLVED_DEPENDENCIES` | `tasks.test.ts` |
| **TimeBlock Integrity** | No overlapping user time allocations ($A.\text{start} < B.\text{end} \land A.\text{end} > B.\text{start}$) | Adjacent endpoints allowed; overlap throws HTTP `400 TIME_BLOCK_CONFLICT` | `planning.test.ts` |
| **Multi-Tenant Isolation** | Every row belongs strictly to `req.user.id` (Anti-IDOR) | Cross-user resource access yields `404 NotFound` / `403 Forbidden` | `domain.test.ts`, `users.test.ts` |
| **Cold-Start Resilience** | Serverless Neon wake-up delays never crash transient requests | Prisma proxy retries `P1001/P1002/P1008/P1017/57P01` up to `3x` with backoff | `src/lib/prisma.ts` |
| **AI State Safety** | LLM chat outputs cannot directly mutate PostgreSQL rows | Two-Phase `ActionProposalDto` requires explicit `POST /confirm` approval | `intelligence.test.ts` |
| **Deterministic Scoring** | NBA & Utilization scores are pure mathematical functions | Tie-broken strictly via `score → priority → dueDate → projectPrio → updatedAt → id` | `dashboard.test.ts` |

---

## 🎯 Deterministic Engines, Telemetry & RBAC Blueprints

<div align="center">
  <img src="../assets/architecture-nba-dag.svg" alt="KENENISA OS Deterministic Next Best Action and Task DAG Engine" width="100%" />
</div>

<br />

<div align="center">
  <img src="../assets/architecture-observability-resilience.svg" alt="KENENISA OS Cold-Start Fault Tolerance and Microsecond Telemetry" width="100%" />
</div>

<details>
<summary><strong>📐 Architecture Quality Scorecard &amp; C4 Component Matrix</strong></summary>

<br />

<div align="center">
  <img src="../assets/architecture-rbac-users.svg" alt="KENENISA OS RBAC Role Architecture" width="100%" />
</div>

<br />

<div align="center">
  <img src="../assets/architecture-functional-matrix.svg" alt="Functional Architecture Capability Map" width="100%" />
</div>

<br />

<div align="center">
  <img src="../assets/architecture-nfr-iso25010.svg" alt="ISO/IEC 25010 Non-Functional Quality Architecture" width="100%" />
</div>

<br />

<div align="center">
  <img src="../assets/architecture-cicd-pipeline.svg" alt="GitHub Actions CI/CD Quality Gate Pipeline" width="100%" />
</div>

<br />

<div align="center">
  <img src="../assets/architecture-crypto-error-matrix.svg" alt="Cryptographic Primitives and Error Normalization Matrix" width="100%" />
</div>

<br />

<div align="center">
  <img src="../assets/architecture-production-topology.svg" alt="Production SRE Health Probes and Lifecycle Architecture" width="100%" />
</div>

| Quality Attribute | Architectural Target | Enforced Mechanism | Module Guide |
| :--- | :--- | :--- | :--- |
| **Functional Specs** | Full `FR-01`–`FR-10` coverage | 21 domain slices &amp; 33 UI screens traced end-to-end | [`requirements/README.md`](../requirements/README.md) |
| **CI/CD Automation** | Zero-warning build &amp; DB tests | 3-stage GitHub Actions (`lint` → `postgres` → `docker`) | [`.github/workflows/README.md`](../../.github/workflows/README.md) |
| **Crypto &amp; Vault** | Zero plaintext credentials/tokens | `Argon2id` + `SHA-256` sessions + `AES-256-GCM` integration vault | [`apps/api/src/utils/README.md`](../../apps/api/src/utils/README.md) |
| **SRE &amp; Maintenance** | Bounded shutdown, cold-start &amp; hygiene | Zod env checks, `/api/v1/ready` 2s probe, CLI tools &amp; 10s `SIGTERM` drain | [`docs/maintenance.md`](../maintenance.md), [`scripts/README.md`](../../apps/api/src/scripts/README.md) |
| **Determinism** | Zero opaque prioritization | 5-axis 100-point NBA scorer + 6-key tie-breaker | [`dashboard/README.md`](../../apps/api/src/domain/dashboard/README.md) |
| **Graph Safety** | Zero circular task locks | DFS/BFS reachability + 5-level subtask depth guard | [`tasks/README.md`](../../apps/api/src/domain/tasks/README.md) |
| **Time &amp; Capacity** | Conflict-free multi-horizon plans | Non-overlapping `TimeBlock` checks &amp; Excel `.xlsx` exports | [`planning/README.md`](../../apps/api/src/domain/planning/README.md), [`results/README.md`](../../apps/api/src/domain/results/README.md) |
| **Observability** | Sub-millisecond span clarity | `AsyncLocalStorage` + `hrtime.bigint()` + `Server-Timing` | [`api/src/lib/README.md`](../../apps/api/src/lib/README.md) |
| **Resilience** | Cold-start immunity | Web `60s` timeout + Prisma `3x` exponential DB retry | [`web/src/lib/README.md`](../../apps/web/src/lib/README.md) |
| **Access Governance** | Fail-closed multi-tenancy | `requireRole('OWNER', 'ADMIN')` + `userId` scoping | [`users/README.md`](../../apps/api/src/domain/users/README.md) |
| **NFR &amp; Quality** | **`NFR-05`** | Strict compile parity &amp; `0` lint warnings | Composite TypeScript refs + ESLint `--max-warnings 0` + `21` API &amp; `16` Web (`66` tests) + `10` E2E specs | [`.github/workflows/README.md`](../../.github/workflows/README.md) |

</details>

---

## 📚 Architecture Specification Library (`12 Specs`)

### Core Platform & Layer Architecture
| Specification | Architectural Scope | Document |
| :--- | :--- | :--- |
| **System, Tech &amp; Logical Overview** | Complete tech stack, 5-layer logical architecture &amp; 6-tier hierarchy | [`system-overview.md`](./system-overview.md) |
| **Frontend Architecture** | React 19 SPA modules, routes, context providers, client cache & Tailwind tokens | [`frontend-architecture.md`](./frontend-architecture.md) |
| **Backend Architecture** | Express middleware chain, rate limiters, tracing & domain slicing | [`backend-architecture.md`](./backend-architecture.md) |
| **Domain Boundaries** | Strict module responsibilities across all domain pillars | [`domain-boundaries.md`](./domain-boundaries.md) |

### Persistence & Deterministic Engines
| Specification | Architectural Scope | Document |
| :--- | :--- | :--- |
| **Database Architecture** | PostgreSQL 16 indexing, UUID PKs, soft archival, UTC policy & transaction boundaries | [`database.md`](./database.md) |
| **Data Model & ERD** | Entity definitions & relations across all 46 Prisma models | [`data-model.md`](./data-model.md) |
| **Data Strategy** | Consistency rules, single-source derivation & audit trail strategy | [`data-strategy.md`](./data-strategy.md) |
| **Next Best Action Engine** | 100-point scoring weights & deterministic tie-breaking comparator | [`next-best-action.md`](./next-best-action.md) |
| **Capacity Engine** | Conflict detection math & daily/weekly utilization formulas | [`capacity-engine.md`](./capacity-engine.md) |
| **Task Dependencies** | Cycle detection graph traversal & auto-unblocking state machine | [`dependencies.md`](./dependencies.md) |

### Security & Verification Architecture
| Specification | Architectural Scope | Document |
| :--- | :--- | :--- |
| **Security Baseline** | Argon2id password policy, SHA-256 session tokens, CORS, Helmet & OWASP guardrails | [`security.md`](./security.md) |
| **Testing Architecture** | Unit, Supertest integration (`21` API suites), Web (`12` suites) & Playwright E2E (`10` specs) | [`testing.md`](./testing.md) |

> [!TIP]
> All historical design rationale and architectural trade-offs live chronologically inside [`docs/decisions/README.md`](../decisions/README.md) (`ADR 0001`–`0008`).
