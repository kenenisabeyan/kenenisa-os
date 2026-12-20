<div align="center">

<a href="../../README.md">
  <img src="../../docs/assets/hero-banner.svg" alt="KENENISA OS React Web Application" width="100%" />
</a>

<br />

[![Root](https://img.shields.io/badge/←_Root-0F172A?style=for-the-badge&logo=github)](../../README.md)
[![React 19](https://img.shields.io/badge/React-19.0-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite 5](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React Router 7](https://img.shields.io/badge/Router-v7.18-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Web Tests](https://img.shields.io/badge/Vitest-66/66_Passing-22C55E?style=for-the-badge&logo=vitest&logoColor=white)](#-testing--build)

</div>

# 🖥️ `@kenenisa-os/web` — React 19 Client SPA

The unified frontend experience for **KENENISA OS** — combining a public architectural showcase (`/`, `/how-it-works`, `/capabilities`, `/about`), zero-trust authentication flows (`/login`, `/forgot-password`, `/forgot-email`), and a high-performance private engineering cockpit (`/app/*`).

---

## ✨ Frontend Architecture & Capabilities

- **Instant Public Portal + Resilient Lazy App Shell** ([`src/app/router/index.tsx`](./src/app/router/index.tsx) · [`src/pages/AppShellPage.tsx`](./src/pages/AppShellPage.tsx)): Static-bundled public pages eliminate initial showcase network waterfalls, while `/app/*` routes code-split via [`lazyWithRetry`](./src/lib/lazyWithRetry.ts) with session-guarded hard-reload recovery when chunk hashes rotate after Vercel deployments.
- **Native View Transitions + Pinned Navigation Chrome** ([`src/lib/viewTransitions.ts`](./src/lib/viewTransitions.ts)): Coordinates `document.startViewTransition` with React 19 `flushSync` across route transitions, sidebar/bottom-bar navigation, command search (`Ctrl+K`), tabs, and Kanban/Grid/List switches — pinning `.vt-public-header`, `.vt-app-header`, `.vt-app-sidebar` (`>= 1024px`), and `.vt-mobile-bottom-bar` (`< 1024px`) cleanly while preserving `Ctrl`/`Cmd`/middle-click tab opens.
- **Zero-Reflow GPU Motion & Scroll Engine** ([`src/index.css`](./src/index.css) · [`src/lib/smoothScroll.ts`](./src/lib/smoothScroll.ts)):
  - **Typed Houdini `@property` Tokens**: Interpolates `--beam-angle`, `--glow-alpha`, and `--beam-scale` smoothly on conic perimeter beams and top laser sweeps.
  - **Scroll-Driven & Scroll-Spy Precision**: Combines `@supports (animation-timeline: scroll()/view())` orb parallax & depth reveals, quintic ease-out [`smoothScroll`](./src/lib/smoothScroll.ts) with sticky offset compensation, [`useScrollSpy`](./src/lib/useScrollSpy.ts) section tracking, and `320px`-buffered [`useScrollReveal`](./src/lib/useScrollReveal.ts).
  - **Touch-Safe Surface Lock**: Uses `overflow-x: clip` (never `overflow-x: hidden`), desktop `scrollbar-gutter: stable`, and `touch-action: pan-y` so fixed/sticky bars and touch-flick momentum never lock or stall.
- **Intelligent API Client & Telemetry** ([`src/lib/api-client.ts`](./src/lib/api-client.ts)): **45s in-memory GET cache**, in-flight deduplication, mutation cache invalidation, **60s Render cold-start tolerance**, and `Server-Timing` header extraction paired with [`performance-profiler.ts`](./src/lib/performance-profiler.ts).
- **Strict Design System** ([`docs/design-system.md`](../../docs/design-system.md)): Light canvas foundation (`#F8FAFC`), crisp card surfaces (`#FFFFFF`), `Roboto` + `JetBrains Mono` typography, `[data-spotlight="true"]` cursor sheens, `.btn-sheen` sweeps, and full `prefers-reduced-motion: reduce` support.

```mermaid
flowchart LR
    Nav["Route / Tab / Board Click"] --> Guard{"isPrimaryNavClick()"}
    Guard -- "Modifier / Middle" --> Browser["Native New Tab"]
    Guard -- "Unmodified Primary" --> VT["runViewTransition + flushSync"]
    VT --> Chrome["Pinned Shells (.vt-header / .vt-sidebar / .vt-mobile-bar)"]
    VT --> Chunk{"lazyWithRetry()"}
    Chunk -- "Chunk Hash Stale" --> Reload["Bounded 1x Reload Recover"]
    Chunk -- "Loaded" --> Motion["useScrollReveal + useScrollSpy + useInteractiveMotion"]
    Motion --> API["apiClient (45s TTL Cache • Dedup • 60s Cold-Start)"]
```

<div align="center">
  <img src="../../docs/assets/design-system-palette.svg" alt="KENENISA OS Design System Color Tokens and Typography" width="100%" />
</div>

---

## 📂 Source Layout (`20 Features • 34 Pages • 16 Lib Files`)

| Path | Responsibility | Guide |
| :--- | :--- | :--- |
| `src/app/` | `config/`, `providers/`, and `router/` (`PublicLayout` + `ProtectedRoute /app/*`) | [`src/app/router/index.tsx`](./src/app/router/index.tsx) |
| `src/components/` | UI primitives, pinned layouts, `PageAiCopilot` &amp; `PerformanceInspectorModal` | [`src/components/README.md`](./src/components/README.md) |
| `src/features/` | 20 feature API clients &amp; domain contract modules (incl. `users/`) | [`src/features/README.md`](./src/features/README.md) |
| `src/lib/` | `api-client`, `viewTransitions`, `smoothScroll`, scroll hooks, `lazyWithRetry` &amp; profiler | [`src/lib/README.md`](./src/lib/README.md) |
| `src/services/` | Centralized domain API wrapper layer ([`api.ts`](./src/services/api.ts)) | [`src/services/api.ts`](./src/services/api.ts) |
| `src/pages/` | 34 page views (Public, Recovery, Command Center, Kanban, Planning, Users RBAC...) | [`src/pages/README.md`](./src/pages/README.md) |
| `e2e/` | 10 Playwright full-stack browser specs | [`e2e/README.md`](./e2e/README.md) |

---

## 🚀 Development, Testing & Build

```bash
# Start Vite dev server on http://localhost:5173 (proxies /api -> localhost:3000)
npm run dev:web

# Compile strict TypeScript & production Vite bundle into dist/
npm run build --workspace=@kenenisa-os/web

# Run Vitest unit suite (66 tests across 16 files) & Playwright E2E (10 specs)
npm test --workspace=@kenenisa-os/web
npm run test:e2e --workspace=@kenenisa-os/web
```

> [!NOTE]
> Production deployments target Vercel (`vercel.json`) with `index.html` served as `no-cache, no-store, must-revalidate`, immutable 1-year caching on hashed `/assets/*`, SPA fallback rewrites to `/index.html`, and build-time `VITE_API_URL` injection.
