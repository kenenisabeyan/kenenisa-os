<div align="center">

<a href="../../../../docs/architecture/README.md">
  <img src="../../../../docs/assets/architecture-request-lifecycle.svg" alt="KENENISA OS Express Middleware Pipeline" width="100%" />
</a>

<br />

[![API Workspace](https://img.shields.io/badge/←_apps/api-0F172A?style=for-the-badge)](../../README.md)
[![Security Baseline](https://img.shields.io/badge/Security_Baseline-22C55E?style=for-the-badge)](../../../../docs/architecture/security.md)

</div>

# 🛡️ Express Middleware Stack (`apps/api/src/middleware`)

Ordered HTTP security, validation, request-tracing, and telemetry pipeline protecting every `/api/v1/*` route.

---

## 🔗 Ordered Pipeline Layers

| Order | Middleware | File | Architectural Responsibility |
| :---: | :--- | :--- | :--- |
| **1** | **Security & CORS** | [`app.ts`](../app.ts) | `helmet()`, dynamic origin allowlist (`.vercel.app` + local + `CORS_ORIGIN`), `trust proxy: 1` |
| **2** | **Tiered Rate Limits** | [`app.ts`](../app.ts) | Global (`/api`: `RATE_LIMIT_MAX` / 15m, skip `/health`), Auth brute-force (`20 / 15m`), AI chat (`30 / 15m`) |
| **3** | **Request Tracing** | [`requestId.ts`](./requestId.ts) | Assigns or propagates `X-Request-ID` for end-to-end log correlation |
| **4** | **Perf & Pino Logger** | [`requestLogger.ts`](./requestLogger.ts) | Wraps request in `requestPerfStorage` (`AsyncLocalStorage`), emits `Server-Timing`, `X-Response-Time`, `X-Response-Time-Us` |
| **5** | **Authentication & RBAC** | [`auth.ts`](./auth.ts) | `requireAuth` (`auth_session` cookie or `Bearer` token → SHA-256 session check) + `requireRole('OWNER', 'ADMIN', 'USER')` |
| **6** | **Zod Schema Guard** | [`validate.ts`](./validate.ts) | Validates `body`, `query`, and `params` before controller execution |
| **7** | **Error & 404 Handler** | [`errorHandler.ts`](./errorHandler.ts) | Normalizes operational/Prisma/Zod failures into standard `{ success: false, error }` envelopes |
