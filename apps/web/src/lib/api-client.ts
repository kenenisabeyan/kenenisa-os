import type { ApiResponse, ApiErrorResponse } from '@kenenisa-os/shared';
import { webPerformanceProfiler } from './performance-profiler.js';

const getBaseUrl = (): string => {
  const envUrl = (import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL) as string | undefined;
  if (envUrl) {
    // When running in dev browser on port 5173 with Vite proxy enabled for /api,
    // prefer relative path '' so Vite seamlessly forwards to backend with native first-party cookies & no CORS friction
    if (typeof window !== 'undefined' && envUrl.includes('localhost:3000') && window.location.port === '5173') {
      return '';
    }
    // Clean trailing slashes and ensure /api/v1 is not duplicated when endpoints prefix with /api/v1
    return envUrl.trim().replace(/\/+$/, '').replace(/\/api\/v1\/?$/, '');
  }
  return '';
};

const BASE_URL = getBaseUrl();

export class ApiError extends Error {
  public readonly code: string;
  public readonly status: number;
  public readonly details?: unknown;

  constructor(message: string, status: number, code: string, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

/**
 * Type guard for ApiError that reliably survives module chunk splitting and transpiled prototype boundaries.
 */
export function isApiError(err: unknown): err is ApiError {
  return (
    err instanceof ApiError ||
    (typeof err === 'object' && err !== null && (err as { name?: string }).name === 'ApiError')
  );
}

export interface ApiClientOptions extends RequestInit {
  skipCache?: boolean;
  cacheTtlMs?: number;
  timeoutMs?: number;
}

// In-memory cache & in-flight request deduplication store
interface CacheEntry {
  data: unknown;
  timestamp: number;
}

const apiCache = new Map<string, CacheEntry>();
const inFlightRequests = new Map<string, Promise<unknown>>();

// Default cache duration for read-only GET requests (45 seconds)
const DEFAULT_CACHE_TTL_MS = 45000;

/**
 * Invalidate cached API responses by URL prefix or purge all.
 */
export function invalidateApiCache(prefix?: string): void {
  if (!prefix) {
    apiCache.clear();
    return;
  }
  for (const key of apiCache.keys()) {
    if (key.includes(prefix)) {
      apiCache.delete(key);
    }
  }
}

let wakePromise: Promise<boolean> | null = null;
let lastWakeAt = 0;

/**
 * Triggers a deduplicated, lightweight health ping to wake sleeping Render instances before auth or data calls.
 */
export function wakeBackend(): Promise<boolean> {
  if (typeof window === 'undefined') return Promise.resolve(true);
  const now = Date.now();
  if (wakePromise && now - lastWakeAt < 30000) {
    return wakePromise;
  }
  lastWakeAt = now;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 55000);
  wakePromise = fetch(`${BASE_URL}/api/v1/health`, {
    method: 'GET',
    credentials: 'omit',
    signal: controller.signal,
  })
    .then((res) => res.ok)
    .catch(() => false)
    .finally(() => {
      window.clearTimeout(timer);
    });
  return wakePromise;
}

/**
 * Prefetches an API endpoint into memory cache in the background (e.g. on sidebar link hover).
 */
export function prefetchApi<T>(endpoint: string): void {
  void apiClient<T>(endpoint).catch(() => {
    // Non-blocking background prefetch
  });
}

/**
 * Returns cached data synchronously if fresh, or null.
 */
export function getCachedApiData<T>(endpoint: string): T | null {
  const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint}`;
  const cached = apiCache.get(url);
  if (cached && Date.now() - cached.timestamp < DEFAULT_CACHE_TTL_MS) {
    return cached.data as T;
  }
  return null;
}

export async function apiClient<T>(endpoint: string, options: ApiClientOptions = {}): Promise<T> {
  const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${endpoint}`;
  const method = (options.method || 'GET').toUpperCase();
  const isGet = method === 'GET';
  const cacheKey = url;
  const ttl = options.cacheTtlMs ?? DEFAULT_CACHE_TTL_MS;

  // 1. Invalidate cache on mutations
  if (!isGet) {
    // Invalidate affected cache keys
    if (url.includes('/tasks')) {
      invalidateApiCache('/tasks');
      invalidateApiCache('/dashboard');
      invalidateApiCache('/graduation');
      invalidateApiCache('/planning');
    } else if (url.includes('/projects') || url.includes('/workstreams') || url.includes('/goals')) {
      invalidateApiCache('/projects');
      invalidateApiCache('/workstreams');
      invalidateApiCache('/goals');
      invalidateApiCache('/dashboard');
      invalidateApiCache('/graduation');
    } else {
      invalidateApiCache();
    }
  }

