<div align="center">

<a href="../../../../../docs/architecture/README.md">
  <img src="../../../../../docs/assets/architecture-rbac-users.svg" alt="KENENISA OS RBAC Role Architecture and Multi-Tenant Isolation" width="100%" />
</a>

<br />

[![API Domain](https://img.shields.io/badge/←_Domain_Layer-0F172A?style=for-the-badge)](../README.md)
[![Middleware Guard](https://img.shields.io/badge/Middleware_Auth-8B5CF6?style=for-the-badge)](../../middleware/README.md)
[![Test Suite](https://img.shields.io/badge/Tests-users.test.ts-22C55E?style=for-the-badge)](../../__tests__/users.test.ts)

</div>

# 👥 Users & Hierarchical RBAC Governance (`apps/api/src/domain/users`)

Privileged identity administration slice managing multi-user onboarding, hierarchical role grants (`OWNER > ADMIN > USER`), per-user session revocation, admin password resets, and expired session hygiene.

---

## 🔒 Authorization & Hierarchy Gate (`user.routes.ts` & `user.service.ts`)

Every endpoint enforces unbypassable middleware plus strict **Owner-vs-Admin hierarchy guards**:

```typescript
userRouter.use(requireAuth, requireRole('OWNER', 'ADMIN'));
```

- Unauthenticated requests &rarr; **`401 Unauthorized`**
- Authenticated `USER` role accounts &rarr; **`403 Forbidden`**
- `ADMIN` attempting to provision, escalate to, modify, reset password on, revoke sessions for, suspend, or delete an `OWNER` &rarr; **`403 Forbidden`** (`AuthorizationError`)
- Self-role downgrade, self-deactivation, or self-deletion &rarr; **`422 Unprocessable Entity`** (`ValidationError`)
- Sanitized DTO projection via `toPublicUser()` guarantees `passwordHash` and token hashes never leave the server.

---

## ⚙️ Endpoint & Maintenance Matrix (`9 Endpoints`)

| Endpoint | Responsibility &amp; Invariants |
| :--- | :--- |
| **`GET /api/v1/users`** | Lists sanitized user directory with optional `search`, `role`, and `status` filtering (`usersQuerySchema`) |
| **`GET /api/v1/users/:id`** | Returns single sanitized user DTO |
| **`GET /api/v1/users/:id/security`** | Returns sanitized profile, live `activeSessionCount`, and last 10 `AuditLog` events |
| **`POST /api/v1/users`** | Validates duplicates (`409`), enforces role hierarchy, hashes via **Argon2id**, atomically creates `User` + default `UserSettings` inside `$transaction` |
| **`PATCH /api/v1/users/:id`** | Updates profile, role, or `isActive`; auto-revokes all active sessions upon deactivation |
| **`POST /api/v1/users/:id/revoke-sessions`** | Force-revokes all active sessions (`revokeAllSessionsForUser`) and records `USER_SESSIONS_REVOKED` audit event |
| **`POST /api/v1/users/:id/reset-password`** | Validates `min 12` char policy, hashes new Argon2id secret, revokes all active sessions, logs `USER_PASSWORD_RESET` |
| **`POST /api/v1/users/maintenance/cleanup-sessions`** | Purges expired/revoked PostgreSQL session rows (`cleanupExpiredSessions()`) and emits `SESSIONS_CLEANUP` audit event |
| **`DELETE /api/v1/users/:id`** | Prevents self-deletion and `ADMIN`-on-`OWNER` deletion, revokes active sessions, deletes account |

Verified end-to-end by [`apps/api/src/__tests__/users.test.ts`](../../__tests__/users.test.ts) (`11/11` assertions) and [`apps/web/src/features/users/users.test.ts`](../../../../apps/web/src/features/users/users.test.ts) (`7/7` client assertions).
