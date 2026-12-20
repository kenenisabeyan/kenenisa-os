import React from 'react';
import { Link } from 'react-router-dom';
import { SerpentineRoadmap, RoadmapStep } from '../components/common/SerpentineRoadmap.js';
import { ZapIcon } from '../components/common/ZapIcon.js';

export const CapabilitiesPage: React.FC = () => {
  const capabilitySteps: RoadmapStep[] = [
    {
      number: '01',
      badgeTitle: 'EXECUTION ENGINE',
      title: 'Hierarchical Work Decomposition',
      subtitle: 'From High-Level Strategy to Executable Tasks.',
      description:
        'Organize strategic direction into Workstreams, Goals, Projects, Milestones, and Tasks with strict priority levels (P0 Critical, P1 High) and blocker dependencies.',
      focusAreas: [
        'Workstreams, Goals, Projects & Tasks',
        'Strict P0 / P1 / P2 Priority levels',
        'Task dependency graphs & blocker tracking',
        'Project milestone completion tracking',
      ],
      themeColor: '#2563EB',
      bgBadgeColor: 'bg-blue-100 border-blue-200 text-[#2563EB]',
      badgeTextColor: 'text-[#2563EB]',
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
    {
      number: '02',
      badgeTitle: 'CAPACITY PLANNING',
      title: 'Capacity & Schedule Matching',
      subtitle: 'Match Effort with Real Available Time.',
      description:
        'Realistic daily capacity budgeting. Map available time blocks against estimated task effort to eliminate overload, identify scheduling conflicts, and maintain velocity.',
      focusAreas: [
        'Daily available hours budget vs task estimates',
        'Time-blocking schedule grid',
        'Conflict & overcommitment alerts',
        'Realistic effort estimation (Estimate ≠ Scheduled)',
      ],
      themeColor: '#0284C7',
      bgBadgeColor: 'bg-cyan-100 border-cyan-200 text-[#0284C7]',
      badgeTextColor: 'text-[#0284C7]',
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      number: '03',
      badgeTitle: 'SKILL DEVELOPMENT',
      title: 'Learning & Skill Practice',
      subtitle: 'Connect Theoretical Knowledge to Real Output.',
      description:
        'Track course progress, technical reading, certifications, and target skills. Link skill practice directly to active software projects for real-world application.',
      focusAreas: [
        'Skill verification levels (Beginner → Expert)',
        'Learning resource linking & progress logging',
        'Direct integration with project execution',
        'Certifications & course completion logs',
      ],
      themeColor: '#6366F1',
      bgBadgeColor: 'bg-indigo-100 border-indigo-200 text-[#6366F1]',
      badgeTextColor: 'text-[#6366F1]',
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
    },
    {
      number: '04',
      badgeTitle: 'EVIDENCE VAULT',
      title: 'Verifiable Proof & Artifacts',
      subtitle: 'Proof Before Assertions.',
      description:
        'Store concrete artifacts proving task and project completions. Keep pull request links, technical documentation, deployed sites, and test verification output in one verifiable vault.',
      focusAreas: [
        'Observable proof item repository',
        'Verification URL & artifact metadata tracking',
        'Weekly review reflection attachments',
        'Test pass rate & commit proof logs',
      ],
      themeColor: '#16A34A',
      bgBadgeColor: 'bg-emerald-100 border-emerald-200 text-[#16A34A]',
      badgeTextColor: 'text-[#16A34A]',
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      number: '05',
      badgeTitle: 'CAREER PIPELINE',
      title: 'Career Opportunity Pipeline',
      subtitle: 'Translate Execution into Real Market Value.',
      description:
        'Manage target job roles, academic applications, and client proposals. Map required role skills against verified evidence items to identify gaps and target interview preparation.',
      focusAreas: [
        'Opportunity stage pipeline (Target → Applied → Offer)',
        'Skill gap analysis against job descriptions',
        'Evidence portfolio matching per application',
        'Interview preparation & proposal tracking',
      ],
      themeColor: '#D97706',
      bgBadgeColor: 'bg-amber-100 border-amber-200 text-amber-800',
      badgeTextColor: 'text-amber-700',
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      number: '06',
      badgeTitle: 'INTELLIGENCE CORE',
      title: 'Contextual AI Advisory',
      subtitle: 'AI Advisory Without Replacing Human Agency.',
      description:
        'Advisory layer reasoning over system state. Analyzes task progress, capacity conflicts, and evidence gaps to recommend high-impact actions while keeping human agency authoritative.',
      focusAreas: [
        'Deterministic Next Best Action recommendation',
        'Contextual system state reasoning',
        'Human confirmation for all state mutations',
        'Dependency bottleneck & conflict detection',
      ],
      themeColor: '#9333EA',
      bgBadgeColor: 'bg-purple-100 border-purple-200 text-[#9333EA]',
      badgeTextColor: 'text-[#9333EA]',
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="w-full flex flex-col space-y-0" id="capabilities-page">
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
              Built for Engineering Precision &amp;
            </span>
            <span className="text-xl xs:text-2xl sm:text-4xl lg:text-5xl bg-gradient-to-r from-[#20B5D6] via-[#1aa3c2] to-[#FE721D] bg-clip-text text-transparent tracking-tight leading-[1.1] mt-1 sm:mt-1.5 text-enter-fade">
              Modular System Architecture.
            </span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-xs xs:text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium pt-1 text-enter-fade">
            Explore the core modular capabilities of KENENISA OS. Each service works independently while sharing live PostgreSQL state across the entire operating system.
          </p>

          {/* ── INTERACTIVE SYSTEM ARCHITECTURE CAPABILITY MATRICES ── */}
          <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 xs:gap-3 sm:gap-4 max-w-5xl mx-auto text-center">
            {[
              { id: 'execution', label: 'Execution Engine', code: 'MOD-01', iconClass: 'bg-blue-50 border-blue-200 text-blue-600', hoverBorder: 'hover:border-blue-300', icon: <ZapIcon className="w-5 h-5" /> },
              {
                id: 'capacity',
                label: 'Capacity Planning',
                code: 'MOD-02',
                iconClass: 'bg-cyan-50 border-cyan-200 text-[#0284C7]',
                hoverBorder: 'hover:border-[#20B5D6]/55',
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
              {
                id: undefined,
                label: 'Skill Development',
                code: 'MOD-03',
                iconClass: 'bg-indigo-50 border-indigo-200 text-indigo-600',
                hoverBorder: 'hover:border-indigo-300',
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                ),
              },
              {
                id: 'evidence',
                label: 'Evidence Vault',
                code: 'MOD-04',
                iconClass: 'bg-emerald-50 border-emerald-200 text-emerald-600',
                hoverBorder: 'hover:border-emerald-300',
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
              },
              {
                id: undefined,
                label: 'Career Pipeline',
                code: 'MOD-05',
                iconClass: 'bg-orange-50 border-orange-200 text-[#FE721D]',
                hoverBorder: 'hover:border-[#FE721D]/55',
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                ),
              },
              {
                id: 'ai',
                label: 'AI Advisory',
                code: 'MOD-06',
                iconClass: 'bg-purple-50 border-purple-200 text-purple-600',
                hoverBorder: 'hover:border-purple-300',
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                ),
              },
            ].map((item, idx) => (
              <div
                key={idx}
                id={item.id}
                data-spotlight="true"
                className={`rounded-2xl p-2.5 xs:p-3 sm:p-4 bg-white border border-slate-200/90 ${item.hoverBorder} shadow-[0_10px_24px_-14px_rgba(15,23,42,0.08)] hover:-translate-y-1 scroll-surface-transition transition-[border-color,box-shadow,transform] duration-200 group cursor-pointer flex flex-col items-center justify-between text-center min-h-[140px] xs:min-h-[155px] sm:min-h-[165px] scroll-reveal delay-${(idx + 1) * 75}`}
              >
                <div className="w-full min-w-0 flex flex-col items-center">
                  <div className={`w-9 h-9 xs:w-10 xs:h-10 rounded-xl border ${item.iconClass} flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform shrink-0`}>
                    {item.icon}
                  </div>
                  <div className="text-[9px] xs:text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mb-0.5">{item.code}</div>
                  <div className="text-[11px] xs:text-xs sm:text-sm font-black text-slate-900 group-hover:text-[#0284C7] transition-colors leading-snug break-words max-w-full">
                    {item.label}
                  </div>
                </div>
                <div className="mt-2 inline-flex items-center gap-1.5 text-[8px] xs:text-[9px] font-semibold text-slate-600 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-200 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  State Active
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONNECTED CAPABILITIES SERPENTINE ROADMAP ───────────────────────────── */}
      <section className="w-full">
        <SerpentineRoadmap
          title="Connected System Capabilities Architecture"
          subtitle="No isolated silos. Information flows seamlessly between operational modules to turn goals into verifiable outcomes."
          badgeText="INTERCONNECTED SYSTEM CAPABILITIES"
          summaryBadgeText="SIX PILLARS"
          summaryTitle="CONNECTED OPERATING SYSTEM ENGINE"
          summaryDescription="Each capability module functions independently while sharing real-time system state across your personal operating environment."
          summaryMetaText="KENENISA OS • CAPABILITIES SPECIFICATION"
          steps={capabilitySteps}
        />
      </section>

      {/* ── SECURITY & CONTROL ARCHITECTURE ─────────────────────────────────────── */}
      <section data-offscreen-section="true" className="w-full relative bg-gradient-to-br from-indigo-50/70 via-sky-50/50 to-purple-50/70 py-16 sm:py-24 overflow-x-clip group">
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-blue-400/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 space-y-10 text-center relative z-10">
          <div className="space-y-3 max-w-3xl mx-auto scroll-reveal-blur scroll-view-depth">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-indigo-950 tracking-tight transition-gpu-text">
              Security &amp; Privacy Architecture
            </h2>
            <p className="text-base sm:text-lg text-slate-700 font-semibold">
              Enterprise-grade security standards with human-in-the-loop control.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 text-xs text-center">
            {[
              {
                tag: 'SECURE ENCLAVE',
                title: 'Isolated Private Operating Context',
                description:
                  'All personal tasks, goals, project artifacts, and evidence reside behind strict authenticated sessions. Public pages never expose private user data.',
                accent: 'cyan',
                extraCol: '',
                delay: 'scroll-reveal-left delay-100',
                iconPath: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
              },
              {
                tag: 'HUMAN CONTROL',
                title: 'Human-In-The-Loop AI',
                description:
                  'Intelligence Core acts strictly as an advisory layer. The system will never mutate tasks, delete projects, or send external data without explicit human confirmation.',
                accent: 'orange',
                extraCol: '',
                delay: 'scroll-reveal delay-200',
                iconPath: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
              },
              {
                tag: 'DATABASE TRUTH',
                title: 'Authoritative System State',
                description:
                  'Your PostgreSQL database state is the single source of truth. AI reasoning is transient and downstream from verified database state.',
                accent: 'cyan',
                extraCol: 'sm:col-span-2 lg:col-span-1',
                delay: 'scroll-reveal-right delay-300',
                iconPath: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4',
              },
            ].map((card) => {
              const isOrange = card.accent === 'orange';
              return (
                <div
                  key={card.tag}
                  data-spotlight="true"
                  className={`group rounded-2xl bg-white border border-slate-200/90 ${
                    isOrange ? 'hover:border-[#FE721D]/55' : 'hover:border-[#20B5D6]/55'
                  } p-5 sm:p-6 md:p-8 space-y-3 sm:space-y-4 flex flex-col items-center text-center shadow-[0_12px_32px_-12px_rgba(15,23,42,0.08)] hover:-translate-y-1 scroll-surface-transition transition-[border-color,box-shadow,transform] duration-200 ${card.extraCol} ${card.delay}`}
                >
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border flex items-center justify-center group-hover:scale-105 transition-transform ${
                      isOrange
                        ? 'bg-orange-50/85 border-orange-200 text-[#FE721D]'
                        : 'bg-cyan-50/85 border-cyan-200 text-[#0284C7]'
                    }`}
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d={card.iconPath} />
                    </svg>
                  </div>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-md border text-[9px] xs:text-[10px] font-mono font-bold uppercase tracking-widest ${
                      isOrange
                        ? 'bg-orange-50 border-orange-200 text-orange-800'
                        : 'bg-cyan-50 border-cyan-200 text-cyan-800'
                    }`}
                  >
                    {card.tag}
                  </span>
                  <h4
                    className={`font-black text-sm xs:text-base sm:text-lg text-slate-900 transition-colors break-words ${
                      isOrange ? 'group-hover:text-[#FE721D]' : 'group-hover:text-[#0284C7]'
                    }`}
                  >
                    {card.title}
                  </h4>
                  <p className="text-slate-600 leading-relaxed font-medium text-xs sm:text-sm break-words">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ────────────────────────────────────────────────────────── */}
      <section data-offscreen-section="true" className="w-full relative bg-gradient-to-br from-cyan-50/60 via-white to-orange-50/60 py-16 sm:py-24 text-center overflow-x-clip group scroll-reveal-scale">
        <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 space-y-6 relative z-10">
          <h3 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Ready to start using these capabilities?
          </h3>

          <div className="flex flex-nowrap items-center justify-center gap-1 xs:gap-2 sm:gap-5 pt-2 max-w-[calc(100%-0.75rem)] sm:max-w-full w-fit mx-auto">
            <Link
              to="/login"
              className="relative group/btn inline-flex items-center justify-center p-0.5 rounded-sm bg-gradient-to-r from-[#20B5D6] via-[#1aa3c2] to-[#FE721D] shadow-lg sm:shadow-2xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105 active:scale-95 scroll-box-lift shrink-0"
            >
              <span className="relative px-2 xs:px-3 sm:px-9 py-1.5 xs:py-2 sm:py-4 rounded-sm bg-gradient-to-r from-[#20B5D6] via-[#1aa3c2] to-[#FE721D] text-white font-black text-[8.5px] xs:text-[10px] sm:text-base tracking-wide flex items-center justify-center gap-1 xs:gap-1.5 sm:gap-3 overflow-hidden whitespace-nowrap">
                <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none" />
                <span>Get Started Free</span>
                <span className="w-4 h-4 xs:w-4.5 xs:h-4.5 sm:w-7 sm:h-7 rounded-sm bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover/btn:bg-white group-hover/btn:text-[#FE721D] group-hover/btn:translate-x-1 scroll-box-lift shadow-sm shrink-0 font-bold text-[9px] xs:text-xs sm:text-sm">
                  →
                </span>
              </span>
            </Link>

            <Link
              to="/about"
              className="relative group/btn inline-flex items-center justify-center p-0.5 rounded-sm bg-gradient-to-r from-[#20B5D6] to-[#FE721D] shadow-md sm:shadow-lg shadow-cyan-500/10 hover:shadow-xl hover:shadow-cyan-500/25 hover:scale-105 active:scale-95 scroll-box-lift shrink-0"
            >
              <span className="relative px-2 xs:px-3 sm:px-9 py-1.5 xs:py-2 sm:py-4 rounded-sm bg-white text-slate-900 group-hover/btn:text-[#20B5D6] font-black text-[8.5px] xs:text-[10px] sm:text-base tracking-wide flex items-center justify-center gap-1 xs:gap-1.5 sm:gap-3 transition-colors duration-200 overflow-clip whitespace-nowrap border border-slate-200">
                <span className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-[#20B5D6]/20 to-transparent pointer-events-none" />
                <span>About KENENISA OS</span>
                <span className="w-4 h-4 xs:w-4.5 xs:h-4.5 sm:w-7 sm:h-7 rounded-sm bg-cyan-50 text-[#20B5D6] flex items-center justify-center group-hover/btn:bg-[#FE721D] group-hover/btn:text-white scroll-box-lift shadow-sm shrink-0">
                  <svg className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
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

