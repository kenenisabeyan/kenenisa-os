<div align="center">

<a href="../../../../docs/architecture/README.md">
  <img src="../../../../docs/assets/architecture-observability-resilience.svg" alt="KENENISA OS Frontend Resilience and Performance Telemetry" width="100%" />
</a>

<br />

[![Web Workspace](https://img.shields.io/badge/←_apps/web-0F172A?style=for-the-badge)](../../README.md)
[![Components](https://img.shields.io/badge/UI_Components-3AB1EC?style=for-the-badge)](../components/README.md)
[![Architecture](https://img.shields.io/badge/Architecture-6366F1?style=for-the-badge)](../../../../docs/architecture/frontend-architecture.md)

</div>

# ⚡ Client Resilience, Telemetry & Motion Core (`apps/web/src/lib`)

Client-side networking, performance profiling, GPU scroll reveal, and time formatting architecture powering `@kenenisa-os/web`.

---

## 🧩 Core Utility Modules

| Module | Architectural Responsibility | Key Invariants |
| :--- | :--- | :--- |
| **[`api-client.ts`](./api-client.ts)** | Resilient HTTP Client | **45s in-memory GET cache**, in-flight promise deduplication, prefix-aware mutation cache purge, **`60s` Render cold-start timeout**, `VITE_API_URL` trailing-slash normalization, and `Server-Timing` header extraction |
| **[`performance-profiler.ts`](./performance-profiler.ts)** | `WebPerformanceProfilerRegistry` | Correlates React `Profiler` render/commit microseconds, First Meaningful Content (FMC), cold vs warm navigation speeds, and backend DB latency |
| **[`useScrollReveal.ts`](./useScrollReveal.ts)** | Zero-Thrash Scroll Reveal | `IntersectionObserver` with **`240px` pre-reveal buffer**, instant RAF reveal for nodes within `1.5× window.innerHeight` (zero first-scroll delay below hero), and `MutationObserver` dynamic mount tracking |
| **[`useInteractiveMotion.ts`](./useInteractiveMotion.ts)** | GPU Micro-Interactions | Hardware-accelerated hover/focus motion helpers |
| **[`dateTime.ts`](./dateTime.ts)** | Timezone Formatting | Verified against DST/ISO edge cases by [`dateTime.test.ts`](./dateTime.test.ts) |
| **[`utils.ts`](./utils.ts)** | Class Composer | Deterministic `cn()` utility combining `clsx` + `tailwind-merge` |
