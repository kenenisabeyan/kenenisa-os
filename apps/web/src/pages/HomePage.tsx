import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SerpentineRoadmap, RoadmapStep } from '../components/common/SerpentineRoadmap.js';
import { WorkflowComparisonSection } from '../components/home/WorkflowComparisonSection.js';
import { ZapIcon } from '../components/common/ZapIcon.js';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const homeLoopSteps: RoadmapStep[] = [
    {
      number: '01',
      badgeTitle: 'DIRECTION & TARGETS',
      title: 'Define Strategic Direction',
      subtitle: 'Set Clear Objectives Before Execution.',
      description:
        'Establish high-level Workstreams (Engineering OS, University Coursework, Career Advancement) and quantitative Goals with target completion dates.',
      focusAreas: [
        'Workstream & trajectory definition',
        'Strategic goal & milestone target setting',
        'Academic & technical focus alignment',
        'Core priority matrix setup',
      ],
      themeColor: '#7C3AED',
      bgBadgeColor: 'bg-purple-100 border-purple-200 text-[#7C3AED]',
      badgeTextColor: 'text-[#7C3AED]',
      icon: (
        <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
        </svg>
      ),
    },
    {
      number: '02',
      badgeTitle: 'WORK DECOMPOSITION',
      title: 'Structure Projects & Tasks',
      subtitle: 'Break Ambition into Executable Units.',
      description:
        'Deconstruct goals into executable multi-stage Projects, sequential Milestones, and actionable Tasks with strict P0/P1/P2 priority tags and dependency graphs.',
      focusAreas: [
        'Project & milestone hierarchy breakdown',
        'P0 Critical / P1 High priority tags',
        'Dependency graph & blocker tracking',
        'Deliverable & artifact definitions',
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
      title: 'Plan Capacity & Time Blocks',
      subtitle: 'Match Effort Against Available Focus Hours.',
      description:
        'Calculate real daily hours budget and allocate task effort into dedicated time blocks to eliminate overcommitment and scheduling collisions.',
      focusAreas: [
        'Daily & weekly capacity budgeting',
        'Focus time-blocking schedule grid',
        'Conflict & overload detection',
        'Realistic task effort estimation',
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
      badgeTitle: 'DETERMINISTIC EXECUTION',
      title: 'Execute via Next Best Action',
      subtitle: 'Focus Deep Work on High-Impact Tasks.',
      description:
        'Work through unblocked tasks using system-derived Next Best Action selection based on strategic priority, target deadlines, and available capacity.',
      focusAreas: [
        'System-derived Next Best Action algorithm',
        'Deep work focus session execution',
        'Dependency resolution & unblocking',
        'Real-time task completion tracking',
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
      badgeTitle: 'VERIFIED PROOF & CAREER',
      title: 'Produce Evidence & Advance Career',
      subtitle: 'Turn Completed Work into Real Career Assets.',
      description:
        'Task completions generate observable proof items (PRs, commits, test passes, docs) stored in the Evidence Vault to power job applications and career advancement.',
      focusAreas: [
        'Observable proof artifact repository',
        'Pull request & repository commit proof',
        'Skill-to-opportunity pipeline matching',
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
    <div className="w-full flex flex-col space-y-0" id="public-home-page">
      {/* ── HERO SECTION ────────────────────────────────────────────────────────── */}
      <section id="hero" className="w-full pt-2 sm:pt-4 pb-10 sm:pb-14 bg-white relative overflow-x-clip">
        {/* Ambient Lighting & Micro-texture */}
        <div className="scroll-orb-parallax absolute -top-24 left-1/4 w-96 h-96 bg-[#20B5D6]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="scroll-orb-parallax absolute top-12 right-1/4 w-96 h-96 bg-[#FE721D]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#20B5D612_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 text-center space-y-4 sm:space-y-6 relative z-10">
          {/* Headline with balanced typographic hierarchy & brand gradient shimmer */}
          <div className="space-y-2 sm:space-y-3 max-w-5xl mx-auto scroll-reveal">
            <h1 className="font-black tracking-tight flex flex-col items-center justify-center">
              <span className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl text-slate-900 tracking-tight leading-[1.05] whitespace-nowrap text-enter-fade">
                Kenenisa Beyan.
              </span>
              <span className="text-xl xs:text-2xl sm:text-4xl lg:text-5xl bg-gradient-to-r from-[#20B5D6] via-[#1aa3c2] to-[#FE721D] bg-clip-text text-transparent tracking-tight leading-[1.1] mt-1 sm:mt-1.5 text-enter-fade">
                Engineering OS &amp; Visual Architecture
              </span>
            </h1>

            <p className="text-xs xs:text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed pt-1 text-enter-fade">
              A unified operating platform connecting strategic direction, daily capacity budgeting, verified evidence, and ground-truth AI reasoning into one cohesive discipline.
            </p>
          </div>

          {/* Primary Action Buttons: Kept strictly on the same horizontal row with safe border clearance */}
          <div className="flex flex-nowrap items-center justify-center gap-1 xs:gap-1.5 sm:gap-4 pt-1 scroll-reveal delay-100 max-w-[calc(100%-1.5rem)] sm:max-w-full mx-auto w-fit">
            <a
              href="#workstreams"
              className="btn-sheen shrink-0 px-1.5 xs:px-2 sm:px-8 py-1.5 xs:py-2 sm:py-3.5 bg-[#FE721D] hover:bg-[#e56315] text-white font-extrabold text-[7.5px] xs:text-[9.5px] sm:text-sm tracking-normal sm:tracking-wider uppercase rounded-sm shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:-translate-y-0.5 active:translate-y-0 scroll-box-lift flex items-center gap-0.5 xs:gap-1 sm:gap-2 whitespace-nowrap"
            >
              <span>EXPLORE WORK</span>
              <span>▾</span>
            </a>

            <Link
              to="/how-it-works"
              className="shrink-0 px-1.5 xs:px-2 sm:px-8 py-1.5 xs:py-2 sm:py-3.5 border-2 border-[#20B5D6] hover:bg-[#20B5D6]/10 text-[#20B5D6] bg-white/90 font-extrabold text-[7.5px] xs:text-[9.5px] sm:text-sm tracking-normal sm:tracking-wider uppercase rounded-sm shadow-xs hover:-translate-y-0.5 active:translate-y-0 scroll-box-lift flex items-center gap-0.5 xs:gap-1 sm:gap-2 whitespace-nowrap"
            >
              <span>SYSTEM TOUR</span>
              <span>▸</span>
            </Link>

            <Link
              to="/login"
              className="btn-sheen shrink-0 px-1.5 xs:px-2 sm:px-8 py-1.5 xs:py-2 sm:py-3.5 bg-gradient-to-r from-[#20B5D6] to-[#FE721D] hover:from-[#1aa3c2] hover:to-[#e56315] text-white font-extrabold text-[7.5px] xs:text-[9.5px] sm:text-sm tracking-normal sm:tracking-wider uppercase rounded-sm shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:-translate-y-0.5 active:translate-y-0 scroll-box-lift flex items-center gap-0.5 xs:gap-1 sm:gap-2 whitespace-nowrap"
            >
              <span>LAUNCH OS</span>
              <span>→</span>
            </Link>
          </div>

          {/* 3 Metric Cards */}
          <div id="metrics" className="grid grid-cols-3 gap-2 xs:gap-3.5 sm:gap-6 max-w-4xl mx-auto pt-4">
            {[
              {
                value: '5+',
                valueClass: 'text-slate-900',
                label: 'Years Building Systems',
                sub: 'Architecture & Full-Stack',
                borderHover: 'hover:border-[#20B5D6]/55',
                reveal: 'scroll-reveal-left delay-150',
              },
              {
                value: '140+',
                valueClass: 'text-[#FE721D]',
                label: 'Projects & Milestones',
                sub: 'Academic & Commercial',
                borderHover: 'hover:border-[#FE721D]/55',
                reveal: 'scroll-reveal delay-225',
              },
              {
                value: '99%',
                valueClass: 'text-[#0284C7]',
                label: 'Verified Proof & Reliability',
                sub: 'Deterministic Contracts',
                borderHover: 'hover:border-[#20B5D6]/55',
                reveal: 'scroll-reveal-right delay-300',
              },
            ].map((metric) => (
              <div
                key={metric.label}
                data-spotlight="true"
                className={`relative rounded-xl sm:rounded-2xl bg-white border border-slate-200/90 ${metric.borderHover} p-2.5 xs:p-4 sm:p-7 text-center shadow-[0_10px_28px_-14px_rgba(15,23,42,0.08)] hover:-translate-y-1 scroll-box-lift transition-[border-color,box-shadow,transform] duration-200 ${metric.reveal}`}
              >
                <div className={`text-2xl xs:text-3xl sm:text-5xl font-black tracking-tight ${metric.valueClass}`}>{metric.value}</div>
                <div className="text-[9px] xs:text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-tight xs:tracking-wider sm:tracking-widest mt-1 sm:mt-2 leading-tight">{metric.label}</div>
                <p className="text-[8px] xs:text-[10px] sm:text-xs text-slate-400 mt-0.5 sm:mt-1 font-medium leading-tight">{metric.sub}</p>
              </div>
            ))}
          </div>

          {/* System Architecture Bar */}
          <div className="pt-8 sm:pt-10 max-w-[1720px] mx-auto scroll-reveal" id="workstreams">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4 relative z-10">
              {[
                {
                  to: '/app/workstreams',
                  title: 'Workstreams',
                  sub: 'Strategic Direction',
                  accent: 'cyan',
                  delay: 'delay-75',
                  spanClass: '',
                  iconPath: 'M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7',
                  circleOnly: false,
                },
                {
                  to: '/app/goals',
                  title: 'Goals',
                  sub: 'Target Objectives',
                  accent: 'orange',
                  delay: 'delay-150',
                  spanClass: '',
                  iconPath: '',
                  circleOnly: true,
                },
                {
                  to: '/app/projects',
                  title: 'Projects',
                  sub: 'Project Modules',
                  accent: 'cyan',
                  delay: 'delay-225',
                  spanClass: '',
                  iconPath: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
                  circleOnly: false,
                },
                {
                  to: '/app/tasks',
                  title: 'Tasks',
                  sub: 'Capacity Tasks',
                  accent: 'orange',
                  delay: 'delay-300',
                  spanClass: '',
                  iconPath: 'M13 10V3L4 14h7v7l9-11h-7z',
                  circleOnly: false,
                },
                {
                  to: '/app/evidence',
                  title: 'Evidence',
                  sub: 'Proof Vault',
                  accent: 'cyan',
                  delay: 'delay-375',
                  spanClass: '',
                  iconPath: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
                  circleOnly: false,
                },
                {
                  to: '/app/reviews',
                  title: 'Reflect',
                  sub: 'System Reflection',
                  accent: 'orange',
                  delay: 'delay-450',
                  spanClass: '',
                  iconPath: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15',
                  circleOnly: false,
                },
                {
                  to: '/app/career',
                  title: 'Career',
                  sub: 'Verified Trajectory',
                  accent: 'cyan',
                  delay: 'delay-500',
                  spanClass: 'col-span-2 sm:col-span-1',
                  iconPath: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
                  circleOnly: false,
                },
              ].map((step) => {
                const isOrange = step.accent === 'orange';
                return (
                  <Link
                    key={step.title}
                    to={step.to}
                    data-spotlight="true"
                    className={`group/step bg-white rounded-2xl border border-slate-200/90 ${
                      isOrange ? 'hover:border-[#FE721D]/55' : 'hover:border-[#20B5D6]/55'
                    } p-3.5 xs:p-4 sm:p-5 text-center flex flex-col items-center justify-between min-h-[148px] sm:min-h-[160px] shadow-[0_10px_24px_-14px_rgba(15,23,42,0.08)] hover:-translate-y-1 scroll-surface-transition transition-[border-color,box-shadow,transform] duration-200 ${step.spanClass} scroll-reveal ${step.delay}`}
                  >
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border flex items-center justify-center mx-auto mb-2 p-2.5 sm:p-3 transition-transform duration-200 group-hover/step:scale-105 ${
                        isOrange
                          ? 'bg-orange-50/80 border-orange-200/90 text-[#FE721D]'
                          : 'bg-cyan-50/80 border-cyan-200/90 text-[#0284C7]'
                      }`}
                    >
                      <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {step.circleOnly ? (
                          <>
                            <circle cx="12" cy="12" r="9" strokeWidth={2} />
                            <circle cx="12" cy="12" r="4" strokeWidth={2} />
                          </>
                        ) : (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={step.iconPath} />
                        )}
                      </svg>
                    </div>
                    <div className="space-y-0.5 sm:space-y-1 text-center w-full">
                      <h3
                        className={`font-black text-xs sm:text-sm md:text-base text-slate-900 transition-colors ${
                          isOrange ? 'group-hover/step:text-[#FE721D]' : 'group-hover/step:text-[#0284C7]'
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p className="text-[10px] sm:text-[11px] font-semibold text-slate-500 leading-tight">{step.sub}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── HIGH-IMPACT SERPENTINE ROADMAP JOURNEY ──────────────────────────────── */}
      <section id="roadmap" className="w-full">
        <SerpentineRoadmap
          title="Personal Engineering & Operating Loop"
          subtitle="From strategic direction to observable evidence and career progression."
          badgeText="SYSTEM OPERATING LOOP"
          summaryBadgeText="FIVE PHASES"
          summaryTitle="FROM DIRECTION TO DIGITAL PROOF"
          summaryDescription="KENENISA OS replaces fragmented tools with one continuous operating system loop connecting goals, daily capacity, execution, and verifiable output."
          summaryMetaText="KENENISA OS • OPERATING SYSTEM LOOP"
          steps={homeLoopSteps}
        />
      </section>

      {/* ── PROBLEM VS SOLUTION SECTION ─────────────────────────────────────────── */}
      <WorkflowComparisonSection />

      {/* ── CORE ENGINEERING CONCEPT SECTION ───────────────────────────────────── */}
      <section data-offscreen-section="true" className="w-full py-16 sm:py-24 bg-white text-center">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 space-y-10">
          <div className="max-w-3xl mx-auto space-y-3 relative z-10 scroll-reveal-blur scroll-view-depth">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-indigo-950 tracking-tight transition-gpu-text">
              One Activity. Multiple Outcomes.
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-semibold">
              When you complete an engineering task in KENENISA OS, it simultaneously advances multiple strategic areas without redundant manual logging.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 xs:gap-3.5 sm:gap-5 relative z-10">
            {[
              {
                title: 'Academic',
                sub: 'Coursework & Research',
                delay: 'delay-75',
                iconBg: 'bg-blue-50 border-blue-200 text-blue-600',
                hoverBorder: 'hover:border-blue-300',
                paths: [
                  'M12 14l9-5-9-5-9 5 9 5z',
                  'M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z',
                ],
              },
              {
                title: 'Engineering',
                sub: 'Software & Architecture',
                delay: 'delay-150',
                iconBg: 'bg-indigo-50 border-indigo-200 text-indigo-600',
                hoverBorder: 'hover:border-indigo-300',
                paths: ['M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4'],
              },
              {
                title: 'Skill Gain',
                sub: 'Verified Capabilities',
                delay: 'delay-225',
                iconBg: 'bg-purple-50 border-purple-200 text-purple-600',
                hoverBorder: 'hover:border-purple-300',
                paths: ['M13 10V3L4 14h7v7l9-11h-7z'],
              },
              {
                title: 'Evidence',
                sub: 'Proof of Output',
                delay: 'delay-300',
                iconBg: 'bg-emerald-50 border-emerald-200 text-emerald-600',
                hoverBorder: 'hover:border-emerald-300',
                paths: ['M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'],
              },
              {
                title: 'Portfolio',
                sub: 'Tangible Artifacts',
                delay: 'delay-375',
                iconBg: 'bg-cyan-50 border-cyan-200 text-[#0284C7]',
                hoverBorder: 'hover:border-cyan-300',
                paths: ['M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10'],
              },
              {
                title: 'Career Value',
                sub: 'Opportunity Pipeline',
                delay: 'delay-450',
                iconBg: 'bg-orange-50 border-orange-200 text-[#FE721D]',
                hoverBorder: 'hover:border-orange-300',
                paths: ['M13 7h8m0 0v8m0-8l-8 8-4-4-6 6'],
              },
            ].map((outcome) => (
              <div
                key={outcome.title}
                data-spotlight="true"
                className={`group/item rounded-2xl bg-white border border-slate-200/90 ${outcome.hoverBorder} p-3.5 xs:p-4 sm:p-5 md:p-6 space-y-2 sm:space-y-3 shadow-[0_10px_24px_-14px_rgba(15,23,42,0.08)] scroll-surface-transition hover:-translate-y-1 transition-[border-color,box-shadow,transform] duration-200 flex flex-col items-center justify-between min-h-[145px] xs:min-h-[160px] sm:min-h-[180px] text-center scroll-reveal ${outcome.delay}`}
              >
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl border ${outcome.iconBg} flex items-center justify-center mx-auto group-hover/item:scale-105 transition-transform duration-200 shrink-0`}>
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {outcome.paths.map((d) => (
                      <path key={d} strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d={d} />
                    ))}
                  </svg>
                </div>
                <div className="space-y-0.5 sm:space-y-1 w-full min-w-0">
                  <span className="text-xs xs:text-sm sm:text-base md:text-lg font-black text-slate-900 block tracking-tight break-words max-w-full">
                    {outcome.title}
                  </span>
                  <p className="text-[10px] xs:text-[11px] sm:text-xs md:text-sm text-slate-500 font-medium leading-snug break-words max-w-full">
                    {outcome.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMAND CENTER PREVIEW ───────────────────────────────────────────────── */}
      <section data-offscreen-section="true" className="w-full py-16 sm:py-24 bg-gradient-to-br from-slate-50/80 via-cyan-50/20 to-purple-50/30 overflow-x-clip">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 scroll-reveal">
            <div>
              <h2 className="text-2xl sm:text-4xl font-black text-indigo-950 tracking-tight">
                Command Center &amp; Intelligence Core
              </h2>
            </div>
            <button
              onClick={() => navigate('/login')}
              className="w-full max-w-[270px] sm:max-w-none sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3.5 rounded-full bg-gradient-to-r from-[#20B5D6] via-[#1aa3c2] to-[#FE721D] hover:from-[#1aa3c2] hover:to-[#e56315] text-white font-black text-xs sm:text-sm shadow-lg sm:shadow-xl shadow-orange-500/25 hover:scale-105 hover:shadow-orange-500/40 scroll-box-lift shrink-0 group whitespace-nowrap"
            >
              <span>Launch Command Center</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Deterministic Next Best Action Card */}
            <div data-spotlight="true" className="relative bg-slate-50/85 border border-slate-200/90 hover:border-[#20B5D6]/50 rounded-2xl p-4 xs:p-6 sm:p-8 space-y-4 sm:space-y-6 transition-[border-color,box-shadow] duration-200 group scroll-reveal-left delay-100">
              <div className="flex flex-wrap justify-between items-center gap-3 pb-4 border-b border-slate-200/80">
                <h3 className="text-lg xs:text-xl sm:text-2xl font-black tracking-tight text-slate-900 flex items-center gap-2.5 break-words">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#20B5D6] shrink-0" />
                  <span>Deterministic Next Best Action</span>
                </h3>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-cyan-800 bg-cyan-50 px-3 py-1 rounded-md border border-cyan-200/90 uppercase tracking-wider shrink-0">
                  System Derived
                </span>
              </div>

              <p className="text-sm xs:text-base sm:text-lg text-slate-600 leading-relaxed font-medium break-words">
                Instead of guessing what to work on next, the system analyzes open priorities (P0/P1), unblocked task dependencies, and scheduled capacity to recommend your exact next engineering task.
              </p>

              {/* Inner Recommendation Box */}
              <div className="bg-white rounded-2xl border border-[#20B5D6]/35 hover:border-[#20B5D6]/65 p-4 xs:p-5 sm:p-6 space-y-3 sm:space-y-4 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.08)] scroll-box-lift transition-[border-color,box-shadow,transform] duration-200 group/box">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-1.5 bg-cyan-50 text-[#0284C7] border border-cyan-200 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                    <svg className="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span>EXAMPLE RECOMMENDATION</span>
                  </div>
                  <span className="bg-rose-50 text-rose-700 border border-rose-200 px-2.5 py-0.5 rounded-md text-xs font-bold uppercase tracking-wider">
                    P0 Critical
                  </span>
                </div>

                <div className="space-y-1">
                  <p className="font-black text-base xs:text-lg sm:text-xl text-slate-900 group-hover/box:text-[#0284C7] transition-colors break-words">
                    KENENISA OS Planning Engine Pull Request
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#20B5D6] shrink-0" />
                      Engineering OS
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-rose-800 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-lg">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-600 shrink-0" />
                      P0 Critical
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Advisory Layer Card */}
            <div data-spotlight="true" className="relative bg-white border border-[#20B5D6]/35 hover:border-[#20B5D6]/65 rounded-2xl p-4 xs:p-6 sm:p-8 space-y-4 sm:space-y-6 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.08)] transition-[border-color,box-shadow] duration-200 group scroll-reveal-right delay-200">
              <div className="flex flex-wrap justify-between items-center gap-3 pb-4 border-b border-slate-100">
                <h3 className="text-lg xs:text-xl sm:text-2xl font-black tracking-tight text-slate-900 flex items-center gap-2.5 break-words">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 shrink-0" />
                  <span>AI Advisory Layer</span>
                </h3>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-indigo-800 bg-indigo-50 px-3 py-1 rounded-md border border-indigo-200/90 uppercase tracking-wider shrink-0">
                  AI Advisory
                </span>
              </div>

              <p className="text-sm xs:text-base sm:text-lg text-slate-600 leading-relaxed font-medium break-words">
                Intelligence Core acts as an advisory mentor over your system state. It analyzes work structure, identifies blockers, and provides actionable recommendations while keeping human decision-making authoritative.
              </p>

              {/* Inner Advisory Context Box */}
              <div className="bg-slate-50/70 rounded-2xl border border-slate-200/90 hover:border-indigo-300/80 p-4 xs:p-5 sm:p-6 space-y-3 sm:space-y-4 scroll-box-lift transition-[border-color,box-shadow,transform] duration-200 group/box">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                    <svg className="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    <span>AI ADVISORY CONTEXT</span>
                  </div>
                  <span className="bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-0.5 rounded-md text-xs font-bold uppercase tracking-wider">
                    Action Required
                  </span>
                </div>

                <div className="space-y-2">
                  <p className="text-slate-900 font-semibold text-sm xs:text-base sm:text-lg leading-relaxed break-words">
                    "3 tasks in <span className="underline decoration-indigo-400 decoration-2 underline-offset-2 font-bold text-slate-900">'Engineering'</span> are blocked by pending PR review. Resolving these dependencies will unblock 2 upcoming milestones."
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-slate-700 bg-white border border-slate-200 px-2.5 py-1 rounded-lg">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                      Engineering
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0" />
                      3 Pending PRs
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                      Unlocks 2 Milestones
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DESIGNED FOR SERIOUS PRACTITIONERS ──────────────────────────────────── */}
      <section data-offscreen-section="true" className="w-full py-16 sm:py-24 bg-white">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 space-y-10 text-center">
          <div className="space-y-3 max-w-3xl mx-auto scroll-reveal-blur scroll-view-depth">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-indigo-950 tracking-tight transition-gpu-text">
              Designed for Serious Practitioners
            </h2>
            <p className="text-base sm:text-lg text-slate-700 font-semibold">
              Built for individuals who require structure, clarity, and verifiable output.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                index: '01',
                title: 'Students',
                description: 'Organize university coursework, engineering projects, skill learning, and academic portfolio evidence.',
                delay: 'delay-100',
                accentBorder: 'hover:border-indigo-300',
                badgeColor: 'bg-indigo-50 border-indigo-200 text-indigo-700',
                iconBox: 'bg-indigo-50 border-indigo-200 text-indigo-600',
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.85} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                ),
              },
              {
                index: '02',
                title: 'Engineers',
                description: 'Connect code repositories, architecture deliverables, pull requests, and verified technical skills.',
                delay: 'delay-200',
                accentBorder: 'hover:border-[#20B5D6]/55',
                badgeColor: 'bg-cyan-50 border-cyan-200 text-[#0284C7]',
                iconBox: 'bg-cyan-50 border-cyan-200 text-[#0284C7]',
                icon: <ZapIcon className="w-6 h-6" />,
              },
              {
                index: '03',
                title: 'Builders',
                description: 'Turn product ideas into structured workstreams, goals, milestones, and shipping schedules.',
                delay: 'delay-300',
                accentBorder: 'hover:border-blue-300',
                badgeColor: 'bg-blue-50 border-blue-200 text-blue-700',
                iconBox: 'bg-blue-50 border-blue-200 text-blue-600',
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.85} d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
                  </svg>
                ),
              },
              {
                index: '04',
                title: 'Career Growth',
                description: 'Track target roles, interview preparation, portfolio evidence, and skill-to-opportunity mapping.',
                delay: 'delay-400',
                accentBorder: 'hover:border-[#FE721D]/55',
                badgeColor: 'bg-orange-50 border-orange-200 text-[#FE721D]',
                iconBox: 'bg-orange-50 border-orange-200 text-[#FE721D]',
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.85} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                ),
              },
            ].map((audience) => (
              <div
                key={audience.index}
                data-spotlight="true"
                className={`group rounded-2xl bg-white border border-slate-200/90 ${audience.accentBorder} p-5 sm:p-6 md:p-8 flex flex-col items-center text-center space-y-3 sm:space-y-4 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.08)] hover:-translate-y-1 scroll-surface-transition transition-[border-color,box-shadow,transform] duration-200 scroll-reveal ${audience.delay}`}
              >
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md border text-[10px] font-mono font-bold uppercase tracking-widest ${audience.badgeColor}`}>
                  {audience.index} · {audience.title}
                </span>

                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border ${audience.iconBox} flex items-center justify-center group-hover:scale-105 transition-transform`}>
                  {audience.icon}
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <h3 className="text-xl xs:text-2xl font-black text-slate-900 break-words">{audience.title}</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium break-words">
                    {audience.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA BANNER ────────────────────────────────────────────────────── */}
      <section data-offscreen-section="true" className="w-full relative bg-gradient-to-br from-cyan-50/60 via-white to-orange-50/60 py-16 sm:py-24 text-center overflow-x-clip group scroll-reveal-scale">
        {/* Ambient Glowing Orbs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#20B5D6]/15 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#FE721D]/15 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />

        <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 space-y-8 relative z-10">
          <div className="space-y-4 max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-4xl lg:text-6xl font-black tracking-tight leading-tight text-slate-900">
              Build your personal operating system.
            </h2>
            <p className="text-sm sm:text-xl text-slate-700 leading-relaxed font-semibold">
              Bring your strategic direction, daily execution, verified evidence, and career targets into one unified system.
            </p>
          </div>

          <div className="flex flex-nowrap items-center justify-center gap-1 xs:gap-2 sm:gap-5 pt-4 max-w-[calc(100%-0.75rem)] sm:max-w-full w-fit mx-auto">
            {/* Button 1: Get Started Free */}
            <Link
              to="/login"
              className="relative group/btn inline-flex items-center justify-center p-0.5 rounded-sm bg-gradient-to-r from-[#20B5D6] via-[#1aa3c2] to-[#FE721D] shadow-lg sm:shadow-2xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105 active:scale-95 scroll-box-lift shrink-0"
            >
              <span className="relative px-2 xs:px-3 sm:px-9 py-1.5 xs:py-2 sm:py-4 rounded-sm bg-gradient-to-r from-[#20B5D6] via-[#1aa3c2] to-[#FE721D] text-white font-black text-[8.5px] xs:text-[10px] sm:text-base tracking-wide flex items-center justify-center gap-1 xs:gap-1.5 sm:gap-3 overflow-hidden whitespace-nowrap">
                {/* Shimmer light pass */}
                <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none" />
                
                <span>Get Started Free</span>

                {/* Glowing Arrow Badge */}
                <span className="w-4 h-4 xs:w-4.5 xs:h-4.5 sm:w-7 sm:h-7 rounded-sm bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover/btn:bg-white group-hover/btn:text-[#FE721D] group-hover/btn:translate-x-1 scroll-box-lift shadow-sm shrink-0 font-bold text-[9px] xs:text-xs sm:text-sm">
                  →
                </span>
              </span>
            </Link>

            {/* Button 2: Sign In */}
            <Link
              to="/login"
              className="relative group/btn inline-flex items-center justify-center p-0.5 rounded-sm bg-gradient-to-r from-[#20B5D6] to-[#FE721D] shadow-md sm:shadow-lg shadow-cyan-500/10 hover:shadow-xl hover:shadow-cyan-500/25 hover:scale-105 active:scale-95 scroll-box-lift shrink-0"
            >
              <span className="relative px-2 xs:px-3 sm:px-9 py-1.5 xs:py-2 sm:py-4 rounded-sm bg-white text-slate-900 group-hover/btn:text-[#20B5D6] font-black text-[8.5px] xs:text-[10px] sm:text-base tracking-wide flex items-center justify-center gap-1 xs:gap-1.5 sm:gap-3 transition-colors duration-200 overflow-clip whitespace-nowrap border border-slate-200">
                {/* Shimmer light pass */}
                <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-[#20B5D6]/20 to-transparent pointer-events-none" />
                
                <span>Sign In</span>

                {/* Glowing User Icon Badge */}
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