  // 2. Serve from memory cache for GET requests if fresh
  if (isGet && !options.skipCache) {
    const cached = apiCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < ttl) {
      webPerformanceProfiler.recordApiCall({
        endpoint,
        method,
        status: 200,
        clientDurationUs: 50,
        clientDurationMs: 0.05,
        serverTotalMs: 0,
        serverDbMs: 0,
        serverDbUs: 0,
        dbQueryCount: 0,
        cached: true,
        timestamp: Date.now(),
      });
      return cached.data as T;
    }

    // 3. In-flight request deduplication: reuse active network promise
    const inFlight = inFlightRequests.get(cacheKey);
    if (inFlight) {
      return inFlight as Promise<T>;
    }
  }

  const headers = new Headers(options.headers || {});
  if (options.body && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  // Execute network request with deduplication tracking & bounded timeout (60s to accommodate Render free tier spin-up)
  const timeoutMs = options.timeoutMs ?? 60000;
  const abortController = new AbortController();
  const timeoutId = setTimeout(() => {
    abortController.abort();
  }, timeoutMs);

  const requestPromise = (async (): Promise<T> => {
    const t0 = performance.now();
    try {
      let response: Response;
      try {
        response = await fetch(url, {
          ...options,
          signal: options.signal || abortController.signal,
          headers,
          credentials: 'include', // Critical for sending and receiving HTTP-only auth cookies
        });
      } catch (networkErr: unknown) {
        if (abortController.signal.aborted) {
          throw new ApiError(
            `Request to ${url} timed out after ${Math.round(timeoutMs / 1000)}s. If your backend is hosted on Render free tier, it may still be waking up from inactivity — please wait a moment and try again.`,
            408,
            'REQUEST_TIMEOUT',
          );
        }
        const errMsg = networkErr instanceof Error ? networkErr.message : 'Network request failed';
        throw new ApiError(
          errMsg === 'Failed to fetch' || errMsg.includes('NetworkError') || errMsg.includes('Failed')
            ? `Unable to connect to the backend server (${url || '/api'}). Please ensure the API server is running on port 3000.`
            : errMsg,
          0,
          'NETWORK_ERROR',
          networkErr,
        );
      }

      const fetchDurationMs = performance.now() - t0;
      const fetchDurationUs = fetchDurationMs * 1000;

      // Extract Server-Timing breakdown
      const serverTiming = response.headers.get('Server-Timing');
      let serverTotalMs: number | undefined;
      let serverDbMs: number | undefined;
      let dbQueryCount: number | undefined;

      if (serverTiming) {
        const parts = serverTiming.split(',').map((p) => p.trim());
        for (const part of parts) {
          if (part.startsWith('total;dur=')) {
            serverTotalMs = parseFloat(part.split('total;dur=')[1]);
          } else if (part.startsWith('db;dur=')) {
            const match = part.match(/db;dur=([0-9.]+)/);
            if (match) serverDbMs = parseFloat(match[1]);
            const descMatch = part.match(/desc="[^"]*\((\d+)\s+queries\)"/);
            if (descMatch) dbQueryCount = parseInt(descMatch[1], 10);
          }
        }
      }

      webPerformanceProfiler.recordApiCall({
        endpoint,
        method,
        status: response.status,
        clientDurationUs: parseFloat(fetchDurationUs.toFixed(1)),
        clientDurationMs: parseFloat(fetchDurationMs.toFixed(3)),
        serverTotalMs,
        serverDbMs,
        serverDbUs: serverDbMs ? parseFloat((serverDbMs * 1000).toFixed(1)) : undefined,
        dbQueryCount,
        cached: false,
        timestamp: Date.now(),
      });

      let data: ApiResponse<T>;
      try {
        data = (await response.json()) as ApiResponse<T>;
      } catch {
        throw new ApiError(
          `Invalid response received from server (${response.status} ${response.statusText})`,
          response.status,
          'INVALID_RESPONSE',
        );
      }

      if (!data.success || !response.ok) {
        const errorPayload = data as ApiErrorResponse;
        const errorMsg = errorPayload.message || 'An error occurred during API request';
        const errorCode = errorPayload.error?.code || 'UNKNOWN_ERROR';
        const errorDetails = errorPayload.error?.details;
        throw new ApiError(errorMsg, response.status, errorCode, errorDetails);
      }

      // Store in memory cache for GET requests
      if (isGet) {
        apiCache.set(cacheKey, { data: data.data, timestamp: Date.now() });
      }

      return data.data;
    } finally {
      clearTimeout(timeoutId);
      if (isGet) {
        inFlightRequests.delete(cacheKey);
      }
    }
  })();

  if (isGet) {
    inFlightRequests.set(cacheKey, requestPromise);
  }

  return requestPromise;
}
