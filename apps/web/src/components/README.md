<div align="center">

<a href="../../../../README.md">
  <img src="../../../../docs/assets/design-system-palette.svg" alt="KENENISA OS Design System Color Tokens and Typography" width="100%" />
</a>

<br />

[![Web Workspace](https://img.shields.io/badge/←_apps/web-0F172A?style=for-the-badge)](../../README.md)
[![Design System](https://img.shields.io/badge/Design_Tokens-3AB1EC?style=for-the-badge)](../../../../docs/design-system.md)
[![Motion Core](https://img.shields.io/badge/Motion_&_VT-6366F1?style=for-the-badge)](../lib/README.md)
[![Tailwind v3](https://img.shields.io/badge/Tailwind-v3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

# 🎨 Frontend Component Architecture (`apps/web/src/components`)

Reusable, design-system-compliant component primitives built over a clean light workspace (`#F8FAFC`), crisp card surfaces (`#FFFFFF`), semantic tokens, `Roboto` typography, and native GPU motion primitives.

---

## 🧩 Component Directory Breakdown

| Group | Components | Role &amp; Engineering Details |
| :--- | :--- | :--- |
| **`layout/`** | `AppLayout`, `PublicLayout`, `Sidebar`, `MobileNav`, `PageHeader`, `RouteSuspenseFallback` | Persistent desktop/mobile shells with View Transition anchors (`.vt-public-header`, `.vt-app-header`, `.vt-app-sidebar`, `.vt-mobile-bottom-bar`), GPU scroll progress bars (`scaleX`), `useScrollSpy` floating section rail, hover API prefetching, and `.shimmer-skeleton` Suspense fallbacks |
| **`ui/`** | `Badge`, `Breadcrumbs`, `GlobalSearchModal`, `QuickActionModal`, `StateCard`, `Toast` | Core design primitives, composited `.animate-in zoom-in-95` modals (`Ctrl+K`, `Ctrl+Shift+N`) wired with `runViewTransition`, `.shimmer-skeleton` loaders, and GPU toast alerts |
| **`ai/`** | `PageAiCopilot` | Portal-rendered slide-over copilot (`.animate-in.slide-in-from-right`) injecting active `pageType`/`entityId` context &amp; `PROPOSE → CONFIRM` safety controls |
| **`performance/`** | `RouteProfiler`, `PerformanceInspectorModal` | Tracks React `Profiler` render/commit microseconds alongside backend PostgreSQL `Server-Timing` metrics (`/api/v1/performance/metrics`) |
| **`common/`** | `SerpentineRoadmap`, `ErrorBoundary`, `ZapIcon` | Responsive SVG/CSS serpentine pipeline visualizer, crash isolation boundaries, and vector icons |
| **Root** | `ProtectedRoute` | Fail-closed session guard redirecting unauthenticated users cleanly to `/login` |

---

## 🎭 Motion & View-Transition Contracts

- **Non-Conflicting Pinned Layers**: View transition names are scoped cleanly across responsive breakpoints (`.vt-app-sidebar` >= `1024px`, `.vt-mobile-bottom-bar` < `1024px`) so two visible elements never collide on the same `view-transition-name`.
- **Sticky-Safe Layout Overflow**: Layout shells use `overflow-x-clip` instead of `overflow-x-hidden` so fixed/sticky bars remain active and touch momentum never locks.
- **Composited Modal, Drawer & Card Tokens**: Overlays use composited `--enter-x/y/scale/opacity` keyframes (`.animate-in`), `.stagger-children` cascades, `.scroll-box-lift`, `.conic-beam-ring`, and `[data-spotlight="true"]` cursor highlights—all zeroing gracefully under `@media (prefers-reduced-motion: reduce)`.
