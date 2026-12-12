<div align="center">

<a href="../../../../../docs/architecture/README.md">
  <img src="../../../../../docs/assets/architecture-event-cascade.svg" alt="KENENISA OS Internal Cascade and Domain Event Bus Architecture" width="100%" />
</a>

<br />

[![API Domain](https://img.shields.io/badge/←_Domain_Layer-0F172A?style=for-the-badge)](../README.md)
[![Architecture](https://img.shields.io/badge/Architecture-3AB1EC?style=for-the-badge)](../../../../../docs/architecture/README.md)
[![Automation](https://img.shields.io/badge/Automation_Bus-22C55E?style=for-the-badge)](../automation/README.md)

</div>

# 🔗 Integration, Internal Cascades & External Adapters

Unifies **bidirectional intra-system state synchronization** (`InternalCascadeService`) with **external provider adapters** and custom webhooks.

---

## ⚙️ Internal Cascade Topology (`internal-cascade.service.ts`)

| Trigger Transition | Automatic System Effect | Safety & Auditability |
| :--- | :--- | :--- |
| **`Task → DONE`** | Evaluates dependent `BLOCKS` tasks; transitions dependents with `0` remaining blockers from `BLOCKED → READY` | Records `TASK_AUTOMATICALLY_UNBLOCKED` audit entry |
| **`Task ← Reopened`** | Re-blocks downstream `READY` / `IN_PROGRESS` dependent tasks safely (`→ BLOCKED`) | Records `TASK_AUTOMATICALLY_BLOCKED` audit entry |
| **Milestone Task Rollup** | When `100%` of milestone tasks reach `DONE`, advances Milestone → `REACHED` (or reverts to `IN_PROGRESS` if reopened) | Preserves `completedAt` parity |
| **Project Milestone Rollup** | When `100%` of project milestones reach `REACHED`, advances Project → `COMPLETED` (or reverts to `ACTIVE`) | Emits `task.status_changed` to `DomainEventBus` |

---

## 🌐 External Sync Adapters (`adapters/`)

| Provider Adapter | Source File | Contract |
| :--- | :--- | :--- |
| **Adapter Interface** | `adapters/integration-adapter.interface.ts` | Unified sync, auth & entity-mapping contract |
| **GitHub** | `adapters/github.adapter.ts` | Repository, commit & proof-of-work synchronization |
| **Google Calendar** | `adapters/google-calendar.adapter.ts` | Schedule & time-block calendar alignment |
| **Gmail** | `adapters/gmail.adapter.ts` | Opportunity & communication ingestion |
| **Google Drive** | `adapters/google-drive.adapter.ts` | Artifact & document link binding |
| **Custom Webhooks** | `webhook.service.ts` | Outbound / inbound custom webhook dispatch |
