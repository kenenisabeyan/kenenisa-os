<div align="center">

<a href="../../../../docs/architecture/README.md">
  <img src="../../../../docs/assets/architecture-event-cascade.svg" alt="KENENISA OS Internal Cascade and Domain Event Bus Architecture" width="100%" />
</a>

<br />

[![API Workspace](https://img.shields.io/badge/←_apps/api-0F172A?style=for-the-badge)](../../README.md)
[![Architecture Hub](https://img.shields.io/badge/Architecture-3AB1EC?style=for-the-badge)](../../../../docs/architecture/README.md)
[![AI Core](https://img.shields.io/badge/AI_Core-A855F7?style=for-the-badge)](./intelligence/README.md)
[![Cascades](https://img.shields.io/badge/Cascades-22C55E?style=for-the-badge)](./integration/README.md)

</div>

# 🧩 API Domain Modules (`21 Vertical Slices`)

Every business capability in `@kenenisa-os/api` lives as an isolated vertical domain slice under `src/domain/<module>/`.

---

## 📐 Architectural Dependency Direction

```mermaid
flowchart LR
    Routes["Express Routes<br/>(requireAuth + Zod)"] --> Ctrl["Controller<br/>(HTTP Extract & Format)"]
    Ctrl --> Svc["Domain Service<br/>(Invariants & userId Scope)"]
    Svc --> Prisma["Prisma Client<br/>(Perf + Cold Retry)"]
    Svc --> Cascade["InternalCascadeService<br/>& DomainEventBus"]
    Cascade --> Auto["AutomationEngineService<br/>(Max Depth 3)"]
```

### Module Anatomy & Boundary Invariants
- **Strict Layering**: `Routes → Controller → Service → Cascade / Prisma`. Controllers never access `prisma` directly, and services never touch HTTP `req`/`res`.
- **Mandatory Multi-Tenant Ownership**: Every query & mutation requires explicit `userId` ownership filtering before reading or modifying state.
- **Pure Domain Algorithms**: Circular dependency detection (Tasks DAG), non-overlapping TimeBlock checks (`startAt < endAt`), and deterministic 100-point NBA scoring remain 100% unit-testable.

---

## 🗂️ Registered Domain Modules (`21 Modules`)

| Strategic &amp; Execution | Planning &amp; Time | Mastery &amp; Growth | Intelligence &amp; Platform |
| :--- | :--- | :--- | :--- |
| [`workstreams/`](./workstreams/README.md) | [`planning/`](./planning/README.md) (4-Horizon + TimeBlocks) | [`academics/`](./academics/README.md) | [`intelligence/`](./intelligence/README.md) (`context`, `memory`, `tools`, `safety`) |
| [`goals/`](./workstreams/README.md) | [`results/`](./results/README.md) (3-Sheet `.xlsx` Export) | [`graduation/`](./graduation/README.md) (ASTU Capstones) | [`automation/`](./automation/README.md) (`DomainEventBus` + Rule Engine) |
| [`projects/`](./workstreams/README.md) | [`reviews/`](./evidence/README.md) (Weekly Retro) | [`learning/`](./learning/README.md) (`items` + Activity Logs) | [`integration/`](./integration/README.md) (`InternalCascadeService` + Adapters) |
| [`milestones/`](./workstreams/README.md) | [`analytics/`](./analytics/README.md) (17 Telemetry APIs) | [`skills/`](./learning/README.md) (`BEGINNER → EXPERT`) | [`auth/`](./auth/README.md) (Argon2id + SHA-256 Sessions) |
| [`tasks/`](./tasks/README.md) (DAG + 5-Level) | — | [`evidence/`](./evidence/README.md) (16 Artifact Types) | [`users/`](./users/README.md) (`OWNER` / `ADMIN` / `USER` RBAC) |
| [`dashboard/`](./dashboard/README.md) (100-Pt NBA) | — | [`opportunities/`](./opportunities/README.md) (13-Stage CRM) | — |
