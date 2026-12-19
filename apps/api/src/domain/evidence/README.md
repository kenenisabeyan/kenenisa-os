<div align="center">

<a href="../../../../../docs/architecture/README.md">
  <img src="../../../../../docs/assets/architecture-growth-career.svg" alt="KENENISA OS Proof-of-Work Evidence and Weekly Reviews" width="100%" />
</a>

<br />

[![API Domain](https://img.shields.io/badge/←_Domain_Layer-0F172A?style=for-the-badge)](../README.md)
[![Evidence API](https://img.shields.io/badge/Evidence_API-22C55E?style=for-the-badge)](../../../../../docs/api/evidence.md)
[![Reviews API](https://img.shields.io/badge/Reviews_API-6366F1?style=for-the-badge)](../../../../../docs/api/reviews.md)

</div>

# 🧾 Proof-of-Work Evidence & Weekly Reviews (`evidence/` & `reviews/`)

Closes the execution feedback loop by linking verifiable artifacts (**Evidence Engine**) into factual retrospective reflections (**Weekly Review Engine**).

---

## 📎 Evidence Artifact Linker (`evidence.routes.ts`)

Supports `16` verified artifact types (`GITHUB_REPOSITORY`, `GIT_COMMIT`, `DEPLOYMENT`, `PROJECT`, `DOCUMENT`, `CERTIFICATE`, `CLIENT_DELIVERY`, `PROTOTYPE`, `RESEARCH_RESULT`, etc.) with polymorphic junction tables linking artifacts cleanly to:
- **`/api/v1/evidence/:id/tasks`** (`EvidenceTask`)
- **`/api/v1/evidence/:id/projects`** (`EvidenceProject`)
- **`/api/v1/evidence/:id/learning-items`** (`EvidenceLearningItem`)
- **`/api/v1/evidence/:id/skills`** (`EvidenceSkill`)

Creating proof-of-work emits `evidence.created` onto [`DomainEventBus`](../automation/README.md) for reactive rules.

---

## 🔄 Weekly Retrospective Engine (`../reviews/review.routes.ts`)

- **`GET /api/v1/reviews/weekly/context`**: Aggregates live PostgreSQL week metrics (completed tasks, capacity hours, evidence count) before the user writes retrospective takeaways — eliminating manual memory errors.
- **`POST /weekly/:id/{complete,reopen}`**: Formalizes weekly reflection lifecycle (`DRAFT ↔ COMPLETED`).
