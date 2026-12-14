<div align="center">

<a href="../../../../../docs/architecture/README.md">
  <img src="../../../../../docs/assets/architecture-growth-career.svg" alt="KENENISA OS Career and Freelance Pipeline Architecture" width="100%" />
</a>

<br />

[![API Domain](https://img.shields.io/badge/←_Domain_Layer-0F172A?style=for-the-badge)](../README.md)
[![Opportunities API](https://img.shields.io/badge/Opportunities_API-FFD700?style=for-the-badge)](../../../../../docs/api/opportunities.md)
[![Test Suite](https://img.shields.io/badge/Tests-opportunity.test.ts-22C55E?style=for-the-badge)](../../__tests__/opportunity.test.ts)

</div>

# 💼 Career & Freelancing Pipeline (`apps/api/src/domain/opportunities`)

Structured career, contract, internship, research, and freelance CRM connecting market opportunities directly to verified engineering skills, projects, tasks, and proof-of-work evidence.

---

## 🔄 Pipeline Stage Machine (`opportunity.routes.ts`)

```text
DISCOVERED ──▶ EVALUATING ──▶ PREPARING ──▶ APPLIED ──▶ IN_DISCUSSION ──▶ INTERVIEW ──▶ OFFERED ──▶ ACCEPTED ──▶ ACTIVE ──▶ COMPLETED
                                                                                                                  └─▶ REJECTED / WITHDRAWN / ARCHIVED
```

- **Dedicated Action Routes**: Explicit `POST /:id/{evaluate,prepare,apply,discuss,interview,offer,accept,start,complete,reject,withdraw,archive}` transitions enforce clean state tracking.
- **Urgent Triage Views**: `GET /follow-ups` and `GET /deadlines` surface actionable dates alongside timeline `activities`.
- **Portfolio Traceability**: Links each opportunity directly to `skills/`, `projects/`, `evidence/`, and `tasks/`.
