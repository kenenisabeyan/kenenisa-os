import React from 'react';
import { Link } from 'react-router-dom';
import { SerpentineRoadmap, RoadmapStep } from '../components/common/SerpentineRoadmap.js';

export const HowItWorksPage: React.FC = () => {
  const methodologySteps: RoadmapStep[] = [
    {
      number: '01',
      badgeTitle: 'STRATEGIC TRAJECTORY',
      title: 'Definition of Intention & Workstreams',
      subtitle: 'From Abstract Career Ambition to Quantified Objectives.',
      description:
        'Map your long-term direction into structured Workstreams (Engineering OS, Academic Research, Career Acceleration). Define measurable Goals with firm target dates.',
      focusAreas: [
        'Strategic Workstream taxonomy',
        'Quantitative milestone targets',
        'Trajectory vector alignment',
        'Priority matrix initialization',
      ],
      themeColor: '#0D9488',
      bgBadgeColor: 'bg-teal-100 border-teal-200 text-[#0D9488]',
      badgeTextColor: 'text-[#0D9488]',
      icon: (
        <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      ),
    },
    {
      number: '02',
      badgeTitle: 'GRAPH DECOMPOSITION',
      title: 'Hierarchical Task Decomposition',
      subtitle: 'Transforming Objectives into Executable Graph Nodes.',
      description:
        'Deconstruct high-level goals into multi-phase Projects, Milestone gates, and individual Actionable Tasks linked by strict dependency graphs and priority tags (P0/P1).',
      focusAreas: [
        'Multi-tiered deliverable breakdown',
        'P0 Critical / P1 High priority tags',
        'Dependency graph & blocker linking',
        'Verifiable output definitions',
      ],
      themeColor: '#0284C7',
      bgBadgeColor: 'bg-cyan-100 border-cyan-200 text-[#0284C7]',
      badgeTextColor: 'text-[#0284C7]',
      icon: (
        <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
    {
      number: '03',
      badgeTitle: 'CAPACITY MATCHING',
      title: 'Time-Blocked Daily Budgeting',
      subtitle: 'Deterministic Effort Matching to Available Hours.',
      description:
        'Eliminate overcommitment by calculating real daily focus budgets. Tasks are dynamically scheduled into dedicated focus blocks matching your exact capacity.',
      focusAreas: [
        'Daily focus hour budgeting',
        'Time-blocked schedule allocation',
        'Collision & overload prevention',
        'Realistic effort estimation models',
      ],
      themeColor: '#2563EB',
      bgBadgeColor: 'bg-blue-100 border-blue-200 text-[#2563EB]',
      badgeTextColor: 'text-[#2563EB]',
      icon: (
        <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      number: '04',
      badgeTitle: 'DETERMINISTIC ENGINE',
      title: 'Next Best Action Algorithm',
      subtitle: 'Zero Cognitive Friction in Task Selection.',
      description:
        'Execute deep work with absolute focus. The Deterministic Engine evaluates task priorities, unblocked dependencies, and capacity to recommend your exact next action.',
      focusAreas: [
        'System-derived Next Best Action algorithm',
        'Focus-mode deep work execution',
        'Unblocked dependency resolution',
        'Real-time output tracking',
      ],
      themeColor: '#EA580C',
      bgBadgeColor: 'bg-orange-100 border-orange-200 text-[#EA580C]',
      badgeTextColor: 'text-[#EA580C]',
      icon: (
        <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      number: '05',
      badgeTitle: 'VERIFIED EVIDENCE VAULT',
      title: 'Observable Proof & Career Growth',
      subtitle: 'Converting Daily Output into Verifiable Portfolio Assets.',
      description:
        'Task completions automatically output verifiable proof items (Git commits, PRs, docs, test passes) into the Evidence Vault to match target career opportunities.',
      focusAreas: [
        'Observable proof artifact repository',
        'Repository commit & PR verification',
        'Skill-to-opportunity mapping pipeline',
        'Continuous career trajectory evolution',
      ],
      themeColor: '#16A34A',
      bgBadgeColor: 'bg-emerald-100 border-emerald-200 text-[#16A34A]',
      badgeTextColor: 'text-[#16A34A]',
      icon: (
        <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="w-full flex flex-col space-y-0" id="how-it-works-page">
      {/* ── HERO SECTION ────────────────────────────────────────────────────────── */}
      <section id="hero" className="w-full pt-2 sm:pt-4 pb-10 sm:pb-14 bg-white relative overflow-x-clip">
        {/* Ambient Lighting & Micro-texture */}
        <div className="scroll-orb-parallax absolute -top-24 left-1/4 w-96 h-96 bg-[#20B5D6]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="scroll-orb-parallax absolute top-12 right-1/4 w-96 h-96 bg-[#FE721D]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#20B5D612_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 text-center space-y-3 sm:space-y-4 relative z-10 scroll-reveal">
          {/* Headline */}
          <h1 className="font-black tracking-tight flex flex-col items-center justify-center max-w-5xl mx-auto">
            <span className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl text-slate-900 tracking-tight leading-[1.05] text-enter-fade">
              From Intention to
            </span>
            <span className="text-xl xs:text-2xl sm:text-4xl lg:text-5xl bg-gradient-to-r from-[#20B5D6] via-[#1aa3c2] to-[#FE721D] bg-clip-text text-transparent tracking-tight leading-[1.1] mt-1 sm:mt-1.5 text-enter-fade">
              Verifiable Engineering Proof.
            </span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-xs xs:text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium pt-1 text-enter-fade">
            KENENISA OS transforms strategic ambition into structured execution, capacity-matched daily planning, observable evidence, and continuous career growth.
          </p>
        </div>
      </section>

      {/* ── THE SERPENTINE ENGINEERING ROADMAP (HIGH-IMPACT VISUAL) ──────────────── */}
      <section className="w-full">
        <SerpentineRoadmap
          title="Engineering R&D Pipeline Architecture"
          subtitle="From abstract career objectives to observable digital proof and verified career growth."
          badgeText="SYSTEM METHODOLOGY"
          summaryBadgeText="PIPELINE FLOW"
          summaryTitle="SCIENTIFIC RIGOR & SYSTEMATIC EXECUTION"
          summaryDescription="KENENISA OS replaces fragmented task lists with a continuous engineering loop connecting goals, daily focus capacity, deterministic action, and verifiable output artifacts."
          summaryMetaText="KENENISA OS • METHODOLOGY PIPELINE"
          steps={methodologySteps}
        />
      </section>

      {/* ── 3 CORE METHODOLOGICAL PILLARS ────────────────────────────────────────── */}
      <section className="w-full py-16 sm:py-24 bg-white">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 space-y-10">
          <div className="text-center space-y-3 max-w-3xl mx-auto scroll-reveal-blur scroll-view-depth">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-indigo-950 tracking-tight transition-gpu-text">
              Built on 3 Engineering Principles
            </h2>
            <p className="text-base sm:text-lg text-slate-700 font-semibold">
              Eliminate wasted focus, manual tracking, and disjointed tool stacks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                id: 'deterministic',
                index: 'PILLAR 01',
                title: 'Deterministic Execution',
                description:
                  'No guessing what to work on next. The Next Best Action engine evaluates open task dependencies, deadlines, and scheduled focus blocks.',
                accent: 'cyan',
                delay: 'scroll-reveal-left delay-100',
                iconPath: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
              },
              {
                id: 'proof',
                index: 'PILLAR 02',
                title: 'Observable Proof Vault',
                description:
                  'Task completions generate verifiable evidence items (PRs, commits, test runs, architecture docs) stored directly in your Evidence Vault.',
                accent: 'orange',
                delay: 'scroll-reveal delay-200',
                iconPath: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
              },
              {
                id: 'growth',
                index: 'PILLAR 03',
                title: 'Multi-Outcome Sync',
                description:
                  'Completing one task simultaneously advances coursework, software projects, skill capabilities, and target career opportunities.',
                accent: 'cyan',
                delay: 'scroll-reveal-right delay-300',
                iconPath: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15',
              },
            ].map((pillar) => {
              const isOrange = pillar.accent === 'orange';
              return (
                <div
                  key={pillar.id}
                  id={pillar.id}
                  data-spotlight="true"
                  className={`group rounded-2xl bg-white border border-slate-200/90 ${
                    isOrange ? 'hover:border-[#FE721D]/55' : 'hover:border-[#20B5D6]/55'
                  } p-5 sm:p-6 md:p-8 space-y-3 sm:space-y-4 flex flex-col items-center text-center shadow-[0_12px_32px_-12px_rgba(15,23,42,0.08)] hover:-translate-y-1 scroll-surface-transition transition-[border-color,box-shadow,transform] duration-200 ${pillar.delay}`}
                >
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
                      isOrange
                        ? 'bg-orange-50/85 border-orange-200 text-[#FE721D]'
                        : 'bg-cyan-50/85 border-cyan-200 text-[#0284C7]'
                    }`}
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d={pillar.iconPath} />
                    </svg>
                  </div>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-md border text-[9px] xs:text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest ${
                      isOrange
                        ? 'bg-orange-50 border-orange-200 text-orange-800'
                        : 'bg-cyan-50 border-cyan-200 text-cyan-800'
                    }`}
                  >
                    {pillar.index}
                  </span>
                  <div className="space-y-1.5 sm:space-y-2 w-full min-w-0">
                    <h3
                      className={`text-lg xs:text-xl sm:text-2xl font-black text-slate-900 transition-colors break-words ${
                        isOrange ? 'group-hover:text-[#FE721D]' : 'group-hover:text-[#0284C7]'
                      }`}
                    >
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed font-medium break-words">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── ENGINEERING R&D PHILOSOPHY ─────────────────────────────────────────── */}
      <section data-offscreen-section="true" className="w-full relative bg-gradient-to-br from-cyan-50/70 via-emerald-50/50 to-slate-50/70 py-16 sm:py-24 overflow-x-clip">
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 space-y-10 text-center relative z-10">
          <div className="space-y-3 max-w-3xl mx-auto scroll-reveal-blur scroll-view-depth">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-indigo-950 tracking-tight transition-gpu-text">
              Think Like an Engineer
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-semibold">
              KENENISA OS applies scientific rigor and software engineering principles to personal skill building and career progression.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 xs:gap-3 sm:gap-4 text-center text-xs">
            {[
              { code: '01 · Problem', title: 'Identify Gap', color: 'text-slate-600', hoverBorder: 'hover:border-slate-400', hoverText: 'group-hover/step:text-slate-800', delay: 'delay-75', span: '' },
              { code: '02 · Question', title: 'Hypothesize', color: 'text-[#0284C7]', hoverBorder: 'hover:border-[#20B5D6]/55', hoverText: 'group-hover/step:text-[#0284C7]', delay: 'delay-150', span: '' },
              { code: '03 · Design', title: 'Architecture', color: 'text-teal-700', hoverBorder: 'hover:border-teal-400', hoverText: 'group-hover/step:text-teal-700', delay: 'delay-225', span: '' },
              { code: '04 · Build', title: 'Implementation', color: 'text-[#FE721D]', hoverBorder: 'hover:border-[#FE721D]/55', hoverText: 'group-hover/step:text-[#FE721D]', delay: 'delay-300', span: '' },
              { code: '05 · Verification', title: 'Evidence', color: 'text-emerald-700', hoverBorder: 'hover:border-emerald-400', hoverText: 'group-hover/step:text-emerald-700', delay: 'delay-375', span: 'col-span-2 sm:col-span-1' },
            ].map((step) => (
              <div
                key={step.code}
                data-spotlight="true"
                className={`group/step rounded-2xl bg-white border border-slate-200/90 ${step.hoverBorder} p-3 xs:p-4 sm:p-5 space-y-1.5 sm:space-y-2 text-center shadow-[0_8px_22px_-12px_rgba(15,23,42,0.07)] hover:-translate-y-1 scroll-surface-transition transition-[border-color,box-shadow,transform] duration-200 min-w-0 ${step.span} scroll-reveal ${step.delay}`}
              >
                <span className={`text-[9px] xs:text-[10px] font-mono font-bold uppercase tracking-widest block truncate ${step.color}`}>
                  {step.code}
                </span>
                <p className={`font-black text-xs xs:text-sm sm:text-base text-slate-900 ${step.hoverText} transition-colors tracking-tight break-words`}>
                  {step.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CALL TO ACTION ────────────────────────────────────────────────────── */}
      <section data-offscreen-section="true" className="w-full relative bg-gradient-to-br from-cyan-50/60 via-white to-orange-50/60 py-16 sm:py-24 text-center overflow-x-clip">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 text-center space-y-6 relative z-10 scroll-reveal-scale">
          <h3 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Ready to examine the full system capabilities?
          </h3>

          <div className="flex flex-nowrap items-center justify-center gap-1 xs:gap-2 sm:gap-5 pt-2 max-w-[calc(100%-0.75rem)] sm:max-w-full w-fit mx-auto">
            <Link
              to="/capabilities"
              className="relative group/btn inline-flex items-center justify-center p-0.5 rounded-sm bg-gradient-to-r from-[#20B5D6] via-[#1aa3c2] to-[#FE721D] shadow-lg sm:shadow-2xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105 active:scale-95 scroll-box-lift shrink-0"
            >
              <span className="relative px-2 xs:px-3 sm:px-9 py-1.5 xs:py-2 sm:py-4 rounded-sm bg-gradient-to-r from-[#20B5D6] via-[#1aa3c2] to-[#FE721D] text-white font-black text-[8.5px] xs:text-[10px] sm:text-base tracking-wide flex items-center justify-center gap-1 xs:gap-1.5 sm:gap-3 overflow-hidden whitespace-nowrap">
                <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none" />
                <span>Explore Capabilities</span>
                <span className="w-4 h-4 xs:w-4.5 xs:h-4.5 sm:w-7 sm:h-7 rounded-sm bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover/btn:bg-white group-hover/btn:text-[#FE721D] group-hover/btn:translate-x-1 scroll-box-lift shadow-sm shrink-0 font-bold text-[9px] xs:text-xs sm:text-sm">
                  →
                </span>
              </span>
            </Link>

            <Link
              to="/login"
              className="relative group/btn inline-flex items-center justify-center p-0.5 rounded-sm bg-gradient-to-r from-[#20B5D6] to-[#FE721D] shadow-md sm:shadow-lg shadow-cyan-500/10 hover:shadow-xl hover:shadow-cyan-500/25 hover:scale-105 active:scale-95 scroll-box-lift shrink-0"
            >
              <span className="relative px-2 xs:px-3 sm:px-9 py-1.5 xs:py-2 sm:py-4 rounded-sm bg-white text-slate-900 group-hover/btn:text-[#20B5D6] font-black text-[8.5px] xs:text-[10px] sm:text-base tracking-wide flex items-center justify-center gap-1 xs:gap-1.5 sm:gap-3 transition-colors duration-200 overflow-clip whitespace-nowrap border border-slate-200">
                <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-[#20B5D6]/20 to-transparent pointer-events-none" />
                <span>Sign In</span>
                <span className="w-4 h-4 xs:w-4.5 xs:h-4.5 sm:w-7 sm:h-7 rounded-sm bg-cyan-50 text-[#20B5D6] flex items-center justify-center group-hover/btn:bg-[#FE721D] group-hover/btn:text-white scroll-box-lift shadow-sm shrink-0">
                  <svg className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};


