import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * useScrollReveal: High-performance scroll-triggered reveal animation engine.
 * Automatically observes DOM elements with .scroll-reveal, .scroll-reveal-left,
 * .scroll-reveal-right, or .scroll-reveal-scale, smoothly activating them when
 * scrolled into view with GPU-accelerated cubic-bezier transitions.
 */
export function useScrollReveal() {
  const location = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const selector =
      '.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale, .scroll-reveal-blur';

    // If IntersectionObserver is not supported or user prefers reduced motion, reveal everything immediately
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll(selector).forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i++) {
          const entry = entries[i];
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      {
        // High-performance aggressive pre-reveal: triggers well before entering viewport on desktop & rapid mobile touch scrolls
        threshold: 0.01,
        rootMargin: '320px 0px 320px 0px',
      }
    );

    const observeUnrevealed = () => {
      const elements = document.querySelectorAll(`${selector}:not(.is-revealed)`);
      const viewportCeiling = window.innerHeight * 1.5;

      for (let i = 0; i < elements.length; i++) {
        const el = elements[i] as HTMLElement;
        const rect = el.getBoundingClientRect();

        // Immediately reveal hero, above-fold, and scrolled-past elements so touch momentum never flashes hidden cards
        if (rect.top <= viewportCeiling) {
          el.classList.add('is-revealed');
        } else {
          observer.observe(el);
        }
      }
    };

    // Run on initial paint via RAF for zero layout thrashing
    const rafId = requestAnimationFrame(observeUnrevealed);

    // Watch for newly mounted DOM nodes (excluding click ripples) without monitoring class attributes
    let mutationRaf: number | null = null;
    const mutationObserver = new MutationObserver((mutations) => {
      let hasRelevantNodes = false;
      for (let i = 0; i < mutations.length; i++) {
        const added = mutations[i].addedNodes;
        for (let j = 0; j < added.length; j++) {
          const node = added[j];
          if (node instanceof HTMLElement && !node.classList.contains('interaction-ripple-wave')) {
            hasRelevantNodes = true;
            break;
          }
        }
        if (hasRelevantNodes) break;
      }
      if (hasRelevantNodes) {
        if (mutationRaf) cancelAnimationFrame(mutationRaf);
        mutationRaf = requestAnimationFrame(observeUnrevealed);
      }
    });

    const handleHashChange = () => {
      requestAnimationFrame(observeUnrevealed);
    };

    if (document.body) {
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }
    window.addEventListener('hashchange', handleHashChange, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      if (mutationRaf) cancelAnimationFrame(mutationRaf);
      window.removeEventListener('hashchange', handleHashChange);
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [location.pathname]);
}

/**
 * useScrollPosition: Returns live scroll metrics for scroll-driven parallax movements.
 */
export function useScrollPosition() {
  const [position, setPosition] = useState({
    scrollY: 0,
    scrollProgress: 0,
    scrollDirection: 'down' as 'down' | 'up',
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let lastScrollY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
          const progress = totalHeight > 0 ? Math.min(100, Math.max(0, (currentScrollY / totalHeight) * 100)) : 0;
          const direction = currentScrollY > lastScrollY ? 'down' : 'up';

          setPosition({
            scrollY: currentScrollY,
            scrollProgress: progress,
            scrollDirection: direction,
          });

          lastScrollY = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return position;
}

