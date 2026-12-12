<div align="center">

[![API Workspace](https://img.shields.io/badge/←_apps/api-0F172A?style=for-the-badge)](../../README.md)
[![Domain Boundaries](https://img.shields.io/badge/Domain_Boundaries-3AB1EC?style=for-the-badge)](../../../../docs/architecture/domain-boundaries.md)

</div>

# 🧩 API Domain Modules (`21 Vertical Slices`)

Every business capability in `@kenenisa-os/api` lives as an isolated vertical domain slice under `src/domain/<module>/`.

---

## 📐 Standard Slice Anatomy

Each domain follows clean separation of concerns:

```text
<domain>/
├── <domain>.routes.ts       # Express router bindings + requireAuth + Zod validate()
├── <domain>.controller.ts   # HTTP request extraction + sendSuccess() formatting
├── <domain>.service.ts      # Business invariants, userId scoping & Prisma orchestration
└── (sub-engines)            # Pure algorithms (e.g., next-best-action, grounded AI engine)
```

### Architectural Invariants
- **Pure Domain Rules Enforced**: Circular dependency rejection (Tasks DAG), non-overlapping TimeBlock math (`startAt < endAt`), GPA/course evaluation, and deterministic 100-point NBA scoring live in testable services with zero controller bleed.
- **Mandatory Multi-Tenant Ownership**: Every query & mutation requires explicit `userId` ownership filtering before modifying state.

---

## 🗂️ Registered Domain Modules (`21 Modules`)

| Strategic & Execution | Planning & Time | Mastery & Growth | Intelligence & Platform |
| :--- | :--- | :--- | :--- |
| `workstreams/` | `planning/` | `academics/` | `intelligence/` (`context`, `memory`, `tools`, `safety`, `provider`) |
| `goals/` | `results/` (`.xlsx` Export) | `graduation/` | `automation/` (Event Bus Rules) |
| `projects/` | `reviews/` (Weekly Retro) | `learning/` | `integration/` (Cascade & External Sync) |
| `milestones/` | `analytics/` | `skills/` | `auth/` (Argon2id + Sessions + Recovery) |
| `tasks/` (DAG Blocker Safe) | — | `evidence/` | `users/` (Owner / Admin RBAC) |
| `dashboard/` (NBA Engine) | — | `opportunities/` | — |
