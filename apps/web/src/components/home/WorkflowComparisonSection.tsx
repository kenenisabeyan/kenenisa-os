import React, { useState } from 'react';

export interface WorkflowShiftItem {
  code: string;
  domain: string;
  disconnected: string;
  unified: string;
}

export const WORKFLOW_SHIFTS: readonly WorkflowShiftItem[] = [
  {
    code: '01',
    domain: 'Code & Tasks',
    disconnected: 'Tasks sit in one app while code pull requests sit in GitHub.',
    unified: 'Goals directly break down into projects, milestones, and executable tasks.',
  },
  {
    code: '02',
    domain: 'Study & Shipping',
    disconnected: 'Courses and certifications are logged separately from active engineering projects.',
    unified: 'Task completions automatically produce observable evidence items.',
  },
  {
    code: '03',
    domain: 'Proof & Hiring',
    disconnected: 'Career opportunities lack observable evidence connecting them to completed work.',
    unified: 'Verified skills link directly to completed project artifacts and target opportunities.',
  },
  {
    code: '04',
    domain: 'Daily Planning',
    disconnected: 'Daily planning is disconnected from long-term strategic direction.',
    unified: 'Deterministic Next Best Action guides daily capacity execution.',
  },
] as const;

interface ComparisonColumnConfig {
  variant: 'disconnected' | 'unified';
  title: string;
  tag: string;
  caption: string;
}

const COLUMN_CONFIGS: readonly ComparisonColumnConfig[] = [
  {
    variant: 'disconnected',
    title: 'Traditional Disconnected Workflow',
    tag: 'Fragmented',
    caption: 'Context scattered across separate tools',
  },
  {
    variant: 'unified',
    title: 'The KENENISA OS Operating System',
    tag: 'Unified Loop',
    caption: 'Connected execution from goal to proof',
  },
] as const;

const SplitLinkIcon: React.FC = () => (
  <svg className="w-4 h-4 text-[#FE721D]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.85}
      d="M8.5 15.5l-1.8 1.8a3.2 3.2 0 01-4.5-4.5l3.2-3.2a3.2 3.2 0 014.5 0M15.5 8.5l1.8-1.8a3.2 3.2 0 014.5 4.5l-3.2 3.2a3.2 3.2 0 01-4.5 0M9 5v2m6 10v2M5 9H3m18 6h-2"
    />
  </svg>
);

const ConnectedLoopIcon: React.FC = () => (
  <svg className="w-4 h-4 text-[#0284C7]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.85}
      d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
    />
  </svg>
);

const RowStatusGlyph: React.FC<{ variant: 'disconnected' | 'unified'; active: boolean }> = ({ variant, active }) => {
  if (variant === 'disconnected') {
    return (
      <span
        className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-150 ${
          active
            ? 'bg-orange-50 border-orange-300 text-[#FE721D]'
            : 'bg-white border-slate-300 text-slate-500'
        }`}
        aria-hidden="true"
      >
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 12h12" />
        </svg>
      </span>
    );
  }

  return (
    <span
      className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-150 ${
        active
          ? 'bg-[#20B5D6] border-[#20B5D6] text-white shadow-xs shadow-cyan-500/25'
          : 'bg-cyan-50 border-cyan-200 text-[#0284C7]'
      }`}
      aria-hidden="true"
    >
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.25} d="M5 13l4 4L19 7" />
      </svg>
    </span>
  );
};

/**
 * Editorial side-by-side comparison contrasting fragmented standalone tools
 * against the unified KENENISA OS execution loop with synchronized row focus.
 */
