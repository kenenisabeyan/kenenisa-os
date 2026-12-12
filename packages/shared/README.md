<div align="center">

[![Root](https://img.shields.io/badge/←_Root-0F172A?style=for-the-badge&logo=github)](../../README.md)
[![TypeScript](https://img.shields.io/badge/TypeScript-Composite-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Zod](https://img.shields.io/badge/Zod-3.23-3068B7?style=for-the-badge&logo=zod&logoColor=white)](https://zod.dev/)

</div>

# 📦 `@kenenisa-os/shared` — Shared Contracts Package

The **Single Source of Truth** shared synchronously between `apps/web` and `apps/api` — eliminating type mismatch, validation drift, and API contract divergence across the monorepo.

---

## 🧩 Export Surface (`src/index.ts`)

| Module | Exports | Description |
| :--- | :--- | :--- |
| **`types/api.ts`** | `ApiSuccessResponse`, `ApiErrorResponse`, pagination & health DTOs | Standard REST response envelope shapes |
| **`types/auth.ts`** | `PublicUserDto`, `AuthSessionDto`, `AuditLogDto`, `UserSettingsDto` | Identity, RBAC roles & security audit models |
| **`types/domain.ts`** | Domain entity DTOs, `DashboardDto`, `NextBestActionDto`, `IntelligenceChatOutput` | Cross-workspace contracts for all 21 domain pillars |
| **`schemas/auth.ts`** | `loginSchema`, `changePasswordSchema`, `forgotPasswordSchema`, user/settings schemas | Shared auth validation rules (`Auth + Password`) |
| **`schemas/domain.ts`** | Create/Update/Query Zod schemas for every domain entity | Shared runtime validation & type inference |
| **`constants/index.ts`** | Priority mappings, domain constants & defaults | Shared enumerations & UI/API limits |

---

## 🛠️ Build & Typecheck

```bash
# Compile declaration files (dist/*.d.ts) and ESM bundles
npm run build --workspace=@kenenisa-os/shared

# Validate types across consumers via composite TypeScript references
npm run typecheck
```
