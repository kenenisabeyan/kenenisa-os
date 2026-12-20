import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { runViewTransition } from '../lib/viewTransitions.js';
import type {
  OpportunityDetailDto,
  ProjectDto,
  SkillDto,
  EvidenceDto,
  TaskDto,
} from '@kenenisa-os/shared';
import {
  fetchOpportunityById,
  transitionOpportunityStatus,
  linkOpportunitySkill,
  unlinkOpportunitySkill,
  linkOpportunityProject,
  unlinkOpportunityProject,
  linkOpportunityEvidence,
  unlinkOpportunityEvidence,
  linkOpportunityTask,
  unlinkOpportunityTask,
  createOpportunityActivity,
} from '../features/opportunities/api.js';
import { fetchProjects } from '../features/projects/api.js';
import { fetchSkills } from '../features/learning/api.js';
import { fetchEvidenceList } from '../features/evidence/api.js';
import { fetchTasks } from '../features/tasks/api.js';
import { useToast } from '../components/ui/Toast.js';

export const OpportunityDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [opportunity, setOpportunity] = useState<OpportunityDetailDto | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Linker Modal Candidates State
  const [linkInputId, setLinkInputId] = useState<string>('');
  const [activeLinkType, setActiveLinkType] = useState<'skill' | 'project' | 'evidence' | 'task' | null>(null);
  const [candidateProjects, setCandidateProjects] = useState<ProjectDto[]>([]);
  const [candidateSkills, setCandidateSkills] = useState<SkillDto[]>([]);
  const [candidateEvidence, setCandidateEvidence] = useState<EvidenceDto[]>([]);
  const [candidateTasks, setCandidateTasks] = useState<TaskDto[]>([]);
  const [loadingCandidates, setLoadingCandidates] = useState<boolean>(false);

  // Activity Input
  const [actTitle, setActTitle] = useState<string>('');
  const [actDesc, setActDesc] = useState<string>('');

  const handleOpenLinker = async (type: 'skill' | 'project' | 'evidence' | 'task') => {
    setActiveLinkType(type);
    setLinkInputId('');
    setLoadingCandidates(true);
    try {
      if (type === 'skill') {
        const res = await fetchSkills();
        setCandidateSkills(res);
        if (res.length > 0) setLinkInputId(res[0].id);
      } else if (type === 'project') {
        const res = await fetchProjects();
        setCandidateProjects(res);
        if (res.length > 0) setLinkInputId(res[0].id);
      } else if (type === 'evidence') {
        const res = await fetchEvidenceList();
        setCandidateEvidence(res);
        if (res.length > 0) setLinkInputId(res[0].id);
      } else if (type === 'task') {
        const res = await fetchTasks();
        setCandidateTasks(res);
        if (res.length > 0) setLinkInputId(res[0].id);
      }
    } catch (err: unknown) {
      console.warn('Failed to load candidate items for linking:', err);
    } finally {
      setLoadingCandidates(false);
    }
  };

  const handleExportBriefing = () => {
    if (!opportunity) return;
    const lines = [
      `# 💼 Opportunity Briefing: ${opportunity.title}`,
      `**Organization**: ${opportunity.organizationName || 'N/A'}`,
      `**Status**: ${opportunity.status} | **Priority**: ${opportunity.priority} | **Type**: ${opportunity.type}`,
      `**Estimated Value**: ${opportunity.estimatedValue ? `${opportunity.currency} ${opportunity.estimatedValue.toLocaleString()}` : 'N/A'}`,
      `**Remote**: ${opportunity.remote ? 'Yes (Remote)' : 'On-Site / Hybrid'}`,
      `**Deadline**: ${opportunity.deadline ? opportunity.deadline.split('T')[0] : 'N/A'}`,
      '',
      `## Description & Scope`,
      opportunity.description || 'No description provided.',
      '',
      `## Strategic Alignment & Linked Assets`,
      `- **Skills (${opportunity.skills.length})**: ${opportunity.skills.map((s) => s.skill?.name || s.skillId).join(', ') || 'None linked'}`,
      `- **Projects (${opportunity.projects.length})**: ${opportunity.projects.map((p) => p.project?.name || p.projectId).join(', ') || 'None linked'}`,
      `- **Evidence (${opportunity.evidence.length})**: ${opportunity.evidence.map((e) => e.evidence?.title || e.evidenceId).join(', ') || 'None linked'}`,
      `- **Tasks (${opportunity.tasks.length})**: ${opportunity.tasks.map((t) => t.task?.title || t.taskId).join(', ') || 'None linked'}`,
      '',
      `## Activity Log (${opportunity.activities.length})`,
      ...(opportunity.activities.length > 0
        ? opportunity.activities.map((a) => `- [${a.occurredAt.split('T')[0]}] **${a.title}**: ${a.description || ''}`)
        : ['- No activity logged.']),
      '',
      `---`,
      `*Generated from KENENISA OS Career Hub*`,
    ];
    navigator.clipboard.writeText(lines.join('\n'));
    showToast('Opportunity briefing copied to clipboard as Markdown!', 'success');
  };

  const loadOpportunity = React.useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchOpportunityById(id);
      setOpportunity(data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to load opportunity';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void loadOpportunity();
  }, [loadOpportunity]);

  const handleStatusTransition = async (action: string) => {
    if (!id) return;
    try {
      await transitionOpportunityStatus(id, action);
      showToast(`Status updated to ${action}`, 'success');
      await loadOpportunity();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Status transition failed';
      setError(msg);
      showToast(msg, 'error');
    }
  };

  const handleLinkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !linkInputId.trim() || !activeLinkType) return;
    try {
      if (activeLinkType === 'skill') {
        await linkOpportunitySkill(id, linkInputId.trim());
      } else if (activeLinkType === 'project') {
        await linkOpportunityProject(id, linkInputId.trim());
      } else if (activeLinkType === 'evidence') {
        await linkOpportunityEvidence(id, linkInputId.trim());
      } else if (activeLinkType === 'task') {
        await linkOpportunityTask(id, linkInputId.trim());
      }
      showToast(`Linked ${activeLinkType} successfully`, 'success');
      setActiveLinkType(null);
      setLinkInputId('');
      await loadOpportunity();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to link item';
      setError(msg);
      showToast(msg, 'error');
    }
  };

  const handleUnlink = async (type: 'skill' | 'project' | 'evidence' | 'task', targetId: string) => {
    if (!id) return;
    try {
      if (type === 'skill') await unlinkOpportunitySkill(id, targetId);
      if (type === 'project') await unlinkOpportunityProject(id, targetId);
      if (type === 'evidence') await unlinkOpportunityEvidence(id, targetId);
      if (type === 'task') await unlinkOpportunityTask(id, targetId);
      showToast(`Unlinked ${type}`, 'info');
      await loadOpportunity();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to unlink item';
      setError(msg);
      showToast(msg, 'error');
    }
  };

  const handleAddActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !actTitle.trim()) return;
    try {
      await createOpportunityActivity(id, {
        title: actTitle.trim(),
        description: actDesc.trim() || null,
      });
      showToast('Activity logged successfully', 'success');
      setActTitle('');
      setActDesc('');
      await loadOpportunity();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to log activity';
      setError(msg);
      showToast(msg, 'error');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-slate-400 gap-3">
        <div className="w-5 h-5 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
        <span className="text-sm font-medium">Loading opportunity workspace...</span>
      </div>
    );
  }

  if (error || !opportunity) {
    return (
      <div className="space-y-4">
        <button
          onClick={() => runViewTransition(() => { void navigate('/app/opportunities'); })}
          className="text-xs text-cyan-400 font-semibold flex items-center gap-1 hover:underline"
        >
          ← Back to Opportunities
        </button>
        <div className="bg-rose-50 border border-rose-200 p-4 rounded-2xl text-rose-700 text-sm font-semibold">
          {error || 'Opportunity not found.'}
        </div>
      </div>
    );
  }

  return (
    <div id="opportunity-detail-page" className="space-y-6 route-content-enter">
      {/* Back button & Actions Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={() => runViewTransition(() => { void navigate('/app/opportunities'); })}
          className="text-xs text-slate-500 font-semibold flex items-center gap-1 hover:text-slate-900 transition-colors cursor-pointer"
        >
          ← Back to Opportunities
        </button>
        <button
          onClick={handleExportBriefing}
          className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl border border-slate-300 scroll-box-lift flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-95"
          title="Copy full opportunity briefing to clipboard as Markdown"
        >
          📋 Copy Briefing
        </button>
      </div>

      {/* Header Card */}
      <div data-spotlight="true" className="bg-white border border-slate-200/90 p-4 sm:p-6 rounded-2xl sm:rounded-3xl space-y-4 shadow-xs scroll-box-lift">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200 uppercase">
                {opportunity.type.replace('_', ' ')}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                {opportunity.status}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight break-words">{opportunity.title}</h1>
            {opportunity.organizationName && (
              <p className="text-xs text-slate-500 font-medium">
                Organization: <span className="text-slate-900 font-semibold">{opportunity.organizationName}</span>
              </p>
            )}
          </div>

          {/* Quick Lifecycle Actions */}
          <div className="flex items-center gap-1.5 bg-slate-50 p-1.5 rounded-2xl border border-slate-200 overflow-x-auto custom-scrollbar flex-nowrap sm:flex-wrap">
            <button
              onClick={() => { void handleStatusTransition('apply'); }}
              className="px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 text-[11px] font-semibold transition-colors shrink-0"
            >
              Applied
            </button>
            <button
              onClick={() => { void handleStatusTransition('interview'); }}
              className="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 text-[11px] font-semibold transition-colors shrink-0"
            >
              Interview
            </button>
            <button
              onClick={() => { void handleStatusTransition('offer'); }}
              className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-[11px] font-semibold transition-colors shrink-0"
            >
              Offered
            </button>
            <button
              onClick={() => { void handleStatusTransition('accept'); }}
              className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-[11px] font-semibold transition-colors shrink-0"
            >
              Accepted
            </button>
            <button
              onClick={() => { void handleStatusTransition('complete'); }}
              className="px-3 py-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-800 border border-emerald-300 text-[11px] font-semibold transition-colors shrink-0"
            >
              Completed
            </button>
            <button
              onClick={() => { void handleStatusTransition('reject'); }}
              className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-[11px] font-semibold transition-colors shrink-0"
            >
              Rejected
            </button>
          </div>
        </div>

        {/* Opportunity Details Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-slate-100 text-xs stagger-children">
          <div>
            <span className="text-slate-500">Source:</span>
            <div className="font-semibold text-slate-900 mt-0.5">{opportunity.source}</div>
          </div>
          <div>
            <span className="text-slate-500">Value Estimate:</span>
            <div className="font-semibold text-emerald-600 mt-0.5">
              {opportunity.estimatedValue
                ? `${opportunity.currency} ${opportunity.estimatedValue.toLocaleString()}`
                : 'Unspecified'}
            </div>
          </div>
          <div>
            <span className="text-slate-500">Deadline:</span>
            <div className="font-semibold text-amber-700 mt-0.5">
              {opportunity.deadline ? opportunity.deadline.split('T')[0] : 'None'}
            </div>
          </div>
          <div>
            <span className="text-slate-500">Follow-up Date:</span>
            <div className="font-semibold text-purple-700 mt-0.5">
              {opportunity.followUpDate ? opportunity.followUpDate.split('T')[0] : 'None'}
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Linked Artifacts */}
        <div className="lg:col-span-2 space-y-6">
          {/* Linked Skills */}
          <div className="bg-white border border-slate-200/90 p-5 rounded-2xl space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <span>Relevant Skills</span>
                <span className="text-xs text-slate-500 font-normal">({opportunity.skills.length})</span>
              </h3>
              <button
                onClick={() => { void handleOpenLinker('skill'); }}
                className="text-xs text-blue-600 hover:underline font-semibold cursor-pointer"
              >
                + Link Skill
              </button>
            </div>

            {opportunity.skills.length === 0 ? (
              <p className="text-xs text-slate-500">No skills linked to this opportunity.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {opportunity.skills.map((s) => (
                  <span
                    key={s.id}
                    className="inline-flex items-center gap-2 px-3 py-1 bg-purple-50 border border-purple-200 text-purple-700 text-xs rounded-lg font-medium"
                  >
                    <span>{s.skill?.name || s.skillId}</span>
                    <button
                      onClick={() => { void handleUnlink('skill', s.skillId); }}
                      className="text-purple-500 hover:text-purple-800 text-xs font-bold"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Linked Projects */}
          <div className="bg-white border border-slate-200/90 p-5 rounded-2xl space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <span>Supporting Projects</span>
                <span className="text-xs text-slate-500 font-normal">({opportunity.projects.length})</span>
              </h3>
              <button
                onClick={() => { void handleOpenLinker('project'); }}
                className="text-xs text-blue-600 hover:underline font-semibold cursor-pointer"
              >
                + Link Project
              </button>
            </div>

            {opportunity.projects.length === 0 ? (
              <p className="text-xs text-slate-500">No projects linked to this opportunity.</p>
            ) : (
              <div className="space-y-2">
                {opportunity.projects.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  >
                    <span className="font-semibold text-slate-800">{p.project?.name || p.projectId}</span>
                    <button
                      onClick={() => { void handleUnlink('project', p.projectId); }}
                      className="text-slate-400 hover:text-rose-600 text-xs font-semibold"
                    >
                      Unlink
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Supporting Evidence */}
          <div className="bg-white border border-slate-200/90 p-5 rounded-2xl space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <span>Supporting Evidence</span>
                <span className="text-xs text-slate-500 font-normal">({opportunity.evidence.length})</span>
              </h3>
              <button
                onClick={() => { void handleOpenLinker('evidence'); }}
                className="text-xs text-blue-600 hover:underline font-semibold cursor-pointer"
              >
                + Link Evidence
              </button>
            </div>

            {opportunity.evidence.length === 0 ? (
              <p className="text-xs text-slate-500">No evidence attached to this opportunity.</p>
            ) : (
              <div className="space-y-2">
                {opportunity.evidence.map((e) => (
                  <div
                    key={e.id}
                    className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  >
                    <div>
                      <span className="font-semibold text-slate-800">{e.evidence?.title || e.evidenceId}</span>
                      <span className="ml-2 text-[10px] text-sky-600 font-medium">{e.evidence?.type}</span>
                    </div>
                    <button
                      onClick={() => { void handleUnlink('evidence', e.evidenceId); }}
                      className="text-slate-400 hover:text-rose-600 text-xs font-semibold"
                    >
                      Unlink
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Tasks */}
          <div className="bg-white border border-slate-200/90 p-5 rounded-2xl space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <span>Preparation & Action Tasks</span>
                <span className="text-xs text-slate-500 font-normal">({opportunity.tasks.length})</span>
              </h3>
              <button
                onClick={() => { void handleOpenLinker('task'); }}
                className="text-xs text-blue-600 hover:underline font-semibold cursor-pointer"
              >
                + Link Task
              </button>
            </div>

            {opportunity.tasks.length === 0 ? (
              <p className="text-xs text-slate-500">No preparation tasks linked to this opportunity.</p>
            ) : (
              <div className="space-y-2">
                {opportunity.tasks.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                  >
                    <div>
                      <span className="font-semibold text-slate-800">{t.task?.title || t.taskId}</span>
                      <span className="ml-2 text-[10px] text-slate-500">{t.task?.status}</span>
                    </div>
                    <button
                      onClick={() => { void handleUnlink('task', t.taskId); }}
                      className="text-slate-400 hover:text-rose-600 text-xs font-semibold"
                    >
                      Unlink
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Professional Timeline Log */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200/90 p-5 rounded-2xl space-y-4 shadow-xs">
            <h3 className="text-sm font-semibold text-slate-900">Professional Timeline Log</h3>

            <form onSubmit={(e) => { void handleAddActivity(e); }} className="space-y-3 text-xs">
              <input
                type="text"
                required
                placeholder="Log activity title (e.g. Sent follow-up email)"
                value={actTitle}
                onChange={(e) => setActTitle(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
              <textarea
                rows={2}
                placeholder="Notes or conversation details..."
                value={actDesc}
                onChange={(e) => setActDesc(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none"
              />
              <button
                type="submit"
                className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg transition-colors shadow-xs"
              >
                Log Activity
              </button>
            </form>

            <div className="space-y-3 pt-3 border-t border-slate-100">
              {opportunity.activities.length === 0 ? (
                <p className="text-xs text-slate-500">No activity logs recorded.</p>
              ) : (
                opportunity.activities.map((a) => (
                  <div key={a.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-800">{a.title}</span>
                      <span className="text-[10px] text-slate-400">{a.occurredAt.split('T')[0]}</span>
                    </div>
                    {a.description && <p className="text-slate-600 text-[11px]">{a.description}</p>}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Linker Modal */}
      {activeLinkType && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-lg animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900 capitalize">Link {activeLinkType}</h3>
              <button onClick={() => setActiveLinkType(null)} className="text-slate-400 hover:text-slate-600 font-bold">
                ✕
              </button>
            </div>

            <form onSubmit={(e) => { void handleLinkSubmit(e); }} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-800 font-bold mb-1.5 uppercase tracking-wide text-[10px]">
                  Select {activeLinkType} to Link *
                </label>
                {loadingCandidates ? (
                  <div className="py-4 text-center text-slate-500 font-semibold bg-slate-50 border border-slate-200 rounded-xl animate-pulse text-xs">
                    Loading {activeLinkType} candidate list...
                  </div>
                ) : (
                  <select
                    value={linkInputId}
                    onChange={(e) => setLinkInputId(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="" disabled>Choose {activeLinkType}...</option>
                    {activeLinkType === 'skill' &&
                      candidateSkills.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} (Level: {s.currentLevel})
                        </option>
                      ))}
                    {activeLinkType === 'project' &&
                      candidateProjects.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} [{p.priority}, {p.status}]
                        </option>
                      ))}
                    {activeLinkType === 'evidence' &&
                      candidateEvidence.map((e) => (
                        <option key={e.id} value={e.id}>
                          {e.title} [{e.type}]
                        </option>
                      ))}
                    {activeLinkType === 'task' &&
                      candidateTasks.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.title} [{t.priority}, {t.status}]
                        </option>
                      ))}
                  </select>
                )}

                <div className="mt-3 pt-2 border-t border-slate-100 space-y-1">
                  <label className="block text-slate-400 font-bold text-[10px] uppercase tracking-wider">
                    Or custom UUID:
                  </label>
                  <input
                    type="text"
                    placeholder={`Paste ${activeLinkType} ID...`}
                    value={linkInputId}
                    onChange={(e) => setLinkInputId(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-700 font-mono text-[11px] focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveLinkType(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg shadow-xs transition-colors"
                >
                  Confirm Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