export const WorkflowComparisonSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="w-full py-16 sm:py-24 bg-gradient-to-b from-slate-50/70 via-white to-slate-50/40">
      <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 space-y-10">
        <div className="text-center space-y-3 max-w-3xl mx-auto scroll-reveal-blur scroll-view-depth">
          <span className="inline-block text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-slate-500">
            Before &amp; After · Workflow Structure
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-indigo-950 tracking-tight transition-gpu-text">
            The Problem: Fragmented Execution
          </h2>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-semibold">
            Academic courses, software projects, skill learning, job applications, and personal goals often exist as disconnected silos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {COLUMN_CONFIGS.map((col) => {
            const isUnified = col.variant === 'unified';

            return (
              <div
                key={col.variant}
                className={`relative rounded-2xl overflow-clip flex flex-col scroll-box-lift ${
                  isUnified
                    ? 'bg-white border border-slate-200/90 shadow-xl shadow-slate-900/5 scroll-reveal-right delay-200'
                    : 'bg-slate-50/90 border border-slate-200/90 shadow-xs scroll-reveal-left delay-100'
                }`}
              >
                {/* Crisp 3px accent hairline only on the KENENISA OS panel */}
                {isUnified ? (
                  <div className="h-[3px] w-full bg-gradient-to-r from-[#20B5D6] via-sky-500 to-[#FE721D]" />
                ) : (
                  <div className="h-[3px] w-full bg-slate-200/90" />
                )}

                {/* Panel Header */}
                <div
                  className={`px-5 py-4 sm:px-7 sm:py-5 border-b flex flex-wrap items-center justify-between gap-3 ${
                    isUnified ? 'border-slate-100 bg-white' : 'border-slate-200/80 bg-slate-100/55'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${
                        isUnified
                          ? 'bg-cyan-50/90 border-cyan-200/80'
                          : 'bg-white border-slate-200 shadow-2xs'
                      }`}
                    >
                      {isUnified ? <ConnectedLoopIcon /> : <SplitLinkIcon />}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-xl font-black text-slate-900 tracking-tight break-words">
                        {col.title}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium">{col.caption}</p>
                    </div>
                  </div>

                  <span
                    className={`text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md border shrink-0 ${
                      isUnified
                        ? 'bg-cyan-50 text-cyan-800 border-cyan-200/90'
                        : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    {col.tag}
                  </span>
                </div>

                {/* Aligned Domain Rows */}
                <ul
                  className={`flex-1 divide-y ${
                    isUnified ? 'divide-slate-100' : 'divide-slate-200/80'
                  }`}
                >
                  {WORKFLOW_SHIFTS.map((item, idx) => {
                    const isRowActive = activeIndex === idx;
                    const rowCopy = isUnified ? item.unified : item.disconnected;

                    return (
                      <li
                        key={item.code}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onMouseLeave={() => setActiveIndex(null)}
                        onFocus={() => setActiveIndex(idx)}
                        onBlur={() => setActiveIndex(null)}
                        onClick={() => setActiveIndex((prev) => (prev === idx ? null : idx))}
                        tabIndex={0}
                        className={`relative px-5 py-4 sm:px-7 sm:py-5 transition-colors duration-150 outline-none cursor-default flex items-start gap-3.5 ${
                          isRowActive
                            ? isUnified
                              ? 'bg-cyan-50/45'
                              : 'bg-orange-50/45'
                            : 'hover:bg-slate-100/50'
                        }`}
                      >
                        {/* Synchronized left highlight edge */}
                        <span
                          className={`absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full transition-opacity duration-150 ${
                            isUnified ? 'bg-[#20B5D6]' : 'bg-[#FE721D]'
                          } ${isRowActive ? 'opacity-100' : 'opacity-0'}`}
                          aria-hidden="true"
                        />

                        <RowStatusGlyph variant={col.variant} active={isRowActive} />

                        <div className="min-w-0 space-y-1 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
                                isUnified
                                  ? 'text-[#0284C7]'
                                  : isRowActive
                                    ? 'text-[#EA580C]'
                                    : 'text-slate-400'
                              }`}
                            >
                              {item.code} · {item.domain}
                            </span>
                            {isUnified && isRowActive && (
                              <span className="text-[10px] font-mono font-semibold text-[#0284C7] hidden sm:inline">
                                Connected &rarr;
                              </span>
                            )}
                          </div>
                          <p
                            className={`text-sm sm:text-[15px] leading-relaxed break-words ${
                              isUnified
                                ? 'text-slate-900 font-semibold'
                                : 'text-slate-600 font-medium'
                            }`}
                          >
                            {rowCopy}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
