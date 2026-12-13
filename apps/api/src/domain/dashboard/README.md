<div align="center">

<a href="../../../../../docs/architecture/README.md">
  <img src="../../../../../docs/assets/architecture-nba-dag.svg" alt="KENENISA OS Deterministic Next Best Action and Task DAG Engine" width="100%" />
</a>

<br />

[![API Domain](https://img.shields.io/badge/←_Domain_Layer-0F172A?style=for-the-badge)](../README.md)
[![NBA Architecture](https://img.shields.io/badge/NBA_Spec-FF5A00?style=for-the-badge)](../../../../../docs/architecture/next-best-action.md)
[![Tasks DAG](https://img.shields.io/badge/Task_DAG-3AB1EC?style=for-the-badge)](../tasks/README.md)

</div>

# 🎯 Command Center & Next Best Action (`apps/api/src/domain/dashboard`)

Operational entry engine computing the user's real-time workspace snapshot alongside the **100% deterministic Next Best Action (NBA) ranking algorithm**.

---

## 🧮 100-Point Deterministic Scoring (`next-best-action.service.ts`)

Candidates are scoped to `req.user.id`, restricted to `READY` / `IN_PROGRESS` tasks with **zero unfinished `BLOCKS` prerequisites**, and scored identically on every run:

| Axis | Weight | Exact Scoring Rules |
| :--- | :---: | :--- |
| **A. Priority Weight** | `0 – 35` | `P0`: **35** · `P1`: **27** · `P2`: **18** · `P3`: **9** |
| **B. Due Date Urgency** | `0 – 30` | `Overdue`: **30** · `Today`: **25** · `Tomorrow`: **18** · `≤ 7 days`: **10** |
| **C. Strategic Weight** | `0 – 20` | Workstream `priorityWeight` (`≤ 10`) + Project Priority (`P0`:10, `P1`:7, `P2`:5, `P3`:2) |
| **D. Readiness Bonus** | `0 – 10` | Unblocked `READY` task: **+10** |
| **E. Continuity Bonus** | `0 – 5` | Task already `IN_PROGRESS`: **+5** |

### Deterministic Tie-Breaking Comparator
1. **Total Score** (`DESC`) &rarr; 2. **Task Priority** (`P0 → P3`) &rarr; 3. **Due Date** (`ASC`, nulls last) &rarr; 4. **Project Priority** (`DESC`) &rarr; 5. **`updatedAt` / `id`**.
