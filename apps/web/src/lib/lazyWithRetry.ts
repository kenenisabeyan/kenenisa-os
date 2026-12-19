import React, { lazy } from 'react';

const CHUNK_RELOAD_KEY = 'kenenisa-os-chunk-reload';

/**
 * Wraps dynamic route imports so stale hashed chunks after a new deployment automatically recover once via reload.
 */
export function lazyWithRetry(
  factory: () => Promise<{ default: React.ComponentType }>,
): React.LazyExoticComponent<React.ComponentType> {
  return lazy(async () => {
    try {
      const mod = await factory();
      if (typeof window !== 'undefined') {
        window.sessionStorage.removeItem(CHUNK_RELOAD_KEY);
      }
      return mod;
    } catch (error) {
      if (typeof window !== 'undefined') {
        const message = error instanceof Error ? error.message : String(error);
        const isChunkError =
          message.includes('Failed to fetch dynamically imported module') ||
          message.includes('Importing a module script failed') ||
          message.includes('ChunkLoadError');
        const currentPath = window.location.pathname + window.location.search;
        const reloadedFor = window.sessionStorage.getItem(CHUNK_RELOAD_KEY);

        if (isChunkError && reloadedFor !== currentPath) {
          window.sessionStorage.setItem(CHUNK_RELOAD_KEY, currentPath);
          window.location.reload();
          return new Promise<{ default: React.ComponentType }>(() => {});
        }
      }
      throw error;
    }
  });
}
