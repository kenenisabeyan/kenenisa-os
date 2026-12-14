<div align="center">

<a href="../../../../../docs/architecture/README.md">
  <img src="../../../../../docs/assets/architecture-growth-career.svg" alt="KENENISA OS Learning Tracks and Skill Matrix" width="100%" />
</a>

<br />

[![API Domain](https://img.shields.io/badge/←_Domain_Layer-0F172A?style=for-the-badge)](../README.md)
[![Learning API](https://img.shields.io/badge/Learning_API-3AB1EC?style=for-the-badge)](../../../../../docs/api/learning.md)
[![Skills API](https://img.shields.io/badge/Skills_API-6366F1?style=for-the-badge)](../../../../../docs/api/skills.md)

</div>

# 🧠 Learning Tracks & Skill Matrix (`apps/api/src/domain/learning`)

Dual-router domain module serving both **`/api/v1/learning`** (structured courses, books, tutorials &amp; timed practice logs) and **`/api/v1/skills`** (5-tier capability matrix `BEGINNER → EXPERT`).

---

## ⚙️ Functional Endpoints (`learning.routes.ts`)

| Router Prefix | Supported Operations |
| :--- | :--- |
| **`/api/v1/skills`** | List, create, retrieve, update &amp; archive skills (`SkillLevel`, `SkillRelevance: PRIMARY / SECONDARY`) |
| **`/api/v1/learning`** | CRUD `LearningItem` tracks, aggregate `/metrics`, state transitions (`/start`, `/pause`, `/complete`, `/reopen`), `/activities` minute logs, and bidirectional `/skills` linkage |

---

## 🔗 Event Bus Integration

Logging a study session emits `learning.recorded` onto [`DomainEventBus`](../automation/README.md), automatically triggering configured automation workflows and skill-progression telemetry.
