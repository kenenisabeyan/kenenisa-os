<div align="center">

<a href="../README.md">
  <img src="../assets/docs-portal-banner.svg" alt="KENENISA OS Developer Guide" width="100%" />
</a>

<br />

[![Root](https://img.shields.io/badge/←_Root-0F172A?style=for-the-badge&logo=github)](../../README.md)
[![Docs Portal](https://img.shields.io/badge/Docs_Portal-3AB1EC?style=for-the-badge)](../README.md)
[![API Reference](https://img.shields.io/badge/API_Reference-3B82F6?style=for-the-badge)](../api/README.md)
[![Auth Dev Notes](https://img.shields.io/badge/Auth_Setup-8B5CF6?style=for-the-badge)](./authentication.md)

</div>

# 🛠️ Developer Onboarding & Workflow Guide

Everything required to boot, seed, verify, and contribute cleanly inside the **KENENISA OS** npm workspaces monorepo.

---

## 📋 Prerequisites

| Requirement | Minimum Version | Purpose |
| :--- | :--- | :--- |
| **Node.js** | `>= 20.0.0` | Native ES Modules + API runtime |
| **npm** | `>= 10.0.0` | Workspace orchestration across `apps/*` and `packages/*` |
| **PostgreSQL** | `15+ / 16+` | Local Docker PostgreSQL or Serverless Neon Cloud DB |

---

## ⚡ First-Time Setup (`~2 Minutes`)

```bash
# 1. Clone and install all workspace dependencies
git clone https://github.com/kenenisabeyan/kenenisa-os.git
cd kenenisa-os
npm install

# 2. Copy environment template & set DATABASE_URL
cp .env.example .env

# 3. Optional: spin up local PostgreSQL via Docker
docker compose -f docker/docker-compose.yml up postgres -d

# 4. Generate Prisma client, migrate schema, seed workstreams & create Owner
npm run db:generate --workspace=apps/api
npm run db:migrate --workspace=apps/api
npm run db:seed --workspace=apps/api
npm run db:create-owner --workspace=apps/api
```

> [!TIP]
> See [`authentication.md`](./authentication.md) for local session cookie behavior, owner credential defaults, and recovery testing.

---

## 🚀 Workspace Commands Matrix

### Local Runtime
| Command | Scope | Description |
| :--- | :--- | :--- |
| `npm run dev` | Monorepo | Starts Express API (`:3000`) and React Vite SPA (`:5173`) concurrently |
| `npm run dev:api` | `apps/api` | Runs backend with `tsx watch` hot-reload |
| `npm run dev:web` | `apps/web` | Runs Vite dev server with seamless `/api` proxy |
| `npm run build` | All Workspaces | Compiles `@kenenisa-os/shared` → `api` → `web` production bundles |

### Database Lifecycle (`--workspace=apps/api`)
| Script | Action |
| :--- | :--- |
| `npm run db:generate --workspace=apps/api` | Regenerates Prisma Client after editing `schema.prisma` |
| `npm run db:migrate --workspace=apps/api` | Applies pending Prisma migrations locally |
| `npm run db:seed --workspace=apps/api` | Upserts the 7 core workstreams + starter verification hierarchy |
| `npm run db:create-owner --workspace=apps/api` | Provisions or updates Owner user (`tx` timeout extended for serverless DBs) |
| `npm run db:cleanup-sessions --workspace=apps/api` | Purges expired session rows from PostgreSQL |

### Zero-Tolerance Quality Gates
| Command | Policy | Scope |
| :--- | :--- | :--- |
| `npm run typecheck` | Zero TS errors | `tsc --build` + `apps/web` strict check |
| `npm run lint` | `--max-warnings 0` | Full ESLint validation across all workspaces |
| `npm test` | All suites | Runs Vitest across `@kenenisa-os/api` & `@kenenisa-os/web` |
| `npm run format` | Prettier | Auto-formats modified files cleanly |

---

## 🏗️ Monorepo Package Graph

| Workspace | Package Name | Directory | README |
| :--- | :--- | :--- | :--- |
| **Shared Contracts** | `@kenenisa-os/shared` | `packages/shared` | [Shared README](../../packages/shared/README.md) |
| **Backend API** | `@kenenisa-os/api` | `apps/api` | [API README](../../apps/api/README.md) |
| **Web Frontend** | `@kenenisa-os/web` | `apps/web` | [Web README](../../apps/web/README.md) |

<details>
<summary><strong>🔧 Common Troubleshooting Tips</strong></summary>

1. **`P2028` Interactive Transaction Timeout on Cloud DB (Neon Cold Wake)**: Re-run the command once Neon wakes up, or use `create-owner.ts` which configures `{ maxWait: 15000, timeout: 45000 }`.
2. **`TS2307: Cannot find module '@kenenisa-os/shared'`**: Ensure `@kenenisa-os/shared` is built (`npm run build --workspace=packages/shared`) or path-mapped in Vite/tsconfig.
3. **Auth Cookie Not Persisting in Cross-Origin Deploy**: Verify `NODE_ENV=production` is set on Render so `SameSite=None; Secure; HttpOnly` headers are sent properly to Vercel.

</details>
