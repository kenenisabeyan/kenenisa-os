<div align="center">

<a href="../README.md">
  <img src="../assets/docs-portal-banner.svg" alt="KENENISA OS REST API v1 Reference" width="100%" />
</a>

<br />

[![Root](https://img.shields.io/badge/←_Root-0F172A?style=for-the-badge&logo=github)](../../README.md)
[![Docs Portal](https://img.shields.io/badge/Docs_Portal-3AB1EC?style=for-the-badge)](../README.md)
[![Architecture](https://img.shields.io/badge/Architecture-6366F1?style=for-the-badge)](../architecture/README.md)
[![API Workspace](https://img.shields.io/badge/apps/api-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](../../apps/api/README.md)

</div>

# 📡 REST API v1 Reference — KENENISA OS

**Base Prefix:** `/api/v1` &nbsp;•&nbsp; **Local Dev:** `http://localhost:3000/api/v1` &nbsp;•&nbsp; **Auth:** HTTP-Only Session Cookie (`auth_session`)

---

## 📦 Standard Response Envelopes

Every endpoint returns deterministic JSON envelopes paired with an `X-Request-ID` trace header and `Server-Timing` metrics (`total` + `db` query time/count).

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>✅ Success Envelope</strong>
      <pre lang="json">{
  "success": true,
  "statusCode": 200,
  "message": "Operation completed",
  "data": { ... }
}</pre>
    </td>
    <td width="50%" valign="top">
      <strong>⚠️ Error Envelope</strong>
      <pre lang="json">{
  "success": false,
  "statusCode": 400,
  "message": "Human-readable reason",
  "error": {
    "code": "VALIDATION_ERROR",
    "details": [ ... ]
  }
}</pre>
    </td>
  </tr>
</table>

---

## 🗂️ Detailed Endpoint Specifications (`12 Modules`)

| Domain Area | Mount Prefix | Auth | Specification |
| :--- | :--- | :--- | :--- |
| **Authentication & Sessions** | `/api/v1/auth` | Public / Cookie | [`authentication.md`](./authentication.md) |
| **Command Center & NBA** | `/api/v1/dashboard` | Required | [`dashboard.md`](./dashboard.md) |
| **Workstreams, Goals, Projects & Milestones** | `/api/v1/{workstreams,goals,projects,milestones}` | Required | [`domain.md`](./domain.md) |
| **Tasks, Subtasks & DAG Dependencies** | `/api/v1/tasks` | Required | [`tasks.md`](./tasks.md) |
| **Daily/Weekly Planning & TimeBlocks** | `/api/v1/planning` | Required | [`planning.md`](./planning.md) |
| **Learning Tracks & Activity Logs** | `/api/v1/learning` | Required | [`learning.md`](./learning.md) |
| **Skill Matrix & Progress Tracking** | `/api/v1/skills` | Required | [`skills.md`](./skills.md) |
| **Evidence & Proof-of-Work Artifacts** | `/api/v1/evidence` | Required | [`evidence.md`](./evidence.md) |
| **Weekly Retrospectives & Reviews** | `/api/v1/reviews` | Required | [`reviews.md`](./reviews.md) |
| **Analytics & Utilization Curves** | `/api/v1/analytics` | Required | [`analytics.md`](./analytics.md) |
| **Career & Freelance Opportunities** | `/api/v1/opportunities` | Required | [`opportunities.md`](./opportunities.md) |
| **AI Intelligence Core & Memory** | `/api/v1/intelligence` | Required | [`intelligence.md`](./intelligence.md) |

---

## ⚡ Complete `/api/v1` Router Surface (`21 Mounted Routers`)

All routes registered in [`apps/api/src/routes/v1/index.ts`](../../apps/api/src/routes/v1/index.ts):

<details>
<summary><strong>Click to view all Infrastructure, Extended Domain & Core Endpoints</strong></summary>

### Infrastructure & Telemetry Probes
| Path | Method | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| `/api/v1/health` | `GET` | None | Base API liveness status (`skip` rate limiter) |
| `/api/v1/live` | `GET` | None | Lightweight process liveness check |
| `/api/v1/ready` | `GET` | None | PostgreSQL connectivity & system readiness probe |
| `/api/health` | `GET` | None | Legacy alias for hosting health probes |
| `/api/v1/performance/*` | `GET` | Session | API & microsecond DB query performance telemetry |

### Auth & User Administration
| Path | Method | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| `/api/v1/auth/login` | `POST` | None | Authenticate & issue `HttpOnly` cookie (`auth_session`) |
| `/api/v1/auth/logout` | `POST` | Optional | Revoke current session & clear cookie |
| `/api/v1/auth/logout-all` | `POST` | Session | Revoke all active user sessions |
| `/api/v1/auth/me` | `GET` | Session | Retrieve authenticated user profile & settings |
| `/api/v1/auth/profile` | `PATCH` | Session | Update user profile details |
| `/api/v1/auth/settings` | `GET` / `PATCH` | Session | Manage capacity budgets, timezone & workspace defaults |
| `/api/v1/auth/change-password` | `POST` | Session | Rotate credentials with current password verification |
| `/api/v1/auth/forgot-email` | `POST` | None | Name-based account discovery |
| `/api/v1/auth/forgot-password` / `reset-password` | `POST` | None | 6-digit recovery token issuance & password reset |
| `/api/v1/users/*` | `GET` / `POST` / `PATCH` / `DELETE` | `OWNER` / `ADMIN` | Multi-user RBAC provisioning & account controls |

### Extended Domain Modules
- **`/api/v1/results/*`** — Cross-horizon planning outcomes, snapshots & styled `.xlsx` workbook exports ([Results Spec](../results-workspace.md)).
- **`/api/v1/graduation/*`** — 5th-year ASTU graduation readiness countdown & workspace initialization.
- **`/api/v1/academics/*`** — Academic semesters, courses, exam dates, assignments & comprehension ratings.
- **`/api/v1/integrations/*`** — Provider connections (`GOOGLE_CALENDAR`, `GMAIL`, `GITHUB`, `GOOGLE_DRIVE`, `CUSTOM_WEBHOOK`) & sync logs.

</details>
