<div align="center">

[![Web Workspace](https://img.shields.io/badge/←_apps/web-0F172A?style=for-the-badge)](../README.md)
[![Playwright](https://img.shields.io/badge/Playwright-E2E_Specs-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)](https://playwright.dev/)
[![Testing Strategy](https://img.shields.io/badge/Testing_Spec-6366F1?style=for-the-badge)](../../../docs/architecture/testing.md)

</div>

# 🎭 End-to-End Browser Test Suite (`apps/web/e2e`)

Playwright browser verification specs covering full-stack user journeys from login authentication to Command Center execution, planning, and AI intelligence.

---

## 🧪 Spec Inventory (`10 Test Suites`)

| Spec File | Verified Journey |
| :--- | :--- |
| [`auth.spec.ts`](./auth.spec.ts) | Login flow, password visibility toggle, session redirect to `/app`, and logout |
| [`dashboard.spec.ts`](./dashboard.spec.ts) | Command Center metrics, Next Best Action panel & summary counters |
| [`domain.spec.ts`](./domain.spec.ts) | Workstreams, Goals, Projects & Milestone workflows |
| [`tasks.spec.ts`](./tasks.spec.ts) | Task creation, status transitions & dependency views |
| [`planning.spec.ts`](./planning.spec.ts) | Daily/Weekly focus blocks & capacity conflict validation |
| [`learning.spec.ts`](./learning.spec.ts) | Learning tracks, skill matrix & progress logging |
| [`evidence.spec.ts`](./evidence.spec.ts) | Proof-of-work artifact creation & linkage |
| [`opportunities.spec.ts`](./opportunities.spec.ts) | Career & freelance pipeline stages |
| [`analytics.spec.ts`](./analytics.spec.ts) | Velocity charts, completion trends & telemetry views |
| [`intelligence.spec.ts`](./intelligence.spec.ts) | AI chat workspace, context synthesis & proposal safety UX |

---

## ▶️ Running E2E Suites

```bash
# Ensure both PostgreSQL, API (:3000), and Web (:5173) are running
npm run dev

# Execute Playwright E2E test suite
npm run test:e2e --workspace=@kenenisa-os/web
```
