<div align="center">

<a href="../../../../../docs/architecture/README.md">
  <img src="../../../../../docs/assets/architecture-growth-career.svg" alt="KENENISA OS Compounding Mastery and Analytics Telemetry" width="100%" />
</a>

<br />

[![API Domain](https://img.shields.io/badge/←_Domain_Layer-0F172A?style=for-the-badge)](../README.md)
[![Analytics Spec](https://img.shields.io/badge/Analytics_API-3AB1EC?style=for-the-badge)](../../../../../docs/api/analytics.md)
[![Test Suite](https://img.shields.io/badge/Tests-analytics.test.ts-22C55E?style=for-the-badge)](../../__tests__/analytics.test.ts)

</div>

# 📈 Analytics & Velocity Telemetry Engine (`apps/api/src/domain/analytics`)

Exposes **17 read-only aggregation endpoints** under `/api/v1/analytics` measuring execution trends, capacity adherence, blocked debt, learning curves, and career pipeline telemetry.

---

## 🗂️ Telemetry Endpoint Surface (`analytics.routes.ts`)

| Telemetry Cluster | Mounted Routes (`/api/v1/analytics/*`) |
| :--- | :--- |
| **Execution Velocity** | `GET /overview`, `/execution/trend`, `/projects`, `/goals`, `/workstreams` |
| **Capacity &amp; Risk** | `GET /planning`, `/capacity`, `/overdue`, `/blocked` |
| **Mastery &amp; Proof** | `GET /learning`, `/learning/trend`, `/skills`, `/evidence`, `/evidence/trend` |
| **Retrospective &amp; Career** | `GET /reviews`, `/weekly-history`, `/opportunities` |

> [!NOTE]
> All analytics projections are derived live from PostgreSQL truth using owner-scoped queries (`requireAuth` + `req.user.id`), preventing contradictory cached summary drift.
