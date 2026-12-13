<div align="center">

<a href="../../../../../docs/architecture/README.md">
  <img src="../../../../../docs/assets/operating-loop.svg" alt="KENENISA OS ASTU Graduation Command Center" width="100%" />
</a>

<br />

[![API Domain](https://img.shields.io/badge/←_Domain_Layer-0F172A?style=for-the-badge)](../README.md)
[![Academic Module](https://img.shields.io/badge/ASTU_Academics-3AB1EC?style=for-the-badge)](../academics)
[![Test Suite](https://img.shields.io/badge/Tests-graduation.test.ts-22C55E?style=for-the-badge)](../../__tests__/graduation.test.ts)

</div>

# 🎓 Graduation Command Center & ASTU Academics (`apps/api/src/domain/graduation`)

Dedicated 5th-year university execution engine orchestrating **ASTU coursework, individual & group final-year capstones, target countdown dates, and skill readiness**.

---

## ⚙️ Functional Scope (`graduation.routes.ts` + `academics/`)

- **Idempotent Workspace Bootstrap (`POST /api/v1/graduation/initialize`)**: Fast-paths if already present, otherwise idempotently upserts `astu-graduation-2026-2027` workstream (`priorityWeight: 10`), 6 strategic graduation goals, 2 flagship capstone projects (`individual-graduation-project` &amp; `group-graduation-project`), active semester, and 7 ASTU engineering courses.
- **Readiness Telemetry (`GET /api/v1/graduation/overview`)**: Computes verified progress across coursework, capstone deliverables, and NBA guidance.
- **Configurable Target Horizon (`PATCH /api/v1/graduation/settings`)**: Safely persists owner-configured graduation countdown target dates.
- **Coursework Tracking (`../academics`)**: Manages semester courses, exams, assignments, study topics, and comprehension depth (`BEGINNER → EXPERT`).

---

## 🛡️ Non-Functional Resilience

- **100% Idempotent Initialization**: Concurrent or repeated calls to `/initialize` safely skip redundant writes or upsert cleanly without duplicate rows or constraint errors.
- **Strict Tenant Isolation**: Every semester, course, capstone, and goal stays strictly bounded by `req.user.id`.
