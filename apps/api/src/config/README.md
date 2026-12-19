<div align="center">

<a href="../../../../docs/architecture/README.md">
  <img src="../../../../docs/assets/architecture-production-topology.svg" alt="KENENISA OS Production SRE and Boot Config Architecture" width="100%" />
</a>

<br />

[![API Workspace](https://img.shields.io/badge/←_apps/api-0F172A?style=for-the-badge)](../../README.md)
[![Environment Example](https://img.shields.io/badge/.env.example-22C55E?style=for-the-badge)](../../../../.env.example)
[![Auth Security](https://img.shields.io/badge/Cookie_Policy-8B5CF6?style=for-the-badge)](../utils/README.md)

</div>

# ⚙️ Runtime Configuration & Fail-Fast Boot Guard (`apps/api/src/config`)

Centralized Zod-validated environment configuration loaded prior to Express server bootstrap (`src/server.ts`) to prevent silent misconfiguration or unsafe production drift.

---

## 📋 Modules

- **[`index.ts`](./index.ts)**:
  - Layered `.env` discovery (`process.cwd()`, root monorepo `.env`, `apps/api/.env`).
  - Strict Zod `envSchema` coercion &amp; validation across Server (`NODE_ENV`, `PORT`, `CORS_ORIGIN`, `LOG_LEVEL`), Database (`DATABASE_URL`), Security (`SESSION_SECRET`, `RATE_LIMIT_MAX`), and AI Intelligence (`AI_PROVIDER`, `AI_MODEL`, `AI_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`, `AI_BASE_URL`, `AI_TIMEOUT_MS`).
  - Emits immediate fail-fast startup error on invalid configuration plus a production assertion warning if `DATABASE_URL` points to `localhost`.
- **[`auth.ts`](./auth.ts)**:
  - Defines `AUTH_CONFIG` policy constants (`SESSION_LIFETIME_MS`: 7 days, `PASSWORD_MIN_LENGTH`: 12 chars) and cookie security helper options.
