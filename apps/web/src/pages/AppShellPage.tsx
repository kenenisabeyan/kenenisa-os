import React, { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout.js';
import { RouteSuspenseFallback } from '../components/layout/RouteSuspenseFallback.js';
import { RouteProfiler } from '../components/performance/RouteProfiler.js';
import { lazyWithRetry } from '../lib/lazyWithRetry.js';

// Lazy-loaded route components with automatic stale-chunk reload recovery post-deploy
const DashboardPage = lazyWithRetry(() => import('./DashboardPage.js').then((m) => ({ default: m.DashboardPage })));
const GraduationPage = lazyWithRetry(() => import('./GraduationPage.js').then((m) => ({ default: m.GraduationPage })));
const AcademicsPage = lazyWithRetry(() => import('./AcademicsPage.js').then((m) => ({ default: m.AcademicsPage })));
const IntegrationsPage = lazyWithRetry(() => import('./IntegrationsPage.js').then((m) => ({ default: m.IntegrationsPage })));
const ExecutivePage = lazyWithRetry(() => import('./ExecutivePage.js').then((m) => ({ default: m.ExecutivePage })));
const WorkIntelligencePage = lazyWithRetry(() => import('./WorkIntelligencePage.js').then((m) => ({ default: m.WorkIntelligencePage })));
const IntelligencePage = lazyWithRetry(() => import('./IntelligencePage.js').then((m) => ({ default: m.IntelligencePage })));
const AnalyticsPage = lazyWithRetry(() => import('./AnalyticsPage.js').then((m) => ({ default: m.AnalyticsPage })));
const CareerPage = lazyWithRetry(() => import('./CareerPage.js').then((m) => ({ default: m.CareerPage })));
const UsersPage = lazyWithRetry(() => import('./UsersPage.js').then((m) => ({ default: m.UsersPage })));
const SettingsPage = lazyWithRetry(() => import('./SettingsPage.js').then((m) => ({ default: m.SettingsPage })));
const OpportunitiesPage = lazyWithRetry(() => import('./OpportunitiesPage.js').then((m) => ({ default: m.OpportunitiesPage })));
const OpportunityDetailPage = lazyWithRetry(() => import('./OpportunityDetailPage.js').then((m) => ({ default: m.OpportunityDetailPage })));
const PlanningPage = lazyWithRetry(() => import('./PlanningPage.js').then((m) => ({ default: m.PlanningPage })));
const LearningPage = lazyWithRetry(() => import('./LearningPage.js').then((m) => ({ default: m.LearningPage })));
const SkillsPage = lazyWithRetry(() => import('./SkillsPage.js').then((m) => ({ default: m.SkillsPage })));
const EvidencePage = lazyWithRetry(() => import('./EvidencePage.js').then((m) => ({ default: m.EvidencePage })));
const ResultsPage = lazyWithRetry(() => import('./ResultsPage.js').then((m) => ({ default: m.ResultsPage })));
const ReviewsPage = lazyWithRetry(() => import('./ReviewsPage.js').then((m) => ({ default: m.ReviewsPage })));
const WorkstreamsPage = lazyWithRetry(() => import('./WorkstreamsPage.js').then((m) => ({ default: m.WorkstreamsPage })));
const GoalsPage = lazyWithRetry(() => import('./GoalsPage.js').then((m) => ({ default: m.GoalsPage })));
const ProjectsPage = lazyWithRetry(() => import('./ProjectsPage.js').then((m) => ({ default: m.ProjectsPage })));
const MilestonesPage = lazyWithRetry(() => import('./MilestonesPage.js').then((m) => ({ default: m.MilestonesPage })));
const TasksPage = lazyWithRetry(() => import('./TasksPage.js').then((m) => ({ default: m.TasksPage })));
const NotFoundPage = lazyWithRetry(() => import('./NotFoundPage.js').then((m) => ({ default: m.NotFoundPage })));

export const AppShellPage: React.FC = () => {
  return (
    <AppLayout>
      <Suspense fallback={<RouteSuspenseFallback />}>
        <Routes>
          <Route path="dashboard" element={<RouteProfiler id="/app/dashboard"><DashboardPage /></RouteProfiler>} />
          <Route path="graduation" element={<RouteProfiler id="/app/graduation"><GraduationPage /></RouteProfiler>} />
          <Route path="academics" element={<RouteProfiler id="/app/academics"><AcademicsPage /></RouteProfiler>} />
          <Route path="integrations" element={<RouteProfiler id="/app/integrations"><IntegrationsPage /></RouteProfiler>} />
          <Route path="executive" element={<RouteProfiler id="/app/executive"><ExecutivePage /></RouteProfiler>} />
          <Route path="work-intelligence" element={<RouteProfiler id="/app/work-intelligence"><WorkIntelligencePage /></RouteProfiler>} />
          <Route path="intelligence" element={<RouteProfiler id="/app/intelligence"><IntelligencePage /></RouteProfiler>} />
          <Route path="analytics" element={<RouteProfiler id="/app/analytics"><AnalyticsPage /></RouteProfiler>} />
          <Route path="career" element={<RouteProfiler id="/app/career"><CareerPage /></RouteProfiler>} />
          <Route path="users" element={<RouteProfiler id="/app/users"><UsersPage /></RouteProfiler>} />
          <Route path="settings" element={<RouteProfiler id="/app/settings"><SettingsPage /></RouteProfiler>} />
          <Route path="opportunities" element={<RouteProfiler id="/app/opportunities"><OpportunitiesPage /></RouteProfiler>} />
          <Route path="opportunities/:id" element={<RouteProfiler id="/app/opportunities/detail"><OpportunityDetailPage /></RouteProfiler>} />
          <Route path="planning/*" element={<RouteProfiler id="/app/planning"><PlanningPage /></RouteProfiler>} />
          <Route path="learning" element={<RouteProfiler id="/app/learning"><LearningPage /></RouteProfiler>} />
          <Route path="skills" element={<RouteProfiler id="/app/skills"><SkillsPage /></RouteProfiler>} />
          <Route path="evidence" element={<RouteProfiler id="/app/evidence"><EvidencePage /></RouteProfiler>} />
          <Route path="results" element={<RouteProfiler id="/app/results"><ResultsPage /></RouteProfiler>} />
          <Route path="reviews" element={<RouteProfiler id="/app/reviews"><ReviewsPage /></RouteProfiler>} />
          <Route path="workstreams" element={<RouteProfiler id="/app/workstreams"><WorkstreamsPage /></RouteProfiler>} />
          <Route path="goals" element={<RouteProfiler id="/app/goals"><GoalsPage /></RouteProfiler>} />
          <Route path="projects" element={<RouteProfiler id="/app/projects"><ProjectsPage /></RouteProfiler>} />
          <Route path="milestones" element={<RouteProfiler id="/app/milestones"><MilestonesPage /></RouteProfiler>} />
          <Route path="tasks" element={<RouteProfiler id="/app/tasks"><TasksPage /></RouteProfiler>} />
          <Route path="" element={<Navigate to="dashboard" replace />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </AppLayout>
  );
};
