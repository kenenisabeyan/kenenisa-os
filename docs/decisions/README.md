<div align="center">

<a href="../README.md">
  <img src="../assets/docs-portal-banner.svg" alt="KENENISA OS Architecture Decision Records" width="100%" />
</a>

<br />

[![Root](https://img.shields.io/badge/←_Root-0F172A?style=for-the-badge&logo=github)](../../README.md)
[![Docs Portal](https://img.shields.io/badge/Docs_Portal-3AB1EC?style=for-the-badge)](../README.md)
[![Architecture](https://img.shields.io/badge/Architecture-6366F1?style=for-the-badge)](../architecture/README.md)

</div>

# 📐 Architecture Decision Records (ADRs)

All significant architectural, data, security, and product-evolution choices in **KENENISA OS** are preserved following the **[MADR](https://adr.github.io/madr/)** (Markdown Architectural Decision Records) standard.

---

## 📋 Accepted Decision Registry (`8 ADRs`)

| ID | Decision Title | Focus Area | Date | Status |
| :---: | :--- | :--- | :---: | :---: |
| **[`0001`](./0001-monorepo.md)** | Use a Monorepo (`npm workspaces`) | Topology | `2026-09-15` | ![Accepted](https://img.shields.io/badge/Status-Accepted-22C55E?style=flat-square) |
| **[`0002`](./0002-modular-monolith.md)** | Modular Monolith Architecture | Backend | `2026-09-15` | ![Accepted](https://img.shields.io/badge/Status-Accepted-22C55E?style=flat-square) |
| **[`0003`](./0003-rest-api.md)** | Strict REST API Separation | Contracts | `2026-09-15` | ![Accepted](https://img.shields.io/badge/Status-Accepted-22C55E?style=flat-square) |
| **[`0004`](./0004-postgresql-prisma.md)** | PostgreSQL & Prisma ORM as Source of Truth | Data Layer | `2026-09-15` | ![Accepted](https://img.shields.io/badge/Status-Accepted-22C55E?style=flat-square) |
| **[`0005`](./0005-api-versioning.md)** | URL Prefix API Versioning (`/api/v1`) | Evolution | `2026-09-15` | ![Accepted](https://img.shields.io/badge/Status-Accepted-22C55E?style=flat-square) |
| **[`0006`](./0006-validation-with-zod.md)** | End-to-End Runtime Validation with Zod | Validation | `2026-09-15` | ![Accepted](https://img.shields.io/badge/Status-Accepted-22C55E?style=flat-square) |
| **[`0007`](./0007-authentication-strategy.md)** | Argon2id + SHA-256 Cookie Session Hashing | Security | `2026-09-15` | ![Accepted](https://img.shields.io/badge/Status-Accepted-22C55E?style=flat-square) |
| **[`0008`](./0008-product-evolution-loop.md)** | Continuous Evidence-Based Product Evolution Loop | Governance | `2026-09-16` | ![Accepted](https://img.shields.io/badge/Status-Accepted-22C55E?style=flat-square) |

---

## ✍️ Authoring New ADRs

When introducing a structural change (new persistence engine, auth protocol, or cross-package boundary), add `0009-<short-slug>.md` with:
1. **Context & Forces** — Technical constraints and problem pressure
2. **Decision** — The concrete choice enacted
3. **Rationale & Trade-offs** — Alternatives evaluated and why this wins
4. **Consequences** — Migration impact, invariants, and maintenance commitments
