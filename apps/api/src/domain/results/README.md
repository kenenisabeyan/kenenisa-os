<div align="center">

<a href="../../../../../docs/architecture/README.md">
  <img src="../../../../../docs/assets/multi-horizon-planning.svg" alt="KENENISA OS Result Intelligence and Excel Export" width="100%" />
</a>

<br />

[![API Domain](https://img.shields.io/badge/←_Domain_Layer-0F172A?style=for-the-badge)](../README.md)
[![Excel Reporting](https://img.shields.io/badge/ExcelJS_Spec-22C55E?style=for-the-badge)](../../../../../docs/excel-reporting.md)
[![Test Suite](https://img.shields.io/badge/Tests-result--intelligence--excel-6366F1?style=for-the-badge)](../../__tests__/result-intelligence-excel.test.ts)

</div>

# 📊 Result Intelligence & ExcelJS Export (`apps/api/src/domain/results`)

Transforms raw multi-horizon execution and outcomes into verifiable analytical insights, period comparisons, and styled multi-sheet `.xlsx` workbooks (`13` endpoints under `/api/v1/results`).

---

## ⚙️ Functional Endpoints (`results.routes.ts`)

| Group | Routes | Purpose |
| :--- | :--- | :--- |
| **Analytical Synthesis** | `/`, `/overview`, `/trends`, `/recommendations`, `/patterns`, `/analysis`, `/timeline` | Longitudinal velocity, missed/blocked root causes &amp; empirical recommendations |
| **Breakdown &amp; Deltas** | `/comparison`, `/workstreams`, `/projects`, `/capacity-analysis` | Period-over-period comparisons and workstream allocation telemetry |
| **Workbook Preview &amp; Export** | `/export/preview`, `/export/xlsx` | Previews tabular model in-app or streams binary `.xlsx` file (`excel-export.service.ts`) |

---

## 🛡️ Export Data Contract & Verification Guarantees

- **3-Sheet Workbook Schema (`ExcelExportService`)**:
  1. **`Summary`** — 9 factual outcome metrics (`Total Planned`, `Completed`, `Partially Completed`, `Missed`, `Blocked`, `In Progress`, `Rescheduled`, `Cancelled`, `Unknown`).
  2. **`Outcomes`** — Traceable rows linking horizon, expected vs actual result, `OutcomeState`, `ResultSource` (`AUTOMATIC | USER_CONFIRMED | SYSTEM_VERIFIED`), workstream, goal, project, task, and evidence count.
  3. **`Recommendations`** — Prioritized factual system actions derived directly from analytical telemetry.
- **No Unverified Claims**: Outcome rows explicitly distinguish `PLANNED → OBSERVED → VERIFIED` states via PostgreSQL telemetry.
