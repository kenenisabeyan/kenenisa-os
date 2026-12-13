<div align="center">

<a href="../../../../README.md">
  <img src="../../../../docs/assets/design-system-palette.svg" alt="KENENISA OS 33-Screen Route Architecture" width="100%" />
</a>

<br />

[![Web Workspace](https://img.shields.io/badge/←_apps/web-0F172A?style=for-the-badge)](../../README.md)
[![Components](https://img.shields.io/badge/UI_Components-3AB1EC?style=for-the-badge)](../components/README.md)
[![Web Lib](https://img.shields.io/badge/Resilience_&_Profiler-6366F1?style=for-the-badge)](../lib/README.md)

</div>

# 🖥️ Frontend Screen & Route Architecture (`apps/web/src/pages`)

Complete catalog of all **33 React 19 page modules** spanning the public product site, zero-trust auth recovery flows, and the protected multi-domain OS workspace (`/app/*`).

---

## 🗺️ Route Tiers & Functional Workspaces

### 1. Public Portal (`4 Static-Bundled Screens`)
Loaded eagerly inside `PublicLayout` ([`src/app/router/index.tsx`](../app/router/index.tsx)) with zero lazy-chunk network delay:
- [`HomePage.tsx`](./HomePage.tsx) (`/`) · [`HowItWorksPage.tsx`](./HowItWorksPage.tsx) (`/how-it-works`) · [`CapabilitiesPage.tsx`](./CapabilitiesPage.tsx) (`/capabilities`) · [`AboutPage.tsx`](./AboutPage.tsx) (`/about`)

### 2. Authentication & Identity Recovery (`3 Lazy Screens`)
- [`LoginPage.tsx`](./LoginPage.tsx) (`/login`) · [`ForgotPasswordPage.tsx`](./ForgotPasswordPage.tsx) (`/forgot-password`, `/reset-password`) · [`ForgotEmailPage.tsx`](./ForgotEmailPage.tsx) (`/forgot-email`)

### 3. Protected Operating Shell (`/app/*` — `AppShellPage.tsx`)
Guarded by `ProtectedRoute`, code-split via `React.lazy`, wrapped with `<RouteProfiler id="/app/...">`:
- **Command & Strategy**: `DashboardPage`, `ExecutivePage`, `WorkstreamsPage`, `GoalsPage`, `ProjectsPage`, `MilestonesPage`, `TasksPage`
- **Time, Telemetry & Export**: `PlanningPage` (`/app/planning/*`), `ResultsPage`, `AnalyticsPage`, `ReviewsPage`
- **ASTU & Mastery**: `GraduationPage`, `AcademicsPage`, `LearningPage`, `SkillsPage`, `EvidencePage`
- **Career, AI & Ops**: `OpportunitiesPage`, `OpportunityDetailPage` (`:id`), `CareerPage`, `IntelligencePage`, `WorkIntelligencePage`, `IntegrationsPage`, `SettingsPage`, `NotFoundPage`

---

## ⚡ Non-Functional Route Guarantees

- **Zero-Lag Public Entrance vs Code-Split Shell**: Public pages avoid network Waterfall; authenticated modules split cleanly into independent Vite chunks (`dist/assets/*.js`).
- **Friendly Domain Aliases**: Top-level URLs (`/goals`, `/tasks`, `/projects`, `/workstreams`, `/planning`, `/evidence`, `/career`, `/reviews`, `/reflection`, `/dashboard`) seamlessly redirect into `/app/*`.
