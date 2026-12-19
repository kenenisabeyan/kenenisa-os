<div align="center">

<a href="../../../../docs/architecture/README.md">
  <img src="../../../../docs/assets/architecture-crypto-error-matrix.svg" alt="KENENISA OS Cryptographic Primitives and Error Normalization Matrix" width="100%" />
</a>

<br />

[![API Workspace](https://img.shields.io/badge/←_apps/api-0F172A?style=for-the-badge)](../../README.md)
[![Middleware](https://img.shields.io/badge/Middleware_Chain-6366F1?style=for-the-badge)](../middleware/README.md)
[![Auth Security](https://img.shields.io/badge/Auth_Engine-8B5CF6?style=for-the-badge)](../domain/auth/README.md)

</div>

# 🔐 Cryptography, Error Taxonomy & Response Utilities (`apps/api/src/utils`)

Foundational security primitives, cookie policy builders, standardized domain exception hierarchy, and typed JSON envelope helpers consumed across `@kenenisa-os/api`.

---

## 🛠️ Module Architecture

| Utility | Primitives Exported | Security &amp; Engineering Standards |
| :--- | :--- | :--- |
| **[`encryption.ts`](./encryption.ts)** | `encryptCredential`, `decryptCredential` | **AES-256-GCM** authenticated encryption (`96-bit` random IV, SHA-256 derived 32-byte key, GCM `authTag` verification) formatting `${ivHex}:${ciphertextHex}:${authTagHex}` |
| **[`password.ts`](./password.ts)** | `hashPassword`, `verifyPassword` | **Argon2id** memory-hard hashing (`memoryCost: 65536` / 64MB, `timeCost: 3`, `parallelism: 1`) |
| **[`crypto.ts`](./crypto.ts)** | `generateSessionToken`, `hashToken`, Argon2 helpers | `256-bit` CSPRNG token generation (`randomBytes(32)`) + `SHA-256` token digesting |
| **[`cookies.ts`](./cookies.ts)** | `setAuthCookie`, `clearAuthCookie` | Sets `auth_session` with `HttpOnly`, `Secure` in prod, `SameSite` (`none` cross-origin prod / `lax` dev) |
| **[`errors.ts`](./errors.ts)** | `AppError` hierarchy | Operational error classes (`BadRequest` 400, `Validation` 422, `Auth` 401, `Forbidden`/`Authorization` 403, `NotFound` 404, `Conflict` 409, `TooManyRequests` 429) |
| **[`response.ts`](./response.ts)** | `sendSuccess`, `sendError` | Uniform REST JSON envelopes embedding `meta { requestId, timestamp, path }` &amp; optional `pagination` |
