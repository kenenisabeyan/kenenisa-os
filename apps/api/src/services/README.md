<div align="center">

[![API Workspace](https://img.shields.io/badge/←_apps/api-0F172A?style=for-the-badge)](../../README.md)
[![Infra Lib](https://img.shields.io/badge/Prisma_&_Profiler-6366F1?style=for-the-badge)](../lib/README.md)
[![Security Baseline](https://img.shields.io/badge/Security-22C55E?style=for-the-badge)](../../../../docs/architecture/security.md)

</div>

# 🛠️ Cross-Cutting Platform Services (`apps/api/src/services`)

Shared application-level services injected across domain modules, infrastructure middleware, and operational health checks.

---

## 📦 Service Inventory

| Service File | Responsibility | Non-Functional Guarantees |
| :--- | :--- | :--- |
| **[`audit.service.ts`](./audit.service.ts)** | Security &amp; state-change `AuditLog` persistence | Recursively strips sensitive keys (`password`, `passwordHash`, `token`, `rawToken`, `cookie`, `authorization`, `secret`) &rarr; `'[REDACTED]'` before DB write |
| **[`health.service.ts`](./health.service.ts)** | Process liveness &amp; PostgreSQL readiness probes | `getReadiness()` races `prisma.$queryRaw\`SELECT 1\`` against a strict `2000ms` timeout; reports `healthy` or `degraded` cleanly with heap check (`< 1GB`) |
| **[`user.serializer.ts`](./user.serializer.ts)** | Authoritative DTO serializer (`toPublicUser`) | Guarantees strict allowlist field projection (`id`, `email`, `names`, `role`, `isActive`, ISO timestamps) so credentials never leak in HTTP JSON |
