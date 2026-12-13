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
[![Web Tests](https://img.shields.io/badge/Vitest-49/49_Passing-22C55E?style=for-the-badge&logo=vitest&logoColor=white)](#-testing--build)

</div>

# 🖥️ `@kenenisa-os/web` — React 19 Client SPA

The unified frontend experience for **KENENISA OS** — combining a public architectural showcase (`/`, `/how-it-works`, `/capabilities`, `/about`), zero-trust authentication flows (`/login`, `/forgot-password`, `/forgot-email`), and a high-performance private engineering cockpit (`/app/*`).

---

## ✨ Frontend Architecture & Capabilities

- **Instant Public Portal + Lazy App Shell** ([`src/app/router/index.tsx`](./src/app/router/index.tsx)): Static-bundled public pages for zero-latency entrance, with code-split lazy loading for auth screens and the authenticated operating shell.
- **Intelligent API Client** ([`src/lib/api-client.ts`](./src/lib/api-client.ts)):
  - **45-second in-memory GET cache** + in-flight request deduplication (`inFlightRequests`) to prevent redundant network waterfalls.
  - **Automatic Mutation Cache Invalidation** across related routes (`/tasks`, `/dashboard`, `/projects`, `/planning`).
  - **60-second Cold-Start Timeout & Telemetry Capture**: Parses `Server-Timing` response headers and tolerates Render free-tier wake-ups gracefully.
- **Strict Design System** ([`docs/design-system.md`](../../docs/design-system.md)): Light canvas foundation (`#F8FAFC`), crisp card surfaces (`#FFFFFF`), Roboto typography hierarchy, high-speed GPU touch scrolling, and semantic brand palette (`#3AB1EC` Cyan, `#3B82F6` Blue, `#6366F1` Indigo, `#A855F7` Purple, `#FF5A00` Orange, `#22C55E` Green).

<div align="center">
  <img src="../../docs/assets/design-system-palette.svg" alt="KENENISA OS Design System Color Tokens and Typography" width="100%" />
</div>

---

## 📂 Source Layout (`19 Features • 33 Pages`)

| Path | Responsibility | Guide |
| :--- | :--- | :--- |
| `src/app/` | `config/`, `providers/`, and `router/` (`PublicLayout` + `ProtectedRoute /app/*`) | [`src/app/router/index.tsx`](./src/app/router/index.tsx) |
| `src/components/` | UI primitives, layouts, `PageAiCopilot` & `PerformanceInspectorModal` | [`src/components/README.md`](./src/components/README.md) |
| `src/features/` | 19 feature API clients &amp; domain hooks (`tasks`, `planning`, `intelligence`...) | [`src/features/README.md`](./src/features/README.md) |
| `src/hooks/` &amp; `src/lib/` | `api-client` (60s resilience), `webPerformanceProfiler`, motion &amp; scroll reveal | [`src/lib/README.md`](./src/lib/README.md) |
| `src/pages/` | 33 page views (Command Center, Kanban, Planning, Graduation, Analytics...) | [`src/pages/README.md`](./src/pages/README.md) |
| `e2e/` | 10 Playwright full-stack browser specs | [`e2e/README.md`](./e2e/README.md) |

---

## 🚀 Development & Build

```bash
# Start Vite dev server on http://localhost:5173 (proxies /api -> localhost:3000)
npm run dev:web

# Compile production SPA bundle into dist/
npm run build --workspace=@kenenisa-os/web

# Run Vitest unit suite (49 tests across 12 files) & Playwright E2E
npm test --workspace=@kenenisa-os/web
npm run test:e2e --workspace=@kenenisa-os/web
```

> [!NOTE]
> Production deployments target Vercel (`apps/web/vercel.json` / root `vercel.json`) with SPA fallback rewrites to `/index.html` and build-time `VITE_API_URL` injection.
