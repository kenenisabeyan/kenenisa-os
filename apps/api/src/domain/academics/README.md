<div align="center">

<a href="../../../../../docs/architecture/README.md">
  <img src="../../../../../docs/assets/operating-loop.svg" alt="KENENISA OS ASTU 5th-Year Academics Engine" width="100%" />
</a>

<br />

[![API Domain](https://img.shields.io/badge/←_Domain_Layer-0F172A?style=for-the-badge)](../README.md)
[![Graduation Command](https://img.shields.io/badge/Graduation_Command-22C55E?style=for-the-badge)](../graduation/README.md)
[![Gradle/Test](https://img.shields.io/badge/Tests-graduation.test.ts-3AB1EC?style=for-the-badge)](../../__tests__/graduation.test.ts)

</div>

# 📚 ASTU 5th-Year Academics Engine (`apps/api/src/domain/academics`)

Dedicated university curriculum tracker managing semesters, engineering courses, exam dates, assignments, learning resources, and comprehension depth (`BEGINNER → EXPERT`).

---

## ⚙️ Functional Endpoints (`academic.routes.ts`)

| Route | Scope | Purpose |
| :--- | :--- | :--- |
| `GET / POST /api/v1/academics/semesters` | Semesters | Manages academic terms (linked cleanly via [`graduation/`](../graduation/README.md)) |
| `GET / POST / PATCH / DELETE /api/v1/academics/courses*` | Courses | Tracks syllabus study topics, scheduled exam dates, assignments, `AcademicStatus`, and `UnderstandingLevel` |

---

## 🔗 Integration with Graduation Command Center

Bootstrapped automatically alongside the `astu-graduation-2026-2027` workstream by [`GraduationService`](../graduation/README.md), ensuring 5th-year coursework contributes directly to graduation readiness telemetry.
