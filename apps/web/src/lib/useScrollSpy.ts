import { useEffect, useState } from 'react';

export interface ScrollSpySection {
  id: string;
  label: string;
}

export interface SectionRectSnapshot {
  id: string;
  top: number;
  bottom: number;
}

/**
 * Pure geometry resolver selecting the section currently aligned with the viewport focal line.
 */
export function resolveActiveSectionFromRects(
  sections: readonly SectionRectSnapshot[],
  focalOffsetPx: number,
): string | null {
  if (sections.length === 0) return null;

  for (let i = 0; i < sections.length; i++) {
    const s = sections[i];
    if (s.top <= focalOffsetPx && s.bottom >= focalOffsetPx) {
      return s.id;
    }
  }

  let bestAbove: string | null = null;
  for (let i = 0; i < sections.length; i++) {
    if (sections[i].top <= focalOffsetPx) {
      bestAbove = sections[i].id;
    }
  }

  return bestAbove ?? sections[0].id;
}

/**
 * Tracks active anchored section ID across scroll via IntersectionObserver + passive fallback updates.
 */
export function useScrollSpy(sections: readonly ScrollSpySection[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(() => sections[0]?.id ?? null);

  useEffect(() => {
    if (typeof window === 'undefined' || sections.length === 0) {
      setActiveId(null);
      return;
    }

    setActiveId(sections[0].id);

    const evaluateActiveSection = () => {
      const snapshots: SectionRectSnapshot[] = [];
      for (let i = 0; i < sections.length; i++) {
        const el = document.getElementById(sections[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        snapshots.push({
          id: sections[i].id,
          top: rect.top,
          bottom: rect.bottom,
        });
      }
      if (snapshots.length === 0) return;

      // Near top of page always pins to hero/first section cleanly
      if (window.scrollY < 48) {
        setActiveId(snapshots[0].id);
        return;
      }

      // Near bottom highlights final tracked section cleanly
      const maxScrollY = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScrollY > 80 && maxScrollY - window.scrollY < 40) {
        setActiveId(snapshots[snapshots.length - 1].id);
        return;
      }

      const focalY = Math.round(window.innerHeight * 0.28);
      const nextId = resolveActiveSectionFromRects(snapshots, focalY);
      if (nextId) {
        setActiveId((prev) => (prev === nextId ? prev : nextId));
      }
    };

    const rafInit = window.requestAnimationFrame(evaluateActiveSection);

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        () => {
          evaluateActiveSection();
        },
        {
          rootMargin: '-20% 0px -55% 0px',
          threshold: [0, 0.15, 0.5],
        },
      );

      for (let i = 0; i < sections.length; i++) {
        const el = document.getElementById(sections[i].id);
        if (el) observer.observe(el);
      }
    }

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          evaluateActiveSection();
          ticking = false;
        });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('hashchange', evaluateActiveSection, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafInit);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', evaluateActiveSection);
      observer?.disconnect();
    };
  }, [sections]);

  return activeId;
}
