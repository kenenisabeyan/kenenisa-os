<div align="center">

<a href="../README.md">
  <img src="./assets/docs-portal-banner.svg" alt="KENENISA OS Engineering Documentation Portal" width="100%" />
</a>

<br />

[![Root Showcase](https://img.shields.io/badge/←_Root_README-0F172A?style=for-the-badge&logo=github)](../README.md)
[![Architecture](https://img.shields.io/badge/Architecture-3AB1EC?style=for-the-badge)](./architecture/README.md)
[![API Reference](https://img.shields.io/badge/REST_API_v1-3B82F6?style=for-the-badge)](./api/README.md)
[![ADRs](https://img.shields.io/badge/8_ADRs-6366F1?style=for-the-badge)](./decisions/README.md)
[![Dev Guide](https://img.shields.io/badge/Developer_Guide-FF5A00?style=for-the-badge)](./development/README.md)

</div>

---

## 🧭 Documentation Hub Navigation

This directory hosts the complete technical knowledge graph for **KENENISA OS** — spanning system architecture blueprints, REST contracts, MADR architectural decisions, AI safety protocols, operational runbooks, and empirical quality matrices.

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🏛️ <a href="./architecture/README.md">Architecture &amp; Core Engines</a></h3>
      <p>Modular monolith structure, database ERD (46 models), Next Best Action scoring, Capacity overlap math, and testing baseline.</p>
      <code>12 specs</code> • <a href="./architecture/system-overview.md">Overview</a> • <a href="./architecture/next-best-action.md">NBA</a> • <a href="./architecture/capacity-engine.md">Capacity</a>
    </td>
    <td width="50%" valign="top">
      <h3>📡 <a href="./api/README.md">REST API v1 Reference</a></h3>
      <p>Complete endpoint contracts, cookie/bearer auth requirements, Zod validation payloads, and standard JSON response envelopes.</p>
      <code>12 specs</code> • <a href="./api/authentication.md">Auth</a> • <a href="./api/dashboard.md">Dashboard</a> • <a href="./api/intelligence.md">AI Core</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>📐 <a href="./decisions/README.md">Architecture Decision Records</a></h3>
      <p>Accepted MADR decisions covering monorepo tooling, Prisma persistence, REST versioning, Zod contracts, and Argon2id auth.</p>
      <code>8 ADRs</code> • <a href="./decisions/0001-monorepo.md">Monorepo</a> • <a href="./decisions/0007-authentication-strategy.md">Auth</a> • <a href="./decisions/0008-product-evolution-loop.md">Evolution</a>
    </td>
    <td width="50%" valign="top">
      <h3>🛠️ <a href="./development/README.md">Dev Guide &amp; Requirements (FR + NFR)</a></h3>
      <p>Workspace onboarding, PostgreSQL/Neon scripts, IEEE Functional (<code>FR-01–10</code>) &amp; ISO/IEC 25010 NFRs (<code>NFR-01–07</code>).</p>
      <code>Onboarding &amp; SLOs</code> • <a href="./requirements/README.md">FR/NFR Spec</a> • <a href="./design-system.md">Design System</a>
    </td>
  </tr>
</table>

---

## 📚 Domain Specifications & Operational Guides

### 🧠 Intelligence, Planning, Schema & Infrastructure Guides
| Topic | Focus | Document |
| :--- | :--- | :--- |
| **Strategic Product Baseline** | 28-domain matrix & operational completeness audit | [`strategic-product-baseline.md`](./strategic-product-baseline.md) |
| **PostgreSQL Schema (46 Models)** | Cluster topology, migrations & seed workflows | [`apps/api/prisma/README.md`](../apps/api/prisma/README.md) |
| **Strategic Planning & Multi-Horizon** | 4-horizon hierarchy (`Year → Month → Week → Day`) & outcomes | [`multi-horizon-planning.md`](./multi-horizon-planning.md) · [`planning-outcome-model.md`](./planning-outcome-model.md) |
| **AI Intelligence Core & Tools** | Context builder, Gemini/OpenAI/Grounded engine & tool registry | [`intelligence-core.md`](./intelligence-core.md) · [`AI Core README`](../apps/api/src/domain/intelligence/README.md) |
| **AI Safety Guardrails** | Prompt injection sanitization & `PROPOSE → CONFIRM` protocol | [`ai-safety.md`](./ai-safety.md) · [`security.md`](./security.md) |
| **Analytics & Excel Reporting** | Data dictionary, result intelligence & `.xlsx` workbook specs | [`analytics-data-dictionary.md`](./analytics-data-dictionary.md) · [`excel-reporting.md`](./excel-reporting.md) |
| **Automation & Opportunities** | Event-driven automation rules & career pipeline workflows | [`automation-candidates.md`](./automation-candidates.md) · [`opportunities.md`](./opportunities.md) |
| **Docker & E2E Verification** | Multi-container Postgres/API/Nginx stack & Playwright suites | [`docker/README.md`](../docker/README.md) · [`e2e/README.md`](../apps/web/e2e/README.md) |

### 🎨 Design System & Frontend Experience
| Topic | Focus | Document |
| :--- | :--- | :--- |
| **Frontend Architecture & Motion** | React 19 SPA, View Transitions, Scroll Choreography &amp; Stale-Chunk Recovery | [`architecture/frontend-architecture.md`](./architecture/frontend-architecture.md) · [`web/src/lib/README.md`](../apps/web/src/lib/README.md) |
| **Design System Tokens** | Official color palette, Roboto scale & surface rules | [`design-system.md`](./design-system.md) |
| **Public Website & UX Audits** | Public portal UX, professional pages & responsive matrix | [`public-website-design.md`](./public-website-design.md) · [`responsive-device-matrix.md`](./responsive-device-matrix.md) |
| **UX Quality & Friction** | 25+ UX findings verified across light workspace & flows | [`ux.md`](./ux.md) · [`ux-audit-matrix.md`](./ux-audit-matrix.md) |

### 🚀 Production Operations, Runbooks & Verification
<details>
<summary><strong>Click to expand all 16 Production Runbooks, Deployment SOPs & Quality Matrices</strong></summary>

- **Deployment & Release**: [`deployment.md`](./deployment.md) · [`production-deployment-runbook.md`](./production-deployment-runbook.md) · [`production-release.md`](./production-release.md) · [`production-launch-decision.md`](./production-launch-decision.md)
- **Reliability & Telemetry**: [`production-monitoring.md`](./production-monitoring.md) · [`observability.md`](./observability.md) · [`production-health-matrix.md`](./production-health-matrix.md) · [`production-stabilization.md`](./production-stabilization.md)
- **Maintenance, Incident & Rollback SOPs**: [`maintenance.md`](./maintenance.md) · [`production-runbook.md`](./production-runbook.md) · [`runbook.md`](./runbook.md) · [`incident-response.md`](./incident-response.md) · [`hotfix-runbook.md`](./hotfix-runbook.md) · [`rollback.md`](./rollback.md)
- **Maturity & Evolution Governance**: [`system-qa.md`](./system-qa.md) · [`system-maturity-summary.md`](./system-maturity-summary.md) · [`product-evolution.md`](./product-evolution.md) · [`engineering-conclusion.md`](./engineering-conclusion.md)

</details>
