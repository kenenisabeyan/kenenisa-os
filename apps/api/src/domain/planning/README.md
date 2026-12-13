<div align="center">

<a href="../../../../../docs/architecture/README.md">
  <img src="../../../../../docs/assets/multi-horizon-planning.svg" alt="KENENISA OS 4-Horizon Planning Cascade" width="100%" />
</a>

<br />

[![API Domain](https://img.shields.io/badge/←_Domain_Layer-0F172A?style=for-the-badge)](../README.md)
[![Capacity Spec](https://img.shields.io/badge/Capacity_Math-3AB1EC?style=for-the-badge)](../../../../../docs/architecture/capacity-engine.md)
[![Planning API](https://img.shields.io/badge/Planning_API-3B82F6?style=for-the-badge)](../../../../../docs/api/planning.md)

</div>

# 📅 Multi-Horizon Planning & Capacity Engine (`apps/api/src/domain/planning`)

Unifies 4 nested planning horizons (`YearPlan → MonthPlan → WeeklyPlan → DailyPlan`), collision-safe `TimeBlock` scheduling, capacity utilization math, and verifiable `PlanOutcome` tracking.

---

## ⚙️ Functional Scope (`planning.routes.ts`)

| Capability | Endpoints (`/api/v1/planning`) | Backing Service |
| :--- | :--- | :--- |
| **Multi-Horizon Overview** | `GET /overview`, `GET /summary/daily/:date?` | `multi-horizon.service.ts` |
| **Yearly &amp; Monthly Targets** | `GET/POST/PATCH /year*`, `/month*` | `year-plan.service.ts`, `month-plan.service.ts` |
| **Weekly &amp; Daily Execution** | `GET/POST/PATCH /weekly*`, `/daily*` | `weekly-plan.service.ts`, `daily-plan.service.ts` |
| **Scheduled Time Blocks** | `GET/POST/PATCH/DELETE /time-blocks*` | `time-block.service.ts` |
| **Capacity Telemetry** | `GET /capacity/daily`, `/capacity/weekly` | `capacity.service.ts` |
| **Outcome Verification** | `GET/POST/PATCH/DELETE /outcomes*`, `/confirm`, `/evidence` | `outcome-tracking.service.ts` |

---

## 🛡️ Non-Functional Mathematical Invariants

- **Strict Conflict Prevention**: Rejects overlapping time blocks whenever $A.\text{startAt} < B.\text{endAt} \land A.\text{endAt} > B.\text{startAt}$ with HTTP `400 TIME_BLOCK_CONFLICT` — adjacent blocks remain valid without silent auto-shifting.
- **Zero-Division Safe Utilization**: Returns `null` when user capacity is `0`; computes `overCapacity` flag directly against `480m` daily / `2,400m` weekly defaults (`UserSettings`).
- **Planning vs Execution Isolation**: Plans track intended effort cleanly without falsifying task completion states.
