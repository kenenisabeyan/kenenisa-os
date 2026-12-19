<div align="center">

<a href="../../../../../docs/architecture/README.md">
  <img src="../../../../../docs/assets/operating-loop.svg" alt="KENENISA OS Strategic Pillar Hierarchy" width="100%" />
</a>

<br />

[![API Domain](https://img.shields.io/badge/←_Domain_Layer-0F172A?style=for-the-badge)](../README.md)
[![Tasks DAG](https://img.shields.io/badge/Tasks_DAG-FF5A00?style=for-the-badge)](../tasks/README.md)
[![Domain API Spec](https://img.shields.io/badge/Domain_API-3AB1EC?style=for-the-badge)](../../../../../docs/api/domain.md)

</div>

# 💎 Strategic Pillar Hierarchy (`workstreams/`, `goals/`, `projects/`, `milestones/`)

Governs the upper 4 tiers of the **KENENISA OS execution pyramid** with clean Controller → Service → Repository isolation:

```text
Workstream (Priority Weight 1–10) ──▶ Goal (Target Outcomes) ──▶ Project (Scoped Delivery) ──▶ Milestone (Ordered Stagegates)
```

---

## 🧩 Cross-Slice Integrity & Non-Functional Guarantees

- **Strict Cross-Workstream Validation**: Creating a `Project` linked to a `goalId` verifies that `Goal.workstreamId === Project.workstreamId` (rejects cross-pillar mismatches cleanly).
- **Soft Archival vs Atomic Reordering**:
  - Top-level `workstreams/` &amp; `projects/` preserve audit history via soft archival (`ARCHIVE` routes + `archivedAt` timestamps).
  - `milestones/` exposes transactional `POST /milestones/reorder` (`prisma.$transaction`) and receives upward status synchronization (`REACHED` / `IN_PROGRESS`) directly from [`InternalCascadeService`](../integration/README.md).
- **Uniform Anti-IDOR Scoping**: All 4 repositories filter every lookup and mutation strictly by `req.user.id`.
