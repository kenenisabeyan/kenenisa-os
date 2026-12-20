<div align="center">

<a href="../../../../docs/architecture/README.md">
  <img src="../../../../docs/assets/architecture-observability-resilience.svg" alt="KENENISA OS Frontend Resilience, View Transitions and Telemetry Core" width="100%" />
</a>

<br />

[![Web Workspace](https://img.shields.io/badge/←_apps/web-0F172A?style=for-the-badge)](../../README.md)
[![Components](https://img.shields.io/badge/UI_Components-3AB1EC?style=for-the-badge)](../components/README.md)
[![Architecture](https://img.shields.io/badge/Frontend_Architecture-6366F1?style=for-the-badge)](../../../../docs/architecture/frontend-architecture.md)

</div>

# ⚡ Client Resilience, View Transitions, Scroll Choreography & Telemetry (`apps/web/src/lib`)

Client-side networking, native browser View Transitions, quintic smooth scrolling, scroll-spy/reveal engines, stale-chunk recovery, and microsecond performance instrumentation powering `@kenenisa-os/web`.

---

## 🧩 Complete Module Matrix (`12 Runtime Modules • 3 Lib Suites`)

### Networking, Chunk Recovery & Performance
| Module | Responsibility | Key Engineering Invariants |
| :--- | :--- | :--- |
| **[`api-client.ts`](./api-client.ts)** | Resilient HTTP Client | **45s in-memory GET TTL cache**, in-flight promise deduplication (`inFlightRequests`), mutation cache purge across sibling routes, **`60s` Render cold-start timeout**, trailing-slash `VITE_API_URL` normalization, and `Server-Timing` capture |
| **[`lazyWithRetry.ts`](./lazyWithRetry.ts)** | Self-Healing Route Loader | Wraps `React.lazy` dynamic imports; catches post-deploy Vite chunk failures (`Failed to fetch dynamically imported module`, `ChunkLoadError`) and performs a bounded `sessionStorage`-guarded reload once per route path |
| **[`performance-profiler.ts`](./performance-profiler.ts)** | `WebPerformanceProfilerRegistry` | Correlates React `Profiler` render/commit microseconds, cold vs warm navigation latencies, First Meaningful Content (FMC), and backend PostgreSQL `Server-Timing` metrics |

### View Transitions, Smooth Scroll & Interactive GPU Motion
| Module | Responsibility | Key Engineering Invariants |
| :--- | :--- | :--- |
| **[`viewTransitions.ts`](./viewTransitions.ts)** | Native View Transitions Wrapper | Guards `document.startViewTransition` via `canUseViewTransition` (`prefers-reduced-motion: reduce` aware), commits React 19 state synchronously via `flushSync` inside the transition frame, and preserves `Ctrl`/`Cmd`/middle-click new-tab clicks via `isPrimaryNavClick`; tested by [`viewTransitions.test.ts`](./viewTransitions.test.ts) (`4 tests`) |
| **[`smoothScroll.ts`](./smoothScroll.ts)** | Quintic Scroll & Progress Engine | Interruptible `requestAnimationFrame` scroll engine using `easeOutQuint` (`180ms–680ms` distance-proportional duration), dynamic sticky header offset calculation (`getStickyHeaderOffset`), and pure geometry helper `computeScrollMetrics`; tested by [`smoothScroll.test.ts`](./smoothScroll.test.ts) (`3 tests`) |
| **[`useScrollSpy.ts`](./useScrollSpy.ts)** | Anchored Section Observer | Tracks visible anchored sections via `IntersectionObserver` + passive scroll evaluation (`resolveActiveSectionFromRects`) driving `PublicLayout` floating section rail navigation; tested by [`useScrollSpy.test.ts`](./useScrollSpy.test.ts) (`3 tests`) |
| **[`useScrollReveal.ts`](./useScrollReveal.ts)** | Zero-Thrash Scroll Reveal | `IntersectionObserver` with **`320px` pre-reveal margin**, synchronous RAF reveal for nodes within `1.5× window.innerHeight` (zero first-scroll flash), `#hero` instant visibility, and filtered `MutationObserver` mount detection |
| **[`useInteractiveMotion.ts`](./useInteractiveMotion.ts)** | Tactile Ripples & Spotlights | Desktop-only pointer click shockwaves (`pointerType !== 'touch'` so touch momentum never stalls), `--mouse-x`/`--mouse-y` CSS variable updates for `[data-spotlight="true"]` sheens, and route settle entrance transitions (`page-settle-entrance`) |

### Formatting & Styling Utilities
| Module | Responsibility | Key Engineering Invariants |
| :--- | :--- | :--- |
| **[`dateTime.ts`](./dateTime.ts)** | ISO/DST Date Utilities | Consistent local/UTC date & duration formatting verified by [`dateTime.test.ts`](./dateTime.test.ts) (`2 tests`) |
| **[`utils.ts`](./utils.ts)** | Class Composer | Deterministic `cn()` utility combining `clsx` + `tailwind-merge` |

---

## 🔄 Runtime Lifecycle: Navigation, Transition & Fallback Flow

```mermaid
sequenceDiagram
    autonumber
    participant User
    participant Nav as Sidebar / PublicLayout / Tabs
    participant VT as viewTransitions.ts
    participant Router as React Router v7 + lazyWithRetry
    participant Client as api-client.ts + Profiler

    User->>Nav: Unmodified primary click (route or tab)
    Nav->>VT: isPrimaryNavClick(e) -> runViewTransition(update)
    VT->>VT: canUseViewTransition() & matchMedia(reduced-motion)
    VT->>Router: startViewTransition(() => flushSync(update))
    Note over VT,Router: Pinned .vt-public-header / .vt-app-header / .vt-app-sidebar stay static
    Router->>Router: lazyWithRetry() resolves chunk (or 1x reload if hash stale)
    Router->>Client: Fetch / cache hit (45s TTL) + extract Server-Timing
```
