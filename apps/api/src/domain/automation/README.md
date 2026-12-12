<div align="center">

<a href="../../../../../docs/architecture/README.md">
  <img src="../../../../../docs/assets/architecture-event-cascade.svg" alt="KENENISA OS Automation Engine and Domain Event Bus" width="100%" />
</a>

<br />

[![API Domain](https://img.shields.io/badge/←_Domain_Layer-0F172A?style=for-the-badge)](../README.md)
[![Cascades](https://img.shields.io/badge/Internal_Cascades-3AB1EC?style=for-the-badge)](../integration/README.md)
[![Safety Guard](https://img.shields.io/badge/MAX__CASCADE__DEPTH-3-FF5A00?style=for-the-badge)](#-domain-event-bus-contract)

</div>

# ⚡ Automation Engine & Domain Event Bus

Asynchronous, loop-protected reactive rule engine initialized cleanly on server boot inside [`src/server.ts`](../../../server.ts).

---

## 📡 Domain Event Bus Contract (`domain-event-bus.ts`)

| Event Type | Trigger Payload Highlights | Fired When |
| :--- | :--- | :--- |
| **`task.status_changed`** | `taskId`, `previousStatus`, `newStatus`, `projectId`, `milestoneId` | Any task state transition completes |
| **`milestone.status_changed`** | `milestoneId`, `previousStatus`, `newStatus`, `projectId` | Milestone advances to `REACHED` or reverts |
| **`learning.recorded`** | `learningItemId`, `minutes`, `skillIds` | Study session / activity logged |
| **`evidence.created`** | `evidenceId`, `evidenceType`, `url`, `projectId`, `taskId` | Proof-of-work artifact recorded |
| **`deadline.approaching`** | `entityType`, `entityId`, `dueDate`, `daysRemaining` | Scheduled window approaches for `TASK`, `MILESTONE`, or `ACADEMIC_*` |

> [!IMPORTANT]
> **`MAX_CASCADE_DEPTH = 3`**: Every chained event increments depth tracking so self-triggering automation rules terminate deterministically without infinite loops.

---

## ⚙️ Supported Automation Actions (`automation-engine.service.ts`)

Evaluates persisted `AutomationRule` JSON predicates (`projectId`, `milestoneId`, `tagIncludes`, `minMinutes`, `statusEquals`, `priorityEquals`, `entityType`) and executes:
- `CREATE_TASK`
- `UPDATE_TASK_STATUS`
- `CREATE_NOTIFICATION`
- `RECORD_AUDIT_LOG`
