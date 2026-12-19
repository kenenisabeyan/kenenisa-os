export interface ScrollMetrics {
  scrollY: number;
  maxScrollY: number;
  ratio: number;
  percent: number;
  direction: 'up' | 'down' | 'idle';
  isScrolled: boolean;
  isNearBottom: boolean;
}

export interface SmoothScrollOptions {
  durationMs?: number;
  extraOffsetPx?: number;
  block?: 'start' | 'center';
  onComplete?: () => void;
}

let activeScrollRafId: number | null = null;
let cleanupInterruptListeners: (() => void) | null = null;

/**
 * Quintic ease-out curve for brisk initial motion that settles smoothly without abrupt stops.
 */
export function easeOutQuint(progress: number): number {
  const t = Math.min(1, Math.max(0, progress));
  return 1 - Math.pow(1 - t, 5);
}

/**
 * Scales smooth scroll duration proportionally to pixel distance, keeping jumps crisp yet fluid.
 */
export function computeScrollDuration(distancePx: number): number {
  const absDistance = Math.abs(distancePx);
  if (absDistance < 24) return 180;
  return Math.round(Math.min(680, Math.max(300, 260 + absDistance * 0.22)));
}

/**
 * Computes pure scroll progress and direction metrics from current viewport geometry.
 */
export function computeScrollMetrics(
  currentScrollY: number,
  previousScrollY: number,
  scrollHeight: number,
  innerHeight: number,
): ScrollMetrics {
  const safeY = Math.max(0, currentScrollY);
  const maxScrollY = Math.max(0, scrollHeight - innerHeight);
  const ratio = maxScrollY > 0 ? Math.min(1, Math.max(0, safeY / maxScrollY)) : 0;
  const percent = Math.round(ratio * 100);
  const delta = safeY - previousScrollY;

  let direction: 'up' | 'down' | 'idle' = 'idle';
  if (delta > 1) direction = 'down';
  else if (delta < -1) direction = 'up';

  return {
    scrollY: safeY,
    maxScrollY,
    ratio,
    percent,
    direction,
    isScrolled: safeY > 30,
    isNearBottom: maxScrollY > 80 && maxScrollY - safeY < 140,
  };
}

/**
 * Measures active fixed-header clearance dynamically so anchored headings never land under nav chrome.
 */
export function getStickyHeaderOffset(extraPaddingPx = 16): number {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return 80 + extraPaddingPx;
  }
  const header = document.querySelector<HTMLElement>('header.fixed');
  const headerHeight = header ? header.getBoundingClientRect().height : 72;
  return Math.round(headerHeight + extraPaddingPx);
}

/**
 * Cancels any running programmatic scroll animation so native wheel/touch input always retains priority.
 */
export function cancelActiveSmoothScroll(): void {
  if (activeScrollRafId !== null && typeof window !== 'undefined') {
    window.cancelAnimationFrame(activeScrollRafId);
    activeScrollRafId = null;
  }
  if (cleanupInterruptListeners) {
    cleanupInterruptListeners();
    cleanupInterruptListeners = null;
  }
}

/**
 * Smoothly scrolls window to a target vertical offset while cancelling immediately on user input.
 */
export function smoothScrollToY(targetY: number, options: SmoothScrollOptions = {}): void {
  if (typeof window === 'undefined') return;

  cancelActiveSmoothScroll();

  const clampedTargetY = Math.max(
    0,
    Math.min(
      targetY,
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight),
    ),
  );

  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    window.scrollTo({ top: clampedTargetY, left: 0, behavior: 'auto' });
    options.onComplete?.();
    return;
  }

  const startY = window.scrollY;
  const distance = clampedTargetY - startY;

  if (Math.abs(distance) < 4) {
    window.scrollTo({ top: clampedTargetY, left: 0, behavior: 'auto' });
    options.onComplete?.();
    return;
  }

  const duration = options.durationMs ?? computeScrollDuration(distance);
  const startTime = performance.now();

  const interrupt = () => {
    cancelActiveSmoothScroll();
  };

  window.addEventListener('wheel', interrupt, { passive: true, once: true });
  window.addEventListener('touchstart', interrupt, { passive: true, once: true });
  window.addEventListener('pointerdown', interrupt, { passive: true, once: true });

  cleanupInterruptListeners = () => {
    window.removeEventListener('wheel', interrupt);
    window.removeEventListener('touchstart', interrupt);
    window.removeEventListener('pointerdown', interrupt);
  };

  const step = (now: number) => {
    const elapsed = now - startTime;
    const rawProgress = duration > 0 ? Math.min(1, elapsed / duration) : 1;
    const eased = easeOutQuint(rawProgress);

    window.scrollTo(0, startY + distance * eased);

    if (rawProgress < 1) {
      activeScrollRafId = window.requestAnimationFrame(step);
    } else {
      cancelActiveSmoothScroll();
      options.onComplete?.();
    }
  };

  activeScrollRafId = window.requestAnimationFrame(step);
}

/**
 * Smoothly scrolls to a DOM element with sticky header clearance or centered focus framing.
 */
export function smoothScrollToElement(
  element: HTMLElement | null,
  options: SmoothScrollOptions = {},
): boolean {
  if (!element || typeof window === 'undefined') return false;

  const rect = element.getBoundingClientRect();
  const absoluteTop = rect.top + window.scrollY;

  let targetY: number;
  if (options.block === 'center') {
    const centerOffset = Math.max(getStickyHeaderOffset(12), (window.innerHeight - rect.height) / 2);
    targetY = absoluteTop - centerOffset;
  } else {
    targetY = absoluteTop - getStickyHeaderOffset(options.extraOffsetPx ?? 16);
  }

  smoothScrollToY(targetY, options);
  return true;
}

/**
 * Smoothly scrolls to an element matching a section ID.
 */
export function smoothScrollToId(id: string, options: SmoothScrollOptions = {}): boolean {
  if (!id || typeof document === 'undefined') return false;
  const cleanId = id.replace(/^#/, '');
  const el = document.getElementById(cleanId);
  return smoothScrollToElement(el, options);
}

/**
 * Smoothly returns the viewport to the top of the page.
 */
export function smoothScrollToTop(options: SmoothScrollOptions = {}): void {
  smoothScrollToY(0, options);
}
