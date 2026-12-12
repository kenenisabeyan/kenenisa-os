<div align="center">

<a href="../../../README.md">
  <img src="../../../docs/assets/data-erd-overview.svg" alt="KENENISA OS 46-Model PostgreSQL Data Architecture" width="100%" />
</a>

<br />

[![Root](https://img.shields.io/badge/←_Root-0F172A?style=for-the-badge&logo=github)](../../../README.md)
[![API Workspace](https://img.shields.io/badge/←_apps/api-339933?style=for-the-badge)](../README.md)
[![Prisma 6.19](https://img.shields.io/badge/Prisma-6.19.3-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](./schema.prisma)
[![Models](https://img.shields.io/badge/Schema-46_Models_%7C_30_Enums-3AB1EC?style=for-the-badge)](./schema.prisma)

</div>

# 🐘 Prisma Schema, Migrations & Seed (`apps/api/prisma`)

PostgreSQL relational source of truth for **KENENISA OS**, unifying **46 Prisma models** and **30 domain enums** across identity, strategy, execution DAGs, 4-horizon plans, ASTU academics, skills, evidence, career opportunities, AI memory, and integrations.

---

## 🗂️ Relational Cluster Summary (`46 Models`)

| Domain Cluster | Model Count | Entities |
| :--- | :---: | :--- |
| **Identity & Security** | `4` | `User`, `UserSettings`, `Session`, `AuditLog` |
| **Strategy & Task DAG** | `8` | `Workstream`, `Goal`, `Project`, `Milestone`, `Task`, `TaskDependency`, `Tag`, `TaskTag` |
| **Planning & Results** | `10` | `YearPlan`, `MonthPlan`, `WeeklyPlan`, `DailyPlan`, `TimeBlock`, `WeeklyReview`, `PlanOutcome`, `PlanOutcomeEvidence`, `PlanResultSnapshot`, `ResultExportLog` |
| **Academics, Skills & Evidence** | `11` | `AcademicSemester`, `AcademicCourse`, `Skill`, `LearningItem`, `LearningActivity`, `LearningItemSkill`, `Evidence`, `EvidenceTask`, `EvidenceProject`, `EvidenceLearningItem`, `EvidenceSkill` |
| **Career Pipeline** | `6` | `Opportunity`, `OpportunitySkill`, `OpportunityProject`, `OpportunityEvidence`, `OpportunityTask`, `OpportunityActivity` |
| **AI, Automation & Sync** | `7` | `Conversation`, `ConversationMessage`, `UserMemory`, `IntegrationAccount`, `IntegrationSyncLog`, `IntegrationEntityMapping`, `AutomationRule` |

---

## 📦 Migration & Seed Workflows

| Migration / Script | Purpose | Link |
| :--- | :--- | :--- |
| **`20260927000000_add_multi_horizon_planning`** | Introduces Year/Month/Week/Day plan hierarchy & outcomes | [`migration.sql`](./migrations/20260927000000_add_multi_horizon_planning/migration.sql) |
| **`20260927010000_add_result_intelligence_and_excel`** | Adds verification states, snapshots & Excel export logs | [`migration.sql`](./migrations/20260927010000_add_result_intelligence_and_excel/migration.sql) |
| **`20261031000000_add_academic_courses_and_semesters`** | Adds ASTU 5th-year academic semester & course models | [`migration.sql`](./migrations/20261031000000_add_academic_courses_and_semesters/migration.sql) |
| **`seed.ts`** | Idempotently seeds Owner (`beyankenenisa@gmail.com`), 7 weighted workstreams & starter baseline | [`seed.ts`](./seed.ts) |
| **`create-owner.ts`** | Provisions/migrates Owner account with serverless-resilient transaction timeouts (`maxWait: 15s`, `timeout: 45s`) | [`create-owner.ts`](../src/scripts/create-owner.ts) |

```bash
# Regenerate Prisma Client after schema changes
npm run db:generate --workspace=apps/api

# Run pending migrations & idempotent seed
npm run db:migrate --workspace=apps/api
npm run db:seed --workspace=apps/api
```
