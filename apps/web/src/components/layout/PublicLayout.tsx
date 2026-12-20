import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { Link, useNavigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../../features/auth/useAuth.js';
import { useScrollReveal } from '../../lib/useScrollReveal.js';
import { useInteractiveMotion } from '../../lib/useInteractiveMotion.js';
import { useScrollSpy, type ScrollSpySection } from '../../lib/useScrollSpy.js';
import {
  computeScrollMetrics,
  smoothScrollToElement,
  smoothScrollToId,
  smoothScrollToTop,
  cancelActiveSmoothScroll,
} from '../../lib/smoothScroll.js';
import { isPrimaryNavClick, runViewTransition } from '../../lib/viewTransitions.js';

const ROUTE_SECTIONS: Record<string, readonly ScrollSpySection[]> = {
  '/': [
    { id: 'hero', label: 'Overview' },
    { id: 'metrics', label: 'Metrics' },
    { id: 'workstreams', label: 'Workstreams' },
    { id: 'roadmap', label: 'Roadmap' },
  ],
  '/about': [
    { id: 'hero', label: 'Mission' },
    { id: 'principles', label: 'Principles' },
    { id: 'roadmap', label: 'R&D Roadmap' },
    { id: 'stack', label: 'Tech Stack' },
  ],
  '/capabilities': [
    { id: 'hero', label: 'Matrix' },
    { id: 'execution', label: 'Execution' },
    { id: 'capacity', label: 'Capacity' },
    { id: 'evidence', label: 'Evidence' },
    { id: 'ai', label: 'AI Core' },
  ],
  '/how-it-works': [
    { id: 'hero', label: 'Overview' },
    { id: 'deterministic', label: 'Deterministic' },
    { id: 'proof', label: 'Proof Vault' },
    { id: 'growth', label: 'Growth Loop' },
  ],
};

const EMPTY_SECTIONS: readonly ScrollSpySection[] = [];

interface PublicLayoutProps {
  children?: React.ReactNode;
}

interface MenuItem {
  id: string;
  label: string;
  path?: string;
  hasSubmenu?: boolean;
  subLinks?: { label: string; path: string }[];
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const routeSections = ROUTE_SECTIONS[location.pathname] ?? EMPTY_SECTIONS;
  const activeSectionId = useScrollSpy(routeSections);
  const activeSectionLabel = routeSections.find((s) => s.id === activeSectionId)?.label;
  useScrollReveal();
  useInteractiveMotion();
  
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const layoutRootRef = useRef<HTMLDivElement>(null);
  const isScrolledRef = useRef(false);
  const previousScrollYRef = useRef(0);
  const horizontalProgressRef = useRef<HTMLDivElement>(null);
  const verticalProgressRef = useRef<HTMLDivElement>(null);
  const circleProgressRef = useRef<SVGCircleElement>(null);
  const fabButtonRef = useRef<HTMLButtonElement>(null);

  // High-performance RAF scroll monitor: updates progress bars, CSS vars & header chrome with 0 React re-renders
  useEffect(() => {
    let ticking = false;

    const updateScrollMetrics = () => {
      const metrics = computeScrollMetrics(
        window.scrollY,
        previousScrollYRef.current,
        document.documentElement.scrollHeight,
        window.innerHeight,
      );
      previousScrollYRef.current = metrics.scrollY;

      if (layoutRootRef.current) {
        if (isScrolledRef.current !== metrics.isScrolled) {
          isScrolledRef.current = metrics.isScrolled;
          layoutRootRef.current.dataset.scrolled = metrics.isScrolled ? 'true' : 'false';
        }
        if (metrics.direction !== 'idle') {
          layoutRootRef.current.dataset.scrollDir = metrics.direction;
        }
        layoutRootRef.current.dataset.atBottom = metrics.isNearBottom ? 'true' : 'false';
        layoutRootRef.current.style.setProperty('--scroll-progress', metrics.ratio.toFixed(4));
      }

      if (horizontalProgressRef.current) {
        horizontalProgressRef.current.style.transform = `scaleX(${metrics.ratio})`;
      }
      if (verticalProgressRef.current) {
        verticalProgressRef.current.style.transform = `scaleY(${metrics.ratio})`;
      }
      if (circleProgressRef.current) {
        const circumference = 138.23;
        circleProgressRef.current.style.strokeDashoffset = `${circumference - metrics.ratio * circumference}`;
      }
      if (fabButtonRef.current) {
        fabButtonRef.current.setAttribute('aria-label', `Scroll to Top (${metrics.percent}% read)`);
        fabButtonRef.current.title = `Back to top (${metrics.percent}%)`;
      }

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScrollMetrics);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    updateScrollMetrics();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Global interruptible smooth scrolling for in-page anchor links (e.g. #workstreams, #principles, #roadmap)
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!target) return;
      const href = target.getAttribute('href');
      if (!href || href === '#' || href.length < 2) return;

      const id = href.replace('#', '');
      if (smoothScrollToId(id)) {
        e.preventDefault();
        window.history.pushState(null, '', href);
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  // Instantly position new page at top before browser paint on route change, or smooth-scroll to hash anchor
  useLayoutEffect(() => {
    setDrawerOpen(false);
    cancelActiveSmoothScroll();

    if (location.hash) {
      const id = location.hash.replace('#', '');
      const timer = setTimeout(() => {
        smoothScrollToId(id);
      }, 60);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [location.pathname, location.hash]);

  const scrollToTarget = (targetPathWithHash: string, e?: React.MouseEvent) => {
    if (e && !isPrimaryNavClick(e)) {
      return;
    }
    if (e) {
      e.preventDefault();
    }
    setDrawerOpen(false);

    if (targetPathWithHash.startsWith('mailto:')) {
      window.location.href = targetPathWithHash;
      return;
    }

    const [targetPath, hash] = targetPathWithHash.split('#');
    const normalizedTarget = targetPath || '/';

    // If already on the target page:
    if (location.pathname === normalizedTarget) {
      if (hash && smoothScrollToId(hash)) {
        return;
      }
      const hero = document.getElementById('hero');
      if (hero) {
        smoothScrollToElement(hero, { extraOffsetPx: 16 });
      } else {
        smoothScrollToTop();
      }
      return;
    }

    // Navigating to a different page: let route effect position cleanly
    runViewTransition(() => {
      navigate(targetPathWithHash);
    });
  };

  // Close drawer/modals on Escape and support Alt+ArrowUp/Down section-to-section smooth stepping
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && (drawerOpen || contactModalOpen || cvModalOpen)) {
        setDrawerOpen(false);
        setContactModalOpen(false);
        setCvModalOpen(false);
        return;
      }

      const target = e.target as HTMLElement | null;
      const isEditable =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        Boolean(target?.isContentEditable);

      if (e.altKey && !isEditable && routeSections.length > 0 && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
        e.preventDefault();
        const currentIndex = Math.max(
          0,
          routeSections.findIndex((s) => s.id === activeSectionId),
        );
        const delta = e.key === 'ArrowDown' ? 1 : -1;
        const nextIndex = Math.min(routeSections.length - 1, Math.max(0, currentIndex + delta));
        const nextSection = routeSections[nextIndex];
        if (nextSection) {
          smoothScrollToId(nextSection.id);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen, contactModalOpen, cvModalOpen, routeSections, activeSectionId]);

  // Lock body scroll when drawer or modal is open
  useEffect(() => {
    if (drawerOpen || contactModalOpen || cvModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen, contactModalOpen, cvModalOpen]);

  // Center desktop header links that appear smoothly only when scrolling starts
  const headerNavLinks = [
    { label: 'HOME', path: '/' },
    { label: 'ABOUT', path: '/about' },
    { label: 'CAPABILITIES', path: '/capabilities' },
    { label: 'HOW IT WORKS', path: '/how-it-works' },
    { label: 'CONTACT', isContact: true },
  ];

  // Drawer menu items matching core Kenenisa OS routes (Home, About, Capabilities, How It Works, Contact)
  const drawerMenuItems: MenuItem[] = [
    {
      id: 'home',
      label: 'Home',
      path: '/',
      hasSubmenu: true,
      subLinks: [
        { label: 'System Overview', path: '/' },
        { label: 'Strategic Roadmap', path: '/#roadmap' },
        { label: 'Core Metrics', path: '/#metrics' },
      ],
    },
    {
      id: 'about',
      label: 'About',
      path: '/about',
      hasSubmenu: true,
      subLinks: [
        { label: 'Product Mission & Bio', path: '/about' },
        { label: 'Core Engineering Principles', path: '/about#principles' },
        { label: 'R&D Serpentine Roadmap', path: '/about#roadmap' },
        { label: 'Technology Stack', path: '/about#stack' },
      ],
    },
    {
      id: 'capabilities',
      label: 'Capabilities',
      path: '/capabilities',
      hasSubmenu: true,
      subLinks: [
        { label: 'System Capabilities Matrix', path: '/capabilities' },
        { label: 'Execution Engine (MOD-01)', path: '/capabilities#execution' },
        { label: 'Capacity Planning (MOD-02)', path: '/capabilities#capacity' },
        { label: 'Evidence Vault (MOD-04)', path: '/capabilities#evidence' },
        { label: 'AI Advisory Core (MOD-06)', path: '/capabilities#ai' },
      ],
    },
    {
      id: 'how-it-works',
      label: 'How It Works',
      path: '/how-it-works',
      hasSubmenu: true,
      subLinks: [
        { label: 'Methodology Pipeline Flow', path: '/how-it-works' },
        { label: 'Deterministic Execution', path: '/how-it-works#deterministic' },
        { label: 'Observable Proof Vault', path: '/how-it-works#proof' },
        { label: 'Continuous Trajectory & Growth', path: '/how-it-works#growth' },
      ],
    },
    {
      id: 'contact',
      label: 'Contact',
      hasSubmenu: true,
      subLinks: [
        { label: 'Direct Email Briefing', path: 'mailto:beyankenenisa@gmail.com' },
        { label: 'ASTU Engineering Hub', path: '/about' },
        { label: 'Sign In / Account Access', path: '/login' },
      ],
    },
  ];

  const handleItemNavigate = (item: MenuItem) => {
    if (item.id === 'contact') {
      setDrawerOpen(false);
      setContactModalOpen(true);
      return;
    }
    if (item.path) {
      scrollToTarget(item.path);
    }
  };

  const handleToggleSubmenu = (itemId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedItem(expandedItem === itemId ? null : itemId);
  };

  const isItemActive = (item: MenuItem): boolean => {
    if (item.path === '/') {
      return location.pathname === '/';
    }
    if (item.path) {
      return location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);
    }
    return false;
  };

  return (
    <div
      ref={layoutRootRef}
      data-scrolled="false"
      className="group/scroll min-h-dvh bg-[#FAFAFA] text-slate-900 flex flex-col font-sans selection:bg-[#20B5D6]/20 selection:text-[#0b7994]"
    >
      
      {/* ══════════════════════════════════════════════════════════════════════
           STICKY NAVBAR: Dynamic scroll-triggered background and navigation
      ══════════════════════════════════════════════════════════════════════ */}
      {/* Vertical Scroll Progress Bar Indicator: Tracks body scroll progress along viewport right edge */}
      <div
        ref={verticalProgressRef}
        className="fixed top-0 right-0 w-[3px] h-full origin-top transform-gpu bg-gradient-to-b from-[#20B5D6] via-[#1aa3c2] to-[#FE721D] rounded-b-full transition-opacity duration-200 z-50 pointer-events-none opacity-0 group-data-[scrolled=true]/scroll:opacity-100"
        style={{ transform: 'scaleY(0)' }}
        role="progressbar"
        aria-label="Vertical body scroll progress"
      />

      <header
        className="vt-public-header fixed top-0 inset-x-0 z-40 h-16 sm:h-20 flex items-center px-4 sm:px-8 lg:px-14 justify-between transition-[background-color,border-color,box-shadow] duration-200 transform-gpu bg-transparent border-b border-transparent shadow-none group-data-[scrolled=true]/scroll:bg-white/95 group-data-[scrolled=true]/scroll:border-slate-100 group-data-[scrolled=true]/scroll:backdrop-blur-md group-data-[scrolled=true]/scroll:shadow-xs"
      >
        {/* Horizontal Scroll Progress Bar Indicator: Tracks body scroll progress along header top */}
        <div
          ref={horizontalProgressRef}
          className="absolute top-0 left-0 w-full h-[3px] origin-left transform-gpu bg-gradient-to-r from-[#20B5D6] via-[#1aa3c2] to-[#FE721D] rounded-r-full transition-opacity duration-200 z-50 pointer-events-none opacity-0 group-data-[scrolled=true]/scroll:opacity-100"
          style={{ transform: 'scaleX(0)' }}
          role="progressbar"
          aria-label="Body scroll progress"
        />

        {/* Author Brand Badge (Left) */}
        <a
          href="/"
          onClick={(e) => scrollToTarget('/', e)}
          className="flex items-center gap-3 sm:gap-3.5 group shrink-0 cursor-pointer"
          aria-label="Kenenisa OS Home"
        >
          <div className="relative shrink-0 w-10 h-10 sm:w-11 sm:h-11">
            <div className="w-full h-full rounded-full overflow-hidden shadow-sm group-hover:scale-105 transition-transform">
              <img
                src="/kenenisa-avatar.jpg"
                alt="Kenenisa OS"
                width={44}
                height={44}
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover aspect-square rounded-full"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/logo-icon.jpg';
                }}
              />
            </div>
            {/* Online Status Green Indicator Dot */}
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
          </div>
          <span className="font-black text-base sm:text-lg tracking-tight text-slate-900 group-hover:text-[#20B5D6] transition-colors leading-none flex items-center gap-1.5">
            <span>KENENISA</span>
            <span className="text-[#20B5D6]">OS</span>
          </span>
        </a>

        {/* Center Desktop Navigation (Clean uppercase typography: appears smoothly only on scroll) */}
        <nav
          aria-label="Public Center Navigation"
          className="hidden lg:flex items-center gap-5 sm:gap-7 py-1 transition-[opacity,transform] duration-200 ease-out transform-gpu opacity-0 -translate-y-2 pointer-events-none group-data-[scrolled=true]/scroll:opacity-100 group-data-[scrolled=true]/scroll:translate-y-0 group-data-[scrolled=true]/scroll:pointer-events-auto"
        >
          {headerNavLinks.map((link) => {
            if (link.isContact) {
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => setContactModalOpen(true)}
                  className={`link-underline-sweep py-1 text-xs font-bold tracking-widest uppercase transition-gpu-text cursor-pointer ${
                    contactModalOpen
                      ? 'text-[#20B5D6] font-black'
                      : 'text-slate-800 hover:text-[#FE721D]'
                  }`}
                >
                  {link.label}
                </button>
              );
            }

            const isActive =
              link.path === '/'
                ? location.pathname === '/'
                : location.pathname === link.path || location.pathname.startsWith(`${link.path}/`);

            return (
              <a
                key={link.path}
                href={link.path!}
                onClick={(e) => scrollToTarget(link.path!, e)}
                className={`link-underline-sweep py-1 text-xs font-bold tracking-widest uppercase transition-gpu-text cursor-pointer ${
                  isActive
                    ? 'text-[#20B5D6] font-black'
                    : 'text-slate-800 hover:text-[#FE721D]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Header Right Action Buttons (Section Pill, Drawer Hamburger & Direct Action) */}
        <div className="flex items-center gap-2.5">
          {activeSectionLabel && (
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-50/90 border border-cyan-200/80 text-[10px] font-black uppercase tracking-wider text-cyan-800 opacity-0 -translate-y-1 pointer-events-none group-data-[scrolled=true]/scroll:opacity-100 group-data-[scrolled=true]/scroll:translate-y-0 scroll-surface-transition">
              <span className="w-1.5 h-1.5 rounded-full bg-[#20B5D6]" />
              <span>{activeSectionLabel}</span>
            </span>
          )}
          {/* Menu Hamburger Button (Rounded Square with subtle border) */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="w-10 h-10 rounded-sm border border-slate-200/90 bg-white/95 text-slate-800 hover:bg-slate-50 group-data-[scrolled=true]/scroll:border-slate-200 group-data-[scrolled=true]/scroll:bg-white flex items-center justify-center shadow-xs transition-transform duration-150 hover:scale-105 active:scale-95 cursor-pointer"
            title="Open Menu"
            aria-label="Open Navigation Menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Desktop Direct App / Sign In Link */}
          {user ? (
            <button
              onClick={() => navigate('/app/dashboard')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#20B5D6] hover:bg-[#1aa3c2] text-white text-xs font-bold scroll-surface-transition hover:-translate-y-0.5 shadow-md shadow-cyan-500/20"
            >
              <span>App</span>
              <span>→</span>
            </button>
          ) : (
            <Link
              to="/login"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#FE721D] hover:bg-[#e56315] text-white text-xs font-bold scroll-surface-transition hover:-translate-y-0.5 shadow-md shadow-orange-500/20"
            >
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </header>

      {/* ══════════════════════════════════════════════════════════════════════
           SLIDE-OUT NAVIGATION DRAWER: Exact match to Screenshot 3
      ══════════════════════════════════════════════════════════════════════ */}
      {drawerOpen && (
        <>
          {/* Lightweight Frosted Backdrop Overlay for fast mobile open */}
          <div
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />

          {/* Slide-In White Drawer Panel from Right */}
          <aside
            className="fixed top-0 right-0 bottom-0 w-80 sm:w-96 max-w-[88vw] h-dvh bg-white z-50 shadow-2xl flex flex-col justify-between p-6 sm:p-7 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] animate-in slide-in-from-right duration-200 ease-out font-sans text-slate-900"
            aria-label="Slide-Out Navigation Drawer"
          >
            {/* Top Close Button & Brand Header */}
            <div className="shrink-0 flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="relative w-9 h-9 shrink-0 rounded-full overflow-hidden shadow-sm">
                  <img
                    src="/kenenisa-avatar.jpg"
                    alt="Kenenisa OS"
                    width={36}
                    height={36}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover aspect-square rounded-full"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/logo-icon.jpg';
                    }}
                  />
                </div>
                <span className="font-extrabold text-base tracking-tight text-slate-900 leading-none">
                  KENENISA <span className="text-[#20B5D6]">OS</span>
                </span>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="w-9 h-9 rounded-sm flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors text-2xl font-light cursor-pointer"
                aria-label="Close Menu"
              >
                ✕
              </button>
            </div>

            {/* Menu Navigation Items with dividers and '+' indicators (Exact match to reference) */}
            <div className="flex-1 overflow-y-auto overscroll-contain py-2 pr-1 space-y-0 [scrollbar-width:thin] [-ms-overflow-style:none]">
              {drawerMenuItems.map((item) => {
                const isActive = isItemActive(item);
                const isExpanded = expandedItem === item.id;

                return (
                  <div key={item.id} className="border-b border-slate-100 last:border-b-0">
                    <div
                      onClick={() => handleItemNavigate(item)}
                      className={`w-full py-3 sm:py-3.5 flex items-center justify-between text-left text-base sm:text-lg transition-colors cursor-pointer group ${
                        isActive ? 'text-[#20B5D6] font-semibold' : 'text-slate-800 font-medium hover:text-[#FE721D]'
                      }`}
                    >
                      <span className="tracking-tight select-none">{item.label}</span>
                      {item.hasSubmenu && (
                        <button
                          type="button"
                          onClick={(e) => handleToggleSubmenu(item.id, e)}
                          className={`p-1.5 -mr-1 rounded-md hover:bg-slate-100 text-lg font-light transition-transform duration-200 cursor-pointer ${
                            isActive ? 'text-[#20B5D6] font-normal' : 'text-slate-400 group-hover:text-[#FE721D]'
                          } ${isExpanded ? 'rotate-45' : ''}`}
                          aria-label={`Toggle ${item.label} sub-items`}
                        >
                          +
                        </button>
                      )}
                    </div>

                    {/* Submenu Expansion List */}
                    {item.hasSubmenu && isExpanded && (
                      <div className="pb-3 pl-3 space-y-1.5 animate-in fade-in slide-in-from-top-1 duration-200">
                        {item.subLinks?.map((sub) => {
                          const subHash = sub.path.split('#')[1];
                          const isSubActive =
                            isActive &&
                            ((subHash && subHash === activeSectionId) ||
                              (!subHash && activeSectionId === 'hero'));
                          return (
                            <a
                              key={sub.path}
                              href={sub.path}
                              onClick={(e) => scrollToTarget(sub.path, e)}
                              className={`flex items-center gap-2 text-xs py-1 transition-colors cursor-pointer ${
                                isSubActive
                                  ? 'font-bold text-[#20B5D6]'
                                  : 'font-semibold text-slate-500 hover:text-[#FE721D]'
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                  isSubActive ? 'bg-[#20B5D6]' : 'bg-slate-300'
                                }`}
                              />
                              <span>{sub.label}</span>
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom Action Block (CTA Button + CV Resume Link) */}
            <div className="shrink-0 pt-4 border-t border-slate-100 flex flex-col gap-2.5">
              {/* Primary Call to Action Button */}
              {user ? (
                <button
                  onClick={() => {
                    setDrawerOpen(false);
                    navigate('/app/dashboard');
                  }}
                  className="w-full py-3.5 px-4 bg-[#FE721D] hover:bg-[#e56315] text-white font-extrabold text-xs sm:text-sm tracking-widest uppercase rounded-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/25 scroll-surface-transition hover:scale-102 active:scale-98 cursor-pointer"
                >
                  <span>DASHBOARD</span>
                  <span className="text-base font-bold leading-none">↗</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    setDrawerOpen(false);
                    navigate('/login');
                  }}
                  className="w-full py-3.5 px-4 bg-[#FE721D] hover:bg-[#e56315] text-white font-extrabold text-xs sm:text-sm tracking-widest uppercase rounded-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/25 scroll-surface-transition hover:scale-102 active:scale-98 cursor-pointer"
                >
                  <span>SIGN IN</span>
                  <span className="text-base font-bold leading-none">↗</span>
                </button>
              )}

              {/* CV Resume Download Link */}
              <button
                onClick={() => {
                  setDrawerOpen(false);
                  setCvModalOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 py-2 text-xs font-bold text-slate-700 hover:text-slate-950 tracking-widest uppercase transition-colors cursor-pointer"
              >
                <span className="text-base font-medium leading-none">↓</span>
                <span>CV RESUME</span>
              </button>
            </div>
          </aside>
        </>
      )}

      {/* ══════════════════════════════════════════════════════════════════════
           DESKTOP FLOATING SECTION RAIL: Live scroll-spy indicator + 1-click smooth jump
      ══════════════════════════════════════════════════════════════════════ */}
      {routeSections.length > 1 && (
        <nav
          aria-label="Section Quick Jump"
          className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2 opacity-0 translate-x-3 pointer-events-none group-data-[scrolled=true]/scroll:opacity-100 group-data-[scrolled=true]/scroll:translate-x-0 group-data-[scrolled=true]/scroll:pointer-events-auto scroll-surface-transition"
        >
          {routeSections.map((sec) => {
            const isSectionActive = sec.id === activeSectionId;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => smoothScrollToId(sec.id)}
                aria-label={`Jump to ${sec.label}`}
                aria-current={isSectionActive ? 'true' : undefined}
                className="group/rail flex items-center gap-2 py-1 px-1 cursor-pointer focus:outline-none"
              >
                <span
                  className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border shadow-xs transition-[opacity,transform] duration-200 ${
                    isSectionActive
                      ? 'opacity-100 translate-x-0 bg-white text-[#20B5D6] border-cyan-200'
                      : 'opacity-0 translate-x-1 group-hover/rail:opacity-100 group-hover/rail:translate-x-0 bg-white/95 text-slate-600 border-slate-200'
                  }`}
                >
                  {sec.label}
                </span>
                <span
                  className={`h-2 rounded-full scroll-rail-dot ${
                    isSectionActive
                      ? 'w-6 bg-gradient-to-r from-[#20B5D6] to-[#FE721D] shadow-sm shadow-cyan-500/30'
                      : 'w-2 bg-slate-300 group-hover/rail:w-3.5 group-hover/rail:bg-[#20B5D6]'
                  }`}
                />
              </button>
            );
          })}
        </nav>
      )}

      {/* ══════════════════════════════════════════════════════════════════════
           FLOATING ACTION BUTTON (FAB): Appears smoothly on scroll with progress ring
      ══════════════════════════════════════════════════════════════════════ */}
      <button
        ref={fabButtonRef}
        onClick={() => smoothScrollToTop()}
        className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-5 sm:bottom-6 sm:right-6 z-40 w-12 h-12 rounded-full bg-[#FE721D] hover:bg-[#e56315] text-white shadow-2xl flex items-center justify-center scroll-surface-transition transform-gpu hover:scale-110 active:scale-95 cursor-pointer group opacity-0 pointer-events-none translate-y-4 scale-75 group-data-[scrolled=true]/scroll:opacity-100 group-data-[scrolled=true]/scroll:pointer-events-auto group-data-[scrolled=true]/scroll:translate-y-0 group-data-[scrolled=true]/scroll:scale-100"
        title="Back to top"
        aria-label="Scroll to Top"
      >
        {/* Circular SVG Scroll Progress Ring */}
        <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 48 48">
          <circle
            cx="24"
            cy="24"
            r="22"
            fill="none"
            stroke="rgba(255, 255, 255, 0.2)"
            strokeWidth="2.5"
          />
          <circle
            ref={circleProgressRef}
            cx="24"
            cy="24"
            r="22"
            fill="none"
            stroke="#20B5D6"
            strokeWidth="2.5"
            strokeDasharray={138.23}
            strokeDashoffset={138.23}
            strokeLinecap="round"
          />
        </svg>

        <span className="text-lg font-bold group-hover:-translate-y-0.5 transition-transform relative z-10">↑</span>
      </button>

      {/* ══════════════════════════════════════════════════════════════════════
           MAIN PUBLIC PAGE CONTENT
      ══════════════════════════════════════════════════════════════════════ */}
      <main className="flex-1 w-full pt-16 sm:pt-20 pb-0 overflow-x-clip">
        {children || <Outlet />}
      </main>

      {/* ══════════════════════════════════════════════════════════════════════
           PUBLIC FOOTER
      ══════════════════════════════════════════════════════════════════════ */}
      <footer className="relative bg-slate-50/90 border-slate-200/80 border-t py-14 px-6 sm:px-12 lg:px-16 mt-auto overflow-x-clip">
        <div className="max-w-[1720px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-10 relative z-10">
          <div className="space-y-3 max-w-lg">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 shrink-0 rounded-full overflow-hidden shadow-sm">
                <img
                  src="/kenenisa-avatar.jpg"
                  alt="Kenenisa OS"
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover aspect-square rounded-full"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/logo-icon.jpg';
                  }}
                />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-slate-900 leading-none">
                KENENISA <span className="text-[#20B5D6]">OS</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              Personal Engineering &amp; Career Operating System designed to turn goals, software architecture, academic milestones, and verifiable proof into a unified discipline.
            </p>
          </div>

          <div className="flex flex-wrap gap-10 text-xs font-bold text-slate-700">
            <div className="space-y-3">
              <span className="text-[10px] font-black uppercase text-[#20B5D6] tracking-widest">Navigation</span>
              <ul className="space-y-2">
                <li><a href="/" onClick={(e) => scrollToTarget('/', e)} className="inline-block link-underline-sweep hover:text-[#FE721D] transition-gpu-text cursor-pointer">Home</a></li>
                <li><a href="/about" onClick={(e) => scrollToTarget('/about', e)} className="inline-block link-underline-sweep hover:text-[#FE721D] transition-gpu-text cursor-pointer">About</a></li>
                <li><a href="/capabilities" onClick={(e) => scrollToTarget('/capabilities', e)} className="inline-block link-underline-sweep hover:text-[#FE721D] transition-gpu-text cursor-pointer">Capabilities</a></li>
                <li><a href="/how-it-works" onClick={(e) => scrollToTarget('/how-it-works', e)} className="inline-block link-underline-sweep hover:text-[#FE721D] transition-gpu-text cursor-pointer">How It Works</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] font-black uppercase text-[#20B5D6] tracking-widest">Connect</span>
              <ul className="space-y-2">
                <li><a href="mailto:beyankenenisa@gmail.com" className="inline-block link-underline-sweep hover:text-[#FE721D] transition-gpu-text">beyankenenisa@gmail.com</a></li>
                <li><button onClick={() => setCvModalOpen(true)} className="inline-block link-underline-sweep hover:text-[#FE721D] transition-gpu-text text-left">View CV Resume</button></li>
                <li><Link to="/login" className="inline-block link-underline-sweep hover:text-[#FE721D] transition-gpu-text">Sign In</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="max-w-[1720px] mx-auto mt-10 pt-6 border-t border-slate-200/60 flex flex-col sm:flex-row justify-between items-center text-[11px] font-medium text-slate-500 gap-3">
          <span>&copy; {new Date().getFullYear()} KENENISA OS</span>
          <span className="inline-flex items-center gap-1.5 text-[#20B5D6] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#20B5D6]" />
            Evidence-Backed &bull; Factual &bull; Deterministic
          </span>
        </div>
      </footer>

      {/* ══════════════════════════════════════════════════════════════════════
           HIRE ME / CONTACT MODAL
      ══════════════════════════════════════════════════════════════════════ */}
      {contactModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity"
            onClick={() => setContactModalOpen(false)}
          />
          <div className="relative bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-200 z-10 animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 shrink-0 rounded-full overflow-hidden shadow-sm">
                  <img
                    src="/kenenisa-avatar.jpg"
                    alt="Kenenisa Beyan"
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover aspect-square rounded-full"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/logo-icon.jpg';
                    }}
                  />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900">Kenenisa Beyan</h3>
                  <p className="text-[10px] font-bold text-[#20B5D6] uppercase tracking-wider">
                    Full-Stack Lead &bull; Software Architect
                  </p>
                </div>
              </div>
              <button
                onClick={() => setContactModalOpen(false)}
                className="w-8 h-8 rounded-sm flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors text-lg"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-600 mb-6">
              <p className="leading-relaxed">
                Available for engineering leadership, full-stack systems development, autonomous AI advisory architectures, and high-impact software design.
              </p>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
                  <span className="font-semibold text-slate-500">Email:</span>
                  <a href="mailto:beyankenenisa@gmail.com" className="font-bold text-[#20B5D6] hover:underline break-all">
                    beyankenenisa@gmail.com
                  </a>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
                  <span className="font-semibold text-slate-500">Education:</span>
                  <span className="font-bold text-slate-800">ASTU &bull; Computer Science and Engineering</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2">
                  <span className="font-semibold text-slate-500">Status:</span>
                  <span className="font-bold text-emerald-600 inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Available for Contracts &amp; Roles
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="mailto:beyankenenisa@gmail.com"
                className="flex-1 py-3 px-4 bg-[#FE721D] hover:bg-[#e56315] text-white font-extrabold text-xs tracking-wider uppercase rounded-sm text-center shadow-md shadow-orange-500/20 scroll-box-lift hover:-translate-y-0.5"
              >
                Send Direct Email ↗
              </a>
              <button
                onClick={() => {
                  setContactModalOpen(false);
                  setCvModalOpen(true);
                }}
                className="py-3 px-4 border border-slate-200 hover:bg-slate-50 text-slate-800 font-bold text-xs tracking-wider uppercase rounded-sm text-center scroll-box-lift"
              >
                View CV Resume
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════
           CV RESUME MODAL
      ══════════════════════════════════════════════════════════════════════ */}
      {cvModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity"
            onClick={() => setCvModalOpen(false)}
          />
          <div className="relative bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90dvh] overscroll-contain overflow-y-auto shadow-2xl border border-slate-200 z-10 animate-in zoom-in-95 duration-200 font-sans">
            <div className="flex justify-between items-start pb-4 border-b border-slate-100 mb-6">
              <div>
                <span className="text-[10px] font-black uppercase text-[#20B5D6] tracking-widest">
                  Executive Briefing
                </span>
                <h3 className="text-2xl font-black text-slate-900">Kenenisa Beyan: CV &amp; Profile</h3>
                <p className="text-xs text-slate-500 mt-0.5">Software Engineering Architect &bull; Full-Stack Specialist</p>
              </div>
              <button
                onClick={() => setCvModalOpen(false)}
                className="w-8 h-8 rounded-sm flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors text-lg"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6 text-xs sm:text-sm text-slate-700">
              <div>
                <h4 className="font-black text-slate-900 uppercase text-xs tracking-wider mb-2">
                  Summary
                </h4>
                <p className="leading-relaxed text-slate-600">
                  Disciplined Software Systems Engineer with deep expertise in TypeScript, Node.js, Express, React, PostgreSQL, microsecond-resolution telemetry, deterministic state execution, and grounded AI reasoning architectures.
                </p>
              </div>

              <div>
                <h4 className="font-black text-slate-900 uppercase text-xs tracking-wider mb-2">
                  Academic Background
                </h4>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex justify-between items-center">
                  <div>
                    <div className="font-bold text-slate-900">Adama Science and Technology University (ASTU)</div>
                    <div className="text-xs text-slate-500">B.Sc. in Computer Science and Engineering (CSE)</div>
                  </div>
                  <span className="text-xs font-bold text-[#20B5D6] bg-cyan-50 px-2.5 py-1 rounded-lg border border-cyan-200">
                    Graduation Command P0
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-black text-slate-900 uppercase text-xs tracking-wider mb-2">
                  Core Technical Capabilities
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'TypeScript / JavaScript',
                    'React 19 & Vite',
                    'Node.js & Express.js',
                    'PostgreSQL & Prisma ORM',
                    'Ground-Truth AI Synthesis',
                    'OpenAI & Gemini API',
                    'Microsecond Performance Telemetry',
                    'Vitest & Unit Testing',
                    'System Architecture',
                    'RESTful API Design',
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-800 font-semibold text-[11px]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-black text-slate-900 uppercase text-xs tracking-wider mb-2">
                  Key Production Accomplishment
                </h4>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="font-bold text-slate-900">KENENISA OS: Personal Engineering Operating System</div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Designed and built an end-to-end multi-tier platform with 22+ integrated modules, sub-10ms response times, microsecond performance monitoring, live database grounding, and an Evidence Vault.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 flex justify-between items-center">
              <span className="text-[11px] text-slate-500 font-medium">
                Email: beyankenenisa@gmail.com
              </span>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-[#20B5D6] hover:bg-[#1aa3c2] text-white font-bold text-xs rounded-sm shadow-md shadow-cyan-500/20 scroll-box-lift hover:scale-105 active:scale-95"
              >
                Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
