<div align="center">

[![Root](https://img.shields.io/badge/←_Root-0F172A?style=for-the-badge&logo=github)](../../README.md)
[![Architecture](https://img.shields.io/badge/Architecture_Hub-3AB1EC?style=for-the-badge)](./README.md)
[![API Tests](https://img.shields.io/badge/API_Suites-21_Passing-22C55E?style=for-the-badge&logo=vitest&logoColor=white)](../../apps/api/src/__tests__/README.md)
[![Web Tests](https://img.shields.io/badge/Web_Tests-66/66_Passing-22C55E?style=for-the-badge&logo=vitest&logoColor=white)](../../apps/web/README.md)
[![E2E Specs](https://img.shields.io/badge/Playwright_E2E-10_Specs-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)](../../apps/web/e2e/README.md)

</div>

# 🧪 Testing & Verification Strategy — KENENISA OS

**KENENISA OS** enforces multi-layer automated verification covering static TypeScript/ESLint gates, HTTP-to-PostgreSQL integration invariants, frontend domain & motion utilities, and end-to-end Playwright browser workflows.

---

## 🏗️ Verification Pyramid & Live Counts

| Layer | Runner &amp; Target | Scope &amp; Scale | Command |
| :--- | :--- | :--- | :--- |
| **Static Type &amp; Lint Gates** | `tsc --build`, `tsc --noEmit`, `eslint . --max-warnings 0`, `prettier --check` | Zero errors &amp; zero warnings across `@kenenisa-os/shared`, `api`, `web` | `npm run typecheck` · `npm run lint` |
| **Backend Integration** | **Vitest + Supertest** (`apps/api/src/__tests__/`) | **21 API suites** covering auth/Argon2id, RBAC, IDOR isolation, DAG cycles, `TIME_BLOCK_CONFLICT`, Excel `.xlsx` binary generation, AI proposals, and Postgres cascades | `npm test --workspace=@kenenisa-os/api` |
| **Frontend Unit &amp; Contracts** | **Vitest + JSDOM** (`apps/web/src/`) | **16 suites / 66 tests** verifying API feature clients (incl. `users`), auth state, `viewTransitions`, `smoothScroll`, `useScrollSpy`, and timezone `dateTime` math | `npm test --workspace=@kenenisa-os/web` |
| **Full-Stack Browser E2E** | **Playwright** (`apps/web/e2e/`) | **10 browser specs** validating login, dashboard NBA, Kanban/tasks, multi-horizon planning, analytics, graduation, results, and mobile responsiveness | `npm run test:e2e --workspace=@kenenisa-os/web` |

---

## ⚙️ Continuous Integration Enforcement ([`.github/workflows/ci.yml`](../../.github/workflows/ci.yml))

1. **`lint` Stage (`Node 20`)**: Installs cleanly (`npm ci`), generates Prisma Client (`db:generate`), compiles strict TypeScript across composite workspaces (`npm run typecheck`), runs zero-warning ESLint (`npm run lint`), and builds all workspaces (`npm run build`).
2. **`test-api` Stage (`postgres:16-alpine` Service)**: Applies SQL migrations (`npx prisma migrate deploy`) and executes the full 21-suite API integration battery against an ephemeral live PostgreSQL instance.
3. **`build` Stage (`Docker Buildx`)**: Builds multi-stage production container images for `api` and `web` on pushes to `main`.
