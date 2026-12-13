<div align="center">

<a href="../../../../../docs/architecture/README.md">
  <img src="../../../../../docs/assets/architecture-rbac-users.svg" alt="KENENISA OS RBAC Role Architecture and Multi-Tenant Isolation" width="100%" />
</a>

<br />

[![API Domain](https://img.shields.io/badge/←_Domain_Layer-0F172A?style=for-the-badge)](../README.md)
[![Middleware Guard](https://img.shields.io/badge/Middleware_Auth-8B5CF6?style=for-the-badge)](../../middleware/README.md)
[![Test Suite](https://img.shields.io/badge/Tests-users.test.ts-22C55E?style=for-the-badge)](../../__tests__/users.test.ts)

</div>

# 👥 Users & RBAC Governance (`apps/api/src/domain/users`)

Privileged identity administration slice managing multi-user onboarding, role grants (`OWNER`, `ADMIN`, `USER`), and fail-closed session revocation.

---

## 🔒 Authorization Gate (`user.routes.ts`)

Every endpoint inside this module enforces an unbypassable two-stage middleware barrier before touching controllers:

```typescript
userRouter.use(requireAuth, requireRole('OWNER', 'ADMIN'));
```

- Unauthenticated requests &rarr; **`401 Unauthorized`**
- Authenticated `USER` role accounts &rarr; **`403 Forbidden`**
- Sanitized DTO projection via `toPublicUser()` guarantees `passwordHash` and token hashes are never serialized in responses.

---

## ⚙️ Transactional Provisioning Flow (`user.service.ts`)

| Operation | Atomic Behavior &amp; Invariants |
| :--- | :--- |
| **`POST /api/v1/users`** | Normalizes email, rejects duplicates (`409 Conflict`), hashes via **Argon2id**, atomically creates `User` + default `UserSettings` (`Africa/Addis_Ababa`, `480m` daily / `2,400m` weekly capacity) in `$transaction`, logs audit event |
| **`PATCH /api/v1/users/:id`** | Updates role / activation state; automatically revokes active user sessions when deactivated |
| **`GET /api/v1/users`** | Returns full sanitized directory ordered cleanly by `createdAt` |

Verified end-to-end by [`apps/api/src/__tests__/users.test.ts`](../../__tests__/users.test.ts).
