<div align="center">

[![Shared Package](https://img.shields.io/badge/←_packages/shared-0F172A?style=for-the-badge)](../../README.md)
[![ADR 0006 Zod](https://img.shields.io/badge/ADR_0006-Zod_Contracts-3068B7?style=for-the-badge)](../../../../docs/decisions/0006-validation-with-zod.md)

</div>

# 📜 Shared Zod Schemas (`@kenenisa-os/shared/schemas`)

Runtime validation contracts shared across `apps/web` and `apps/api` to guarantee **zero drift** between UI inputs and REST API handlers.

---

## 🗂️ Active Schema Modules

| File | Coverage | Key Exported Schemas |
| :--- | :--- | :--- |
| **[`auth.ts`](./auth.ts)** | Auth, Recovery, RBAC Users & Settings | `loginSchema`, `createOwnerSchema`, `changePasswordSchema`, `forgotEmailSchema`, `forgotPasswordSchema`, `resetPasswordSchema`, `createUserSchema`, `updateUserSchema`, `updateProfileSchema`, `updateUserSettingsSchema` |
| **[`domain.ts`](./domain.ts)** | All Operating System Core Entities | `createWorkstreamSchema`, `createGoalSchema`, `createProjectSchema`, `createMilestoneSchema`, `createTaskSchema`, `createDailyPlanSchema`, `createTimeBlockSchema`, `createEvidenceSchema`, `createWeeklyReviewSchema`, `analyticsQuerySchema`, `createOpportunitySchema`, `intelligenceChatSchema`, `confirmActionSchema`, `createAcademicCourseSchema`, `connectIntegrationInputSchema`, `createAutomationRuleSchema` |

> [!TIP]
> Always derive shared TypeScript types with `z.infer<typeof mySchema>` inside `packages/shared/src/types/` so compile-time interfaces and runtime Zod guards stay synchronized.
