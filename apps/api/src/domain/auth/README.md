<div align="center">

<a href="../../../../../docs/architecture/README.md">
  <img src="../../../../../docs/assets/security-shield.svg" alt="KENENISA OS Authentication Security Pipeline" width="100%" />
</a>

<br />

[![API Domain](https://img.shields.io/badge/←_Domain_Layer-0F172A?style=for-the-badge)](../README.md)
[![Auth Spec](https://img.shields.io/badge/Auth_API_Spec-8B5CF6?style=for-the-badge)](../../../../../docs/api/authentication.md)
[![Users RBAC](https://img.shields.io/badge/Users_RBAC-FF5A00?style=for-the-badge)](../users/README.md)

</div>

# 🔐 Zero-Trust Auth, Sessions & Self-Recovery (`apps/api/src/domain/auth`)

Stateless-cookie-backed server-side session engine utilizing **Argon2id** memory-hard password hashing, **256-bit CSPRNG tokens**, hashed database verification, and sanitized audit logging.

---

## ⚙️ Endpoint Matrix (`auth.routes.ts`)

| Endpoint | Guard | Rate Limit | Capability |
| :--- | :--- | :---: | :--- |
| `POST /api/v1/auth/login` | Public | `authRateLimiter` | Verifies credentials &amp; issues `HttpOnly`, `Secure`, `SameSite` `auth_session` cookie |
| `POST /api/v1/auth/forgot-password` / `reset-password` | Public | `authRateLimiter` | Self-service recovery &amp; full session invalidation on password reset |
| `POST /api/v1/auth/forgot-email` | Public | `authRateLimiter` | Name-based account discovery |
| `POST /api/v1/auth/logout` | Optional | Global | Revokes active token &amp; clears browser cookie |
| `GET /api/v1/auth/me` &amp; `PATCH /profile` | `requireAuth` | Global | Reads &amp; updates authenticated identity profile |
| `GET /api/v1/auth/settings` &amp; `PATCH /settings` | `requireAuth` | Global | Configures timezone, capacity budgets (`480m`/`2,400m`), default priority &amp; UI view |
| `POST /api/v1/auth/change-password` | `requireAuth` | `authRateLimiter` | Password rotation with current password check |
| `GET /sessions`, `DELETE /sessions/:id`, `POST /logout-all` | `requireAuth` | Global | Active session inspection &amp; granular / global revocation |
| `GET /api/v1/auth/audit-logs` | `requireAuth` | Global | Reads sanitized authentication &amp; state security audit log |

---

## 🛡️ Cryptographic Session Lifecycle (`session.service.ts`)

1. **`crypto.randomBytes(32)`**: Generates a 256-bit cryptographically random `rawToken` sent exclusively via browser cookie (`HttpOnly`).
2. **`SHA-256` Database Lookup**: Persists ONLY `hashSessionToken(rawToken)` in PostgreSQL (`Session.tokenHash`) — database read compromises cannot reconstruct active cookies.
3. **Validation Gate**: Every protected request verifies non-expiration, non-revocation, and `User.isActive === true`.
