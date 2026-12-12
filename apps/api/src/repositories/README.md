<div align="center">

[![API Workspace](https://img.shields.io/badge/←_apps/api-0F172A?style=for-the-badge)](../../README.md)
[![Data Model](https://img.shields.io/badge/Prisma_Schema-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](../../../../docs/architecture/data-model.md)

</div>

# 🗄️ Repositories & Prisma Data Access Patterns

Architectural contract governing PostgreSQL database access via [`src/lib/prisma.ts`](../lib/prisma.ts) across `@kenenisa-os/api`.

---

## 🛡️ Core Data-Access Invariants

1. **Strict Anti-IDOR Scoping**: Every `findFirst`, `findMany`, `update`, and `delete` call MUST filter explicitly by the authenticated `userId` (`where: { id, userId }`) before touching records.
2. **Zero Route-Level Queries**: Express route handlers and controllers must never import `prisma` directly — all queries flow through domain services and repositories.
3. **Serverless Resilience & Retries**: All database operations inherit `$allOperations` transient retry handling (`P1001`, `P1002`, `P1008`, `P1017`, `57P01`) for seamless Neon serverless cold starts.
4. **Telemetry & Slow Query Guards**: Every query automatically records microsecond latency into `requestPerfStorage` (surfaced via HTTP `Server-Timing`) and logs warnings when exceeding `150ms`.
5. **Interactive Transactions for Remote DBs**: Multi-step atomic mutations (e.g., milestone reordering, owner bootstrap) pass `{ maxWait: 15000, timeout: 45000 }` where needed to tolerate network latency safely.

---

> [!NOTE]
> Domain services currently colocate cohesive Prisma queries inside `src/domain/*/*.service.ts` while reserving `src/repositories/` for shared cross-domain data-access abstractions (e.g., `UserRepository`, `TaskRepository`).
