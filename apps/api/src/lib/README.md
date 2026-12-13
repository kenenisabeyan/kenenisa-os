<div align="center">

<a href="../../../../docs/architecture/README.md">
  <img src="../../../../docs/assets/architecture-observability-resilience.svg" alt="KENENISA OS Observability Telemetry and Serverless Cold-Start Resilience" width="100%" />
</a>

<br />

[![API Workspace](https://img.shields.io/badge/←_apps/api-0F172A?style=for-the-badge)](../../README.md)
[![Architecture](https://img.shields.io/badge/Architecture-3AB1EC?style=for-the-badge)](../../../../docs/architecture/README.md)
[![Middleware](https://img.shields.io/badge/Middleware_Chain-6366F1?style=for-the-badge)](../middleware/README.md)

</div>

# 🧰 Core Infrastructure Primitives (`apps/api/src/lib`)

Low-level singleton infrastructure governing database fault tolerance, nanosecond latency instrumentation, and structured logging across `@kenenisa-os/api`.

---

## 🏗️ Module Architecture & Responsibilities

| Module | Core Pattern | Engineering Guarantees |
| :--- | :--- | :--- |
| **[`prisma.ts`](./prisma.ts)** | `$extends` Query Proxy | Wraps `$allOperations` with **up to 3 exponential retries** (`1.2s / 2.4s / 3.6s`) for serverless cold starts (`P1001`, `P1002`, `P1008`, `P1017`, `57P01`, `ETIMEDOUT`, `ECONNRESET`), slow-query alerts (`> 150ms`), and live DB timing recording |
| **[`performance-profiler.ts`](./performance-profiler.ts)** | `AsyncLocalStorage` + Ring Buffers | Correlates `requestPerfStorage` (`hrtime.bigint()`) across async calls, aggregates `p95TotalMs` / `min` / `max` over circular buffers (`200` routes, `500` DB queries), and stores `AiPhaseTiming` breakdowns |
| **[`logger.ts`](./logger.ts)** | Structured Pino Streams | JSON production logging + `pino-pretty` dev formatting paired cleanly with `X-Request-ID` tracing |

---

## 📊 Telemetry Correlation Flow

```mermaid
sequenceDiagram
    participant MW as requestLogger (middleware)
    participant ALS as requestPerfStorage (ALS)
    participant PR as Prisma $allOperations
    participant PRF as performanceProfiler

    MW->>ALS: Bind RequestPerfContext (startNs, requestId)
    PR->>ALS: Accumulate dbQueryCount & totalDbNs
    PR->>PRF: Record DbQueryMetric (warn if > 150ms)
    MW-->>MW: Intercept writeHead -> Emit Server-Timing (db, compute, total)
    MW->>PRF: Persist RouteTimingMetric (compute p95 / avg)
```

> [!NOTE]
> Exposed live to the developer inspector modal via `GET /api/v1/performance/metrics`.
