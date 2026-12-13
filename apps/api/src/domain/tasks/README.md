<div align="center">

<a href="../../../../../docs/architecture/README.md">
  <img src="../../../../../docs/assets/architecture-nba-dag.svg" alt="KENENISA OS Task DAG and Dependency Architecture" width="100%" />
</a>

<br />

[![API Domain](https://img.shields.io/badge/←_Domain_Layer-0F172A?style=for-the-badge)](../README.md)
[![DAG Spec](https://img.shields.io/badge/Dependency_DAG-3AB1EC?style=for-the-badge)](../../../../../docs/architecture/dependencies.md)
[![Cascades](https://img.shields.io/badge/Cascade_Rollups-22C55E?style=for-the-badge)](../integration/README.md)

</div>

# ⚡ Task Execution Engine & DAG Dependency Core (`apps/api/src/domain/tasks`)

Manages multi-level engineering tasks (`max nesting depth = 5`), cycle-protected `TaskDependency` graphs, blocker gating, and automatic parent Milestone/Project cascades.

---

## 🔄 Task Lifecycle & Dependency Invariants (`task.service.ts`)

```mermaid
stateDiagram-v2
    [*] --> READY: Created without blockers
    [*] --> BLOCKED: Created with pending blockers
    READY --> IN_PROGRESS: /start (0 pending blockers)
    BLOCKED --> READY: Blocking task DONE (Cascade)
    IN_PROGRESS --> DONE: /complete (Triggers Cascade)
    DONE --> READY: /reopen (0 blockers)
    DONE --> BLOCKED: /reopen (>=1 active blocker)
```

### Enforced Domain Constraints
- **Parentage & Depth Limits**: Validates `Milestone.projectId === input.projectId` (`MILESTONE_PROJECT_MISMATCH`), `parentTask.projectId === input.projectId`, and caps ancestor chain depth at **5 levels** (`INVALID_TASK_HIERARCHY_DEPTH`).
- **Acyclic Graph Protection**: DFS/BFS reachability analysis rejects self-dependencies (`A → A`) and transitive loops (`A → B → A`) with `DEPENDENCY_CYCLE_DETECTED`.
- **Smart Reopening & Bidirectional Cascades**: `completeTask()` and `reopenTask()` invoke [`InternalCascadeService`](../integration/README.md) to automatically unblock/re-block dependents and roll up `Milestone → REACHED` & `Project → COMPLETED`.
