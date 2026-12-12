<div align="center">

<a href="../../../../README.md">
  <img src="../../../../docs/assets/design-system-palette.svg" alt="KENENISA OS Design System Color Tokens and Typography" width="100%" />
</a>

<br />

[![Web Workspace](https://img.shields.io/badge/←_apps/web-0F172A?style=for-the-badge)](../../README.md)
[![Design System](https://img.shields.io/badge/Design_Tokens-3AB1EC?style=for-the-badge)](../../../../docs/design-system.md)
[![Tailwind v3](https://img.shields.io/badge/Tailwind-v3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

# 🎨 Frontend Component Architecture (`apps/web/src/components`)

Reusable, design-system-compliant component primitives built over a clean light workspace (`#F8FAFC`), elevated crisp cards (`#FFFFFF`), semantic tokens, and `Roboto` typography.

---

## 🧩 Component Directory Breakdown

| Group | Components | Role |
| :--- | :--- | :--- |
| **`layout/`** | `AppLayout`, `PublicLayout`, `Sidebar`, `MobileNav`, `PageHeader`, `RouteSuspenseFallback` | Responsive desktop/mobile shells, sticky navigation & route fallbacks |
| **`ui/`** | `Badge`, `Breadcrumbs`, `GlobalSearchModal`, `QuickActionModal`, `StateCard`, `Toast` | Core design primitives, command search (`Ctrl+K`), quick task capture & empty/error states |
| **`ai/`** | `PageAiCopilot` | Portal-rendered slide-over copilot injecting active `pageType`/`entityId` context & proposal confirmation |
| **`performance/`** | `RouteProfiler`, `PerformanceInspectorModal` | Tracks client route transition latency alongside backend DB query timings (`/api/v1/performance/metrics`) |
| **`common/`** | `SerpentineRoadmap`, `ErrorBoundary`, `ZapIcon` | Interactive homepage operating-loop visualizer, crash isolation & brand vector icons |
| **Root** | `ProtectedRoute` | Session guard redirecting unauthenticated users seamlessly to `/login` |
