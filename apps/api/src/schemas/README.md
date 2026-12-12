<div align="center">

[![API Workspace](https://img.shields.io/badge/←_apps/api-0F172A?style=for-the-badge)](../../README.md)
[![Shared Schemas](https://img.shields.io/badge/Shared_Schemas-6366F1?style=for-the-badge)](../../../../packages/shared/src/schemas/README.md)

</div>

# ✅ API Request Validation Schemas (`src/schemas`)

Route-level Zod schemas used by `validate({ body, query, params })` middleware ([`src/middleware/validate.ts`](../middleware/validate.ts)) prior to controller execution.

---

## 🔄 Validation Architecture

- **Shared First**: Cross-cutting domain and authentication schemas live in `@kenenisa-os/shared` ([`packages/shared/src/schemas`](../../../../packages/shared/src/schemas/README.md)) so frontend forms and backend APIs validate with identical rules.
- **API-Local Config Schemas**: Backend-specific payloads tied directly to server config constants (such as [`auth.schema.ts`](./auth.schema.ts) referencing `AUTH_CONFIG.PASSWORD_MIN_LENGTH`) live here.

## 🛠️ Standard Route Usage

```typescript
import { validate } from '../../middleware/validate.js';
import { loginSchema } from '../../schemas/auth.schema.js';

router.post('/login', validate({ body: loginSchema }), loginHandler);
```

Validation failures are automatically caught cleanly and formatted via the standard HTTP `400 VALIDATION_ERROR` JSON envelope.
