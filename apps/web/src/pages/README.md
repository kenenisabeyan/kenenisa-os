<div align="center">

<a href="../../../../README.md">
  <img src="../../../../docs/assets/design-system-palette.svg" alt="KENENISA OS 34-Screen Route Architecture" width="100%" />
</a>

<br />

[![Web Workspace](https://img.shields.io/badge/←_apps/web-0F172A?style=for-the-badge)](../../README.md)
[![Components](https://img.shields.io/badge/UI_Components-3AB1EC?style=for-the-badge)](../components/README.md)
[![Web Lib](https://img.shields.io/badge/Resilience_&_Motion-6366F1?style=for-the-badge)](../lib/README.md)

</div>

# 🖥️ Frontend Screen & Route Architecture (`apps/web/src/pages`)

Complete catalog of all **34 React 19 page modules** spanning the public product showcase, zero-trust auth recovery flows, and the protected multi-domain OS workspace (`/app/*`).

---

## 🗺️ Route Tiers & Functional Workspaces

### 1. Public Showcase (`4 Static-Bundled Screens`)
Loaded eagerly inside [`PublicLayout`](../components/layout/PublicLayout.tsx) ([`src/app/router/index.tsx`](../app/router/index.tsx)) with zero lazy-chunk network delay, `.scroll-orb-parallax` scroll-driven ambient orbs, `.btn-sheen` primary CTAs, and `useScrollSpy` section rails:
- [`HomePage.tsx`](./HomePage.tsx) (`/`) · [`HowItWorksPage.tsx`](./HowItWorksPage.tsx) (`/how-it-works`) · [`CapabilitiesPage.tsx`](./CapabilitiesPage.tsx) (`/capabilities`) · [`AboutPage.tsx`](./AboutPage.tsx) (`/about`)

### 2. Authentication & Identity Recovery (`3 Lazy Screens`)
Wrapped with [`lazyWithRetry`](../lib/lazyWithRetry.ts), composited zoom entrance cards, ambient glow drift, `.btn-sheen` submit controls, and Render 60s wake-up messaging:
- [`LoginPage.tsx`](./LoginPage.tsx) (`/login`) · [`ForgotPasswordPage.tsx`](./ForgotPasswordPage.tsx) (`/forgot-password`, `/reset-password`) · [`ForgotEmailPage.tsx`](./ForgotEmailPage.tsx) (`/forgot-email`)

### 3. Protected Operating Shell (`/app/*` — `AppShellPage.tsx`)
Guarded by `ProtectedRoute`, code-split via [`lazyWithRetry`](../lib/lazyWithRetry.ts), and wrapped with `<RouteProfiler id="/app/...">`:
- **Command & Strategy**: `DashboardPage`, `ExecutivePage`, `WorkstreamsPage`, `GoalsPage`, `ProjectsPage`, `MilestonesPage`, `TasksPage`
- **Time, Telemetry & Export**: `PlanningPage` (`/app/planning/*`), `ResultsPage`, `AnalyticsPage`, `ReviewsPage`
- **ASTU & Mastery**: `GraduationPage`, `AcademicsPage`, `LearningPage`, `SkillsPage`, `EvidencePage`
- **Career, AI, Users & Ops**: `OpportunitiesPage`, `OpportunityDetailPage` (`:id`), `CareerPage`, `IntelligencePage`, `WorkIntelligencePage`, `IntegrationsPage`, `UsersPage` (`/app/users`, `OWNER`/`ADMIN`), `SettingsPage`, `NotFoundPage`

---

## ⚡ Non-Functional Route & Interaction Guarantees

- **Native View Transitions Across Views & Tabs**: View-mode toggles (`Board / Grid / List / Timeline / Matrix / Category`), period/horizon selectors, weekly review switches, and audit trail filters trigger `runViewTransition` paired with `.tab-panel-enter` and `.stagger-children` cascades.
- **Zero-Lag Public Entrance vs Self-Healing Code-Split Shell**: Public pages load synchronously in the root chunk; authenticated workspaces split cleanly into independent chunks (`dist/assets/*.js`) with automatic stale-chunk reload recovery.
- **Friendly Domain Aliases**: Top-level URLs (`/goals`, `/tasks`, `/projects`, `/workstreams`, `/planning`, `/evidence`, `/career`, `/reviews`, `/reflection`, `/users`, `/dashboard`) seamlessly redirect into `/app/*`.
