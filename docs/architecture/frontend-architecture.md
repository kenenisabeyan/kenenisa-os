<div align="center">

[![Root](https://img.shields.io/badge/←_Root-0F172A?style=for-the-badge&logo=github)](../../README.md)
[![Architecture](https://img.shields.io/badge/Architecture_Hub-3AB1EC?style=for-the-badge)](./README.md)
[![Web Workspace](https://img.shields.io/badge/apps/web-6366F1?style=for-the-badge)](../../apps/web/README.md)
[![Design Tokens](https://img.shields.io/badge/Design_System-FF5A00?style=for-the-badge)](../design-system.md)

</div>

# 🖥️ Frontend Architecture — `@kenenisa-os/web`

**`@kenenisa-os/web`** is a React 19 Single-Page Application structured around **static public routes**, **self-healing code-split workspace chunks**, **composited GPU transitions**, and a **cache-deduplicated REST transport layer**.

---

## 🛠️ Technology Stack

| Layer | Choice | Engineering Purpose |
| :--- | :--- | :--- |
| **UI Runtime** | **React 19.0** + Strict **TypeScript 5.5+** | Concurrent rendering, `flushSync` snapshot coordination, strict compile-time contracts via `@kenenisa-os/shared` |
| **Bundler** | **Vite 5.4** | Pre-bundled public shell + granular lazy workspace code-splitting into hashed `dist/assets/*` chunks |
| **Routing** | **React Router DOM v7.18** | Static showcase routes (`PublicLayout`) + guarded private shell (`/app/*` via `ProtectedRoute`) + friendly domain aliases |
| **Styling & Motion** | **Tailwind CSS v3.4** + Custom CSS Layer (`index.css`) | Design system tokens (`#F8FAFC`, `#FFFFFF`), `@property` Houdini beams, View Transitions API, `@supports (animation-timeline)` parallax |
| **Utilities** | `clsx`, `tailwind-merge`, `dateTime.ts`, `smoothScroll.ts` | Deterministic class composition, timezone/DST formatting & quintic scroll physics |

---

## 📂 Verified Folder Architecture

```text
apps/web/src/
├── app/
│   ├── config/          # Runtime API URL & frontend environment configuration
│   ├── providers/       # AuthProvider, ToastProvider & global interactive motion mounting
│   └── router/          # PublicLayout routes, recovery routes, aliases & ProtectedRoute /app/*
├── components/
│   ├── ai/              # PageAiCopilot slide-over contextual advisor drawer
│   ├── common/          # SerpentineRoadmap, ErrorBoundary, ZapIcon
│   ├── layout/          # AppLayout, PublicLayout, Sidebar, MobileNav, PageHeader, RouteSuspenseFallback
│   ├── performance/     # RouteProfiler & PerformanceInspectorModal
│   └── ui/              # Badge, Breadcrumbs, GlobalSearchModal, QuickActionModal, StateCard, Toast
├── features/            # 20 feature API clients, auth context & Vitest contract suites
├── lib/                 # api-client, viewTransitions, smoothScroll, useScrollSpy/Reveal, lazyWithRetry, profiler
├── pages/               # 34 screen modules (4 static public, 3 recovery, 27 lazy /app/* views incl. UsersPage)
├── services/            # Unified API service helpers (api.ts)
└── index.css            # Design tokens, @property tokens, View Transitions & GPU keyframes
```

---

## ⚡ Runtime Routing, Caching & Motion Architecture

```mermaid
flowchart TB
    subgraph Entry ["1. Edge Delivery & Chunk Safety"]
        Vercel["vercel.json Headers<br/>(no-store HTML • 1y immutable assets)"]
        Lazy["lazyWithRetry()<br/>(1x bounded stale-chunk reload)"]
    end

    subgraph Transition ["2. View Transitions & Layout Chrome"]
        VT["runViewTransition() + flushSync()"]
        Pinned["Pinned Names (.vt-public-header • .vt-app-header • .vt-app-sidebar • .vt-mobile-bottom-bar)"]
    end

    subgraph Motion ["3. Zero-Reflow GPU Choreography"]
        Spy["useScrollSpy + smoothScroll (easeOutQuint)"]
        Reveal["useScrollReveal (320px rootMargin + 1.5x viewport RAF)"]
        Houdini["@property Beams • scaleX Progress Bars • [data-spotlight='true']"]
    end

    subgraph Transport ["4. Intelligent Transport & Telemetry"]
        Client["api-client.ts (45s TTL GET Cache • Request Dedup • 60s Render Wake-Up)"]
        Prof["performance-profiler.ts (React Render μs + Server-Timing SQL μs)"]
    end

    Entry --> Transition --> Motion --> Transport
```

### Key Architectural Decisions
- **Sticky-Safe Viewport Geometry**: Uses `overflow-x: clip` rather than `overflow-x: hidden`, desktop `scrollbar-gutter: stable`, and explicit `touch-action: pan-y` across layouts so sticky/fixed headers work cleanly without horizontal jitter or mobile touch lockups.
- **Responsive View Transition Scopes**: Desktop `.vt-app-sidebar` (`>= 1024px`) and mobile `.vt-mobile-bottom-bar` (`< 1024px`) are isolated via media queries so no two visible DOM nodes ever share a `view-transition-name`.
- **Accessibility First**: All CSS animations, View Transitions, click ripples, orb parallax layers, and GPU sweeps honor `@media (prefers-reduced-motion: reduce)` immediately.

> [!TIP]
> For module-by-module implementation invariants across the 12 utilities in `src/lib/`, see **[`apps/web/src/lib/README.md`](../../apps/web/src/lib/README.md)**.
