import { flushSync } from 'react-dom';

export interface ViewTransitionLike {
  finished?: Promise<unknown>;
  ready?: Promise<unknown>;
  updateCallbackDone?: Promise<unknown>;
  skipTransition?: () => void;
}

type StartViewTransitionFn = (callback: () => void | Promise<void>) => ViewTransitionLike;

/**
 * Detects whether native View Transitions API is available and user prefers motion.
 */
export function canUseViewTransition(
  doc: { startViewTransition?: StartViewTransitionFn } | undefined = typeof document !== 'undefined'
    ? (document as unknown as { startViewTransition?: StartViewTransitionFn })
    : undefined,
  win: { matchMedia?: (query: string) => { matches: boolean } } | undefined = typeof window !== 'undefined'
    ? window
    : undefined,
): boolean {
  if (!doc || typeof doc.startViewTransition !== 'function') {
    return false;
  }
  if (win && typeof win.matchMedia === 'function') {
    if (win.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
  }
  return true;
}

export interface NavClickEventLike {
  metaKey?: boolean;
  ctrlKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
  button?: number;
}

/**
 * Returns true only for primary unmodified clicks so Cmd/Ctrl/middle clicks still open new tabs natively.
 */
export function isPrimaryNavClick(event?: NavClickEventLike | null): boolean {
  if (!event) return true;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return false;
  }
  if (typeof event.button === 'number' && event.button !== 0) {
    return false;
  }
  return true;
}

/**
 * Runs a DOM/state transition via document.startViewTransition when supported, otherwise runs synchronously.
 */
export function runViewTransition(
  update: () => void,
  doc: { startViewTransition?: StartViewTransitionFn } | undefined = typeof document !== 'undefined'
    ? (document as unknown as { startViewTransition?: StartViewTransitionFn })
    : undefined,
  win: { matchMedia?: (query: string) => { matches: boolean } } | undefined = typeof window !== 'undefined'
    ? window
    : undefined,
): boolean {
  if (!canUseViewTransition(doc, win) || !doc?.startViewTransition) {
    update();
    return false;
  }

  try {
    doc.startViewTransition(() => {
      flushSync(() => {
        update();
      });
    });
    return true;
  } catch {
    update();
    return false;
  }
}
