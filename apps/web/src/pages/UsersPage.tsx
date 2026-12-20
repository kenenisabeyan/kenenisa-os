import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  adminResetUserPasswordSchema,
  createUserSchema,
  PASSWORD_MIN_LENGTH,
  updateUserSchema,
  type CreateUserInput,
  type PublicUserDto,
  type UserRole,
  type UserSecuritySummaryDto,
} from '@kenenisa-os/shared';
import { useAuth } from '../features/auth/useAuth.js';
import {
  cleanupStaleSessions,
  createUser,
  deleteUser,
  fetchUserSecurity,
  fetchUsers,
  resetUserPassword,
  revokeUserSessions,
  updateUser,
} from '../features/users/api.js';
import { PageAiCopilot } from '../components/ai/PageAiCopilot.js';
import { PageHeader } from '../components/layout/PageHeader.js';
import { UserAvatar } from '../components/common/BrandAvatar.js';
import { ErrorStateCard, LoadingSkeleton } from '../components/ui/StateCard.js';
import { useToast } from '../components/ui/Toast.js';
import { getCachedApiData, isApiError } from '../lib/api-client.js';
import { formatDate } from '../lib/dateTime.js';
import { runViewTransition } from '../lib/viewTransitions.js';

type UsersViewMode = 'table' | 'grid';

const ROLE_STYLES: Record<UserRole, string> = {
  OWNER: 'bg-purple-50 text-purple-700 border-purple-200',
  ADMIN: 'bg-blue-50 text-blue-700 border-blue-200',
  USER: 'bg-slate-100 text-slate-700 border-slate-200',
};

const ROLE_DESCRIPTIONS: Record<UserRole, string> = {
  OWNER: 'Full tenant authority across all execution domains, security settings, and RBAC provisioning.',
  ADMIN: 'Administrative control over system users, provisioning, and access state management.',
  USER: 'Standard isolated workspace tenant scoped strictly to personal domains and schedules.',
};

function getInitials(usr: Pick<PublicUserDto, 'firstName' | 'lastName' | 'displayName'>): string {
  const first = usr.firstName?.[0] || usr.displayName?.[0] || 'U';
  const last = usr.lastName?.[0] || '';
  return `${first}${last}`.toUpperCase();
}

export const UsersPage: React.FC = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const isOwner = user?.role === 'OWNER';
  const isOwnerOrAdmin = isOwner || user?.role === 'ADMIN';
  const canManageAccount = (target: PublicUserDto) => isOwner || target.role !== 'OWNER';

  const [users, setUsers] = useState<PublicUserDto[]>(
    () => getCachedApiData<{ users: PublicUserDto[] }>('/api/v1/users')?.users || [],
  );
  const [loading, setLoading] = useState<boolean>(
    () => isOwnerOrAdmin && !getCachedApiData<{ users: PublicUserDto[] }>('/api/v1/users'),
  );
  const [error, setError] = useState<string | null>(null);

  const [viewMode, setViewMode] = useState<UsersViewMode>(() => {
    const saved = localStorage.getItem('kenenisa_users_view');
    return saved === 'grid' ? 'grid' : 'table';
  });

  const handleSetViewMode = (mode: UsersViewMode) => {
    localStorage.setItem('kenenisa_users_view', mode);
    runViewTransition(() => setViewMode(mode));
  };

  // Search & Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'ALL' | UserRole>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'INACTIVE'>('ALL');

  // Provision User Modal state
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newFirstName, setNewFirstName] = useState('');
  const [newLastName, setNewLastName] = useState('');
  const [newDisplayName, setNewDisplayName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [newRole, setNewRole] = useState<UserRole>('USER');
  const [isCreating, setIsCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [createFieldErrors, setCreateFieldErrors] = useState<{
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
  }>({});

  // Inspect User Modal state
  const [inspectedUser, setInspectedUser] = useState<PublicUserDto | null>(null);
  const [inspectedSecurity, setInspectedSecurity] = useState<UserSecuritySummaryDto | null>(null);
  const [isInspectLoading, setIsInspectLoading] = useState(false);
  const [isRevokingUserSessions, setIsRevokingUserSessions] = useState(false);

  // Admin Password Reset Modal state
  const [resettingUser, setResettingUser] = useState<PublicUserDto | null>(null);
  const [resetPasswordValue, setResetPasswordValue] = useState('');
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [resetPasswordError, setResetPasswordError] = useState<string | null>(null);
  const [isResettingPassword, setIsResettingPassword] = useState(false);

  // Session Hygiene Maintenance state
  const [isCleaningSessions, setIsCleaningSessions] = useState(false);

  // Edit User Modal state
  const [editingUser, setEditingUser] = useState<PublicUserDto | null>(null);
  const [editFirstName, setEditFirstName] = useState('');
  const [editLastName, setEditLastName] = useState('');
  const [editDisplayName, setEditDisplayName] = useState('');
  const [editRole, setEditRole] = useState<UserRole>('USER');
  const [editIsActive, setEditIsActive] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  // Delete Confirmation Modal state
  const [deletingUser, setDeletingUser] = useState<PublicUserDto | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadUsers = useCallback(async () => {
    if (!isOwnerOrAdmin) return;
    if (users.length === 0) {
      setLoading(true);
    }
    setError(null);
    try {
      const list = await fetchUsers();
      setUsers(list);
    } catch (err: unknown) {
      const message = isApiError(err) ? err.message : 'Failed to load system users directory.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [isOwnerOrAdmin, users.length]);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  const metrics = useMemo(() => {
    const total = users.length;
    const active = users.filter((u) => u.isActive).length;
    const privileged = users.filter((u) => u.role === 'OWNER' || u.role === 'ADMIN').length;
    const suspended = total - active;
    return { total, active, privileged, suspended };
  }, [users]);

  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return users.filter((u) => {
      const matchesQuery =
        !query ||
        u.displayName.toLowerCase().includes(query) ||
        u.firstName.toLowerCase().includes(query) ||
        u.lastName.toLowerCase().includes(query) ||
        u.email.toLowerCase().includes(query) ||
        u.role.toLowerCase().includes(query);

      const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
      const matchesStatus =
        statusFilter === 'ALL' ||
        (statusFilter === 'ACTIVE' && u.isActive) ||
        (statusFilter === 'INACTIVE' && !u.isActive);

      return matchesQuery && matchesRole && matchesStatus;
    });
  }, [users, searchQuery, roleFilter, statusFilter]);

  const filterTransitionKey = `${viewMode}:${roleFilter}:${statusFilter}:${searchQuery}`;

  const resetCreateForm = () => {
    setNewFirstName('');
    setNewLastName('');
    setNewDisplayName('');
    setNewEmail('');
    setNewPassword('');
    setShowNewPassword(false);
    setNewRole('USER');
    setCreateError(null);
    setCreateFieldErrors({});
  };

  const handleOpenInspect = async (usr: PublicUserDto) => {
    setInspectedUser(usr);
    setInspectedSecurity(null);
    setIsInspectLoading(true);
    try {
      const summary = await fetchUserSecurity(usr.id);
      setInspectedUser(summary.user);
      setInspectedSecurity(summary);
    } catch {
      // Keep optimistic row payload if security summary fetch fails transiently
    } finally {
      setIsInspectLoading(false);
    }
  };

  const handleCleanupSessions = async () => {
    setIsCleaningSessions(true);
    try {
      const res = await cleanupStaleSessions();
      showToast(`Maintenance complete: purged ${res.deletedCount} expired/revoked session(s)`, 'success');
      if (inspectedUser) {
        void handleOpenInspect(inspectedUser);
      }
    } catch (err: unknown) {
      showToast(isApiError(err) ? err.message : 'Failed to purge stale sessions', 'error');
    } finally {
      setIsCleaningSessions(false);
    }
  };

  const handleRevokeAllUserSessions = async (targetUser: PublicUserDto) => {
    setIsRevokingUserSessions(true);
    try {
      const res = await revokeUserSessions(targetUser.id);
      showToast(`Force signed out ${targetUser.displayName} (${res.revokedCount} session(s) revoked)`, 'info');
      void handleOpenInspect(targetUser);
    } catch (err: unknown) {
      showToast(isApiError(err) ? err.message : 'Failed to revoke user sessions', 'error');
    } finally {
      setIsRevokingUserSessions(false);
    }
  };

  const handleOpenResetPassword = (targetUser: PublicUserDto) => {
    setResettingUser(targetUser);
    setResetPasswordValue('');
    setShowResetPassword(false);
    setResetPasswordError(null);
  };

  const handleResetPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resettingUser) return;
    setResetPasswordError(null);

    const validation = adminResetUserPasswordSchema.safeParse({
      newPassword: resetPasswordValue,
    });
    if (!validation.success) {
      setResetPasswordError(validation.error.errors[0]?.message || 'Password validation failed');
      return;
    }

    setIsResettingPassword(true);
    try {
      await resetUserPassword(resettingUser.id, validation.data);
      showToast(`Password reset for ${resettingUser.displayName}; all active sessions revoked`, 'success');
      const target = resettingUser;
      setResettingUser(null);
      if (inspectedUser?.id === target.id) {
        void handleOpenInspect(target);
      }
    } catch (err: unknown) {
      const message = isApiError(err)
        ? err.message
        : err instanceof Error
        ? err.message
        : 'Failed to reset user password.';
      setResetPasswordError(message);
      showToast(message, 'error');
    } finally {
      setIsResettingPassword(false);
    }
  };

  const handleOpenEdit = (usr: PublicUserDto) => {
    setEditingUser(usr);
    setEditFirstName(usr.firstName);
    setEditLastName(usr.lastName);
    setEditDisplayName(usr.displayName);
    setEditRole(usr.role);
    setEditIsActive(usr.isActive);
    setEditError(null);
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreateError(null);
    setCreateFieldErrors({});

    const payload: CreateUserInput = {
      firstName: newFirstName,
      lastName: newLastName,
      displayName: newDisplayName.trim() || undefined,
      email: newEmail,
      password: newPassword,
      role: newRole,
    };

    const validation = createUserSchema.safeParse(payload);
    if (!validation.success) {
      const formatted = validation.error.format();
      setCreateFieldErrors({
        firstName: formatted.firstName?._errors[0],
        lastName: formatted.lastName?._errors[0],
        email: formatted.email?._errors[0],
        password: formatted.password?._errors[0],
      });
      return;
    }

    setIsCreating(true);
    try {
      const created = await createUser(validation.data);
      setUsers((prev) => [created, ...prev]);
      showToast(`Provisioned account for ${created.displayName}`, 'success');
      setIsCreateOpen(false);
      resetCreateForm();
      void loadUsers();
    } catch (err: unknown) {
      const message = isApiError(err)
        ? err.message
        : err instanceof Error
        ? err.message
        : 'Failed to provision user account.';
      setCreateError(message);
      showToast(message, 'error');
    } finally {
      setIsCreating(false);
    }
  };

  const handleUpdateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    setEditError(null);

    const payload = {
      firstName: editFirstName.trim(),
      lastName: editLastName.trim(),
      displayName: editDisplayName.trim() || `${editFirstName.trim()} ${editLastName.trim()}`,
      role: editRole,
      isActive: editingUser.id === user?.id ? editingUser.isActive : editIsActive,
    };

    const validation = updateUserSchema.safeParse(payload);
    if (!validation.success) {
      setEditError('Please fill in valid first and last names.');
      return;
    }

    setIsUpdating(true);
    try {
      const updated = await updateUser(editingUser.id, validation.data);
      setUsers((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      if (inspectedUser?.id === updated.id) {
        setInspectedUser(updated);
      }
      showToast(`Updated ${updated.displayName}`, 'success');
      setEditingUser(null);
      void loadUsers();
    } catch (err: unknown) {
      const message = isApiError(err)
        ? err.message
        : err instanceof Error
        ? err.message
        : 'Failed to update user account.';
      setEditError(message);
      showToast(message, 'error');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleToggleStatus = async (targetUser: PublicUserDto) => {
    if (targetUser.id === user?.id) return;
    try {
      const updated = await updateUser(targetUser.id, { isActive: !targetUser.isActive });
      setUsers((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      if (inspectedUser?.id === updated.id) {
        setInspectedUser(updated);
      }
      showToast(
        `${updated.displayName} ${updated.isActive ? 'activated' : 'suspended (sessions revoked)'}`,
        'info',
      );
      void loadUsers();
    } catch (err: unknown) {
      showToast(
        isApiError(err) ? err.message : 'Failed to update user status',
        'error',
      );
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingUser || deletingUser.id === user?.id) return;
    setIsDeleting(true);
    try {
      await deleteUser(deletingUser.id);
      setUsers((prev) => prev.filter((item) => item.id !== deletingUser.id));
      if (inspectedUser?.id === deletingUser.id) {
        setInspectedUser(null);
      }
      showToast(`Removed account ${deletingUser.displayName}`, 'info');
      setDeletingUser(null);
      void loadUsers();
    } catch (err: unknown) {
      showToast(isApiError(err) ? err.message : 'Failed to delete user account', 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  if (!isOwnerOrAdmin) {
    return (
      <div className="space-y-6 route-content-enter max-w-3xl mx-auto">
        <PageHeader
          title="Users & Access Control"
          description="Role-based directory for provisioning and managing authenticated accounts."
          breadcrumbs={[{ label: 'Account' }, { label: 'Users' }]}
        />
        <ErrorStateCard
          title="Owner or Admin Access Required"
          message="Your current account role does not have permission to view or provision system user accounts."
          onRetry={() => runViewTransition(() => navigate('/app/dashboard'))}
        />
      </div>
    );
  }

  return (
    <div id="users-directory-page" className="space-y-6 route-content-enter">
      <PageHeader
        title="Users & Access Control"
        description="Independent RBAC directory for provisioning team accounts, managing roles, inspecting user state, and controlling active access."
        breadcrumbs={[{ label: 'Account' }, { label: 'Users' }]}
        actions={
          <div className="flex items-center gap-2.5 flex-wrap">
            {/* View Mode Toggle */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-2xs">
              <button
                type="button"
                onClick={() => handleSetViewMode('table')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold scroll-surface-transition cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-white text-blue-700 shadow-2xs border border-blue-200/80 font-black'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                Directory Table
              </button>
              <button
                type="button"
                onClick={() => handleSetViewMode('grid')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold scroll-surface-transition cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white text-blue-700 shadow-2xs border border-blue-200/80 font-black'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                Card Grid
              </button>
            </div>

            <button
              type="button"
              onClick={() => void handleCleanupSessions()}
              disabled={isCleaningSessions}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200 scroll-surface-transition disabled:opacity-50 cursor-pointer"
              title="Purge expired and revoked session records from PostgreSQL"
            >
              {isCleaningSessions ? 'Cleaning...' : 'Purge Stale Sessions'}
            </button>

            <button
              type="button"
              id="open-provision-user-btn"
              onClick={() => {
                resetCreateForm();
                setIsCreateOpen(true);
              }}
              className="btn-sheen px-4 py-2 rounded-xl bg-[#FE721D] hover:bg-[#e56315] text-white font-bold text-xs shadow-md shadow-orange-500/20 scroll-box-lift flex items-center gap-1.5 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
              <span>Provision User</span>
            </button>
          </div>
        }
      />

      <PageAiCopilot pageType="users" />

      {/* KPI Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 stagger-children">
        <div
          data-spotlight="true"
          className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-xs scroll-box-lift"
        >
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
            Total Accounts
          </span>
          <span className="text-2xl font-extrabold text-slate-900 font-mono mt-1 block">
            {metrics.total}
          </span>
          <span className="text-[11px] text-slate-500 font-medium">Registered identities</span>
        </div>

        <div
          data-spotlight="true"
          className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-xs scroll-box-lift"
        >
          <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 block">
            Active Access
          </span>
          <span className="text-2xl font-extrabold text-emerald-600 font-mono mt-1 block">
            {metrics.active}
          </span>
          <span className="text-[11px] text-slate-500 font-medium">Permitted to authenticate</span>
        </div>

        <div
          data-spotlight="true"
          className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-xs scroll-box-lift"
        >
          <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 block">
            Owner &amp; Admin Seats
          </span>
          <span className="text-2xl font-extrabold text-blue-600 font-mono mt-1 block">
            {metrics.privileged}
          </span>
          <span className="text-[11px] text-slate-500 font-medium">RBAC administrative tier</span>
        </div>

        <div
          data-spotlight="true"
          className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-xs scroll-box-lift"
        >
          <span className="text-[10px] font-black uppercase tracking-wider text-rose-500 block">
            Suspended
          </span>
          <span className="text-2xl font-extrabold text-rose-600 font-mono mt-1 block">
            {metrics.suspended}
          </span>
          <span className="text-[11px] text-slate-500 font-medium">Sessions revoked cleanly</span>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 sm:p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <svg
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email, or role..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            {(['ALL', 'OWNER', 'ADMIN', 'USER'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => runViewTransition(() => setRoleFilter(r))}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold scroll-surface-transition cursor-pointer ${
                  roleFilter === r
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {r === 'ALL' ? 'All Roles' : r}
              </button>
            ))}
          </div>

          <select
            value={statusFilter}
            onChange={(e) =>
              runViewTransition(() => setStatusFilter(e.target.value as 'ALL' | 'ACTIVE' | 'INACTIVE'))
            }
            aria-label="Filter users by status"
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 cursor-pointer hover:border-slate-300"
          >
            <option value="ALL">All Statuses</option>
            <option value="ACTIVE">Active Only</option>
            <option value="INACTIVE">Suspended Only</option>
          </select>

          <button
            type="button"
            onClick={() => void loadUsers()}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold scroll-surface-transition cursor-pointer"
            title="Refresh directory"
          >
            ↻ Refresh
          </button>
        </div>
      </div>

      {/* Main Content Body */}
      {loading ? (
        <LoadingSkeleton rows={4} height="h-16" />
      ) : error ? (
        <ErrorStateCard title="Unable to load users" message={error} onRetry={() => void loadUsers()} />
      ) : filteredUsers.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center space-y-2 shadow-xs">
          <p className="text-sm font-bold text-slate-800">No user accounts matched your filters</p>
          <p className="text-xs text-slate-500">
            Adjust search or filter criteria, or provision a new user account.
          </p>
        </div>
      ) : viewMode === 'table' ? (
        <div className="bg-white border border-slate-200/90 rounded-2xl shadow-xs overflow-hidden">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse text-xs table-smooth-rows">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-500 uppercase text-[10px] tracking-wider font-extrabold">
                  <th className="py-3.5 px-4">User</th>
                  <th className="py-3.5 px-4">Email</th>
                  <th className="py-3.5 px-4">Role</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Created</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody key={filterTransitionKey} className="divide-y divide-slate-100 tab-panel-enter">
                {filteredUsers.map((usr) => {
                  const isSelf = usr.id === user?.id;
                  const canManage = canManageAccount(usr);
                  return (
                    <tr key={usr.id} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <UserAvatar
                            user={usr}
                            initials={getInitials(usr)}
                            sizeClassName="w-8 h-8"
                            pixelSize={32}
                            fallbackClassName="rounded-full bg-gradient-to-tr from-[#20B5D6] to-[#3B82F6] text-white font-black text-xs flex items-center justify-center shadow-2xs"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-slate-900 truncate">{usr.displayName}</span>
                              {isSelf && (
                                <span className="px-1.5 py-0.5 rounded bg-cyan-50 text-cyan-700 border border-cyan-200 text-[9px] font-black uppercase">
                                  You
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-slate-500 font-medium">
                              {usr.firstName} {usr.lastName}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-slate-700">{usr.email}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase border ${ROLE_STYLES[usr.role]}`}
                        >
                          {usr.role}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        {usr.isActive ? (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 text-[11px]">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            Active
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-rose-600 text-[11px]">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                            Suspended
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px] text-slate-500">
                        {formatDate(usr.createdAt)}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => void handleOpenInspect(usr)}
                            className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 scroll-surface-transition cursor-pointer"
                          >
                            Inspect
                          </button>
                          {canManage ? (
                            <>
                              <button
                                type="button"
                                onClick={() => handleOpenEdit(usr)}
                                className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 scroll-surface-transition cursor-pointer"
                              >
                                Edit
                              </button>
                              {!isSelf && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => void handleToggleStatus(usr)}
                                    className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 scroll-surface-transition cursor-pointer"
                                  >
                                    {usr.isActive ? 'Suspend' : 'Activate'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setDeletingUser(usr)}
                                    className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 scroll-surface-transition cursor-pointer"
                                  >
                                    Delete
                                  </button>
                                </>
                              )}
                            </>
                          ) : (
                            <span className="px-2 py-1 text-[10px] font-bold rounded-lg bg-purple-50 text-purple-700 border border-purple-200">
                              Owner Protected
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div
          key={filterTransitionKey}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 tab-panel-enter stagger-children"
        >
          {filteredUsers.map((usr) => {
            const isSelf = usr.id === user?.id;
            const canManage = canManageAccount(usr);
            return (
              <div
                key={usr.id}
                data-spotlight="true"
                className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs scroll-box-lift hover:-translate-y-0.5 hover:border-blue-200 conic-beam-ring flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <UserAvatar
                        user={usr}
                        initials={getInitials(usr)}
                        sizeClassName="w-10 h-10"
                        pixelSize={40}
                        fallbackClassName="rounded-full bg-gradient-to-tr from-[#20B5D6] to-[#3B82F6] text-white font-black text-sm flex items-center justify-center shadow-xs"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-bold text-slate-900 text-sm truncate">
                            {usr.displayName}
                          </h3>
                          {isSelf && (
                            <span className="px-1.5 py-0.5 rounded bg-cyan-50 text-cyan-700 border border-cyan-200 text-[9px] font-black uppercase shrink-0">
                              You
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 truncate">{usr.email}</p>
                      </div>
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase border shrink-0 ${ROLE_STYLES[usr.role]}`}
                    >
                      {usr.role}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] bg-slate-50 rounded-xl px-3 py-2 border border-slate-200/80">
                    <span className="font-semibold text-slate-600">
                      Joined {formatDate(usr.createdAt)}
                    </span>
                    {usr.isActive ? (
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-bold text-rose-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                        Suspended
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => void handleOpenInspect(usr)}
                    className="px-2.5 py-1.5 text-[11px] font-bold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 scroll-surface-transition cursor-pointer"
                  >
                    Inspect
                  </button>
                  <div className="flex items-center gap-1.5">
                    {canManage ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(usr)}
                          className="px-2.5 py-1.5 text-[11px] font-bold rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 scroll-surface-transition cursor-pointer"
                        >
                          Edit
                        </button>
                        {!isSelf && (
                          <>
                            <button
                              type="button"
                              onClick={() => void handleToggleStatus(usr)}
                              className="px-2.5 py-1.5 text-[11px] font-bold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 scroll-surface-transition cursor-pointer"
                            >
                              {usr.isActive ? 'Suspend' : 'Activate'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeletingUser(usr)}
                              className="px-2.5 py-1.5 text-[11px] font-bold rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 scroll-surface-transition cursor-pointer"
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </>
                    ) : (
                      <span className="px-2 py-1 text-[10px] font-bold rounded-lg bg-purple-50 text-purple-700 border border-purple-200">
                        Owner Protected
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Inspect User Drawer */}
      {inspectedUser && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex justify-end animate-fade-in">
          <div className="bg-white max-w-md w-full h-full p-6 shadow-2xl overflow-y-auto custom-scrollbar space-y-6 animate-in slide-in-from-right duration-200">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3 min-w-0">
                <UserAvatar
                  user={inspectedUser}
                  initials={getInitials(inspectedUser)}
                  sizeClassName="w-12 h-12"
                  pixelSize={48}
                  fallbackClassName="rounded-2xl bg-gradient-to-tr from-[#20B5D6] to-[#3B82F6] text-white font-black text-base flex items-center justify-center shadow-md"
                />
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-slate-900 truncate">
                    {inspectedUser.displayName}
                  </h3>
                  <p className="text-xs text-slate-500 truncate">{inspectedUser.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInspectedUser(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label="Close account inspector"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {isInspectLoading && (
              <p className="text-xs text-blue-600 font-semibold">Refreshing authoritative user record...</p>
            )}

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-semibold">Assigned Role</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase border ${ROLE_STYLES[inspectedUser.role]}`}
                  >
                    {inspectedUser.role}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {ROLE_DESCRIPTIONS[inspectedUser.role]}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">First Name</span>
                  <span className="font-bold text-slate-900 mt-0.5 block">{inspectedUser.firstName}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Last Name</span>
                  <span className="font-bold text-slate-900 mt-0.5 block">{inspectedUser.lastName}</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 font-mono text-[11px]">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-400">User ID</span>
                  <span className="text-slate-800 truncate">{inspectedUser.id}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-400">Created</span>
                  <span className="text-slate-800">{formatDate(inspectedUser.createdAt)}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-400">Updated</span>
                  <span className="text-slate-800">{formatDate(inspectedUser.updatedAt)}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-400">Active Sessions</span>
                  <span className="text-blue-700 font-bold">
                    {inspectedSecurity ? inspectedSecurity.activeSessionCount : '—'}
                  </span>
                </div>
              </div>

              {inspectedSecurity && inspectedSecurity.recentAuditLogs.length > 0 && (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
                    Recent Security Audit Trail
                  </span>
                  <div className="space-y-1.5 max-h-40 overflow-y-auto custom-scrollbar">
                    {inspectedSecurity.recentAuditLogs.map((log) => (
                      <div
                        key={log.id}
                        className="flex items-center justify-between gap-2 bg-white px-2.5 py-1.5 rounded-lg border border-slate-200/80 text-[11px]"
                      >
                        <span className="font-mono font-bold text-slate-800 truncate">{log.action}</span>
                        <span className="text-slate-400 font-mono shrink-0">
                          {formatDate(log.createdAt)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {canManageAccount(inspectedUser) ? (
              <div className="pt-4 border-t border-slate-100 space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(inspectedUser)}
                    className="flex-1 py-2 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs scroll-box-lift cursor-pointer"
                  >
                    Edit Profile &amp; Role
                  </button>
                  {inspectedUser.id !== user?.id && (
                    <button
                      type="button"
                      onClick={() => void handleToggleStatus(inspectedUser)}
                      className="py-2 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs scroll-surface-transition cursor-pointer"
                    >
                      {inspectedUser.isActive ? 'Suspend' : 'Activate'}
                    </button>
                  )}
                </div>

                {inspectedUser.id !== user?.id && (
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() => handleOpenResetPassword(inspectedUser)}
                      className="flex-1 py-2 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold text-xs scroll-surface-transition cursor-pointer"
                    >
                      Reset Password
                    </button>
                    <button
                      type="button"
                      disabled={isRevokingUserSessions}
                      onClick={() => void handleRevokeAllUserSessions(inspectedUser)}
                      className="flex-1 py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs scroll-surface-transition disabled:opacity-50 cursor-pointer"
                    >
                      {isRevokingUserSessions ? 'Revoking...' : 'Force Sign Out'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="pt-4 border-t border-slate-100 text-[11px] font-semibold text-purple-700 bg-purple-50 border border-purple-200 rounded-xl p-3">
                Owner Protected: Only an authenticated Owner account may modify, reset credentials for, or revoke sessions on this account.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Provision New User Modal */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 w-full max-w-md shadow-2xl relative animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-5">
              <div>
                <h3 className="text-base font-bold text-slate-900">Provision New User Account</h3>
                <p className="text-xs text-slate-500">
                  Atomically provisions account &amp; default operating settings
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCreateOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label="Close provision modal"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {createError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium">
                {createError}
              </div>
            )}

            <form onSubmit={(e) => void handleCreateSubmit(e)} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={newFirstName}
                    onChange={(e) => setNewFirstName(e.target.value)}
                    placeholder="First Name"
                    disabled={isCreating}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {createFieldErrors.firstName && (
                    <p className="text-rose-600 text-[10px] mt-0.5">{createFieldErrors.firstName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={newLastName}
                    onChange={(e) => setNewLastName(e.target.value)}
                    placeholder="Last Name"
                    disabled={isCreating}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {createFieldErrors.lastName && (
                    <p className="text-rose-600 text-[10px] mt-0.5">{createFieldErrors.lastName}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Display Name (Optional)
                </label>
                <input
                  type="text"
                  value={newDisplayName}
                  onChange={(e) => setNewDisplayName(e.target.value)}
                  placeholder="Defaults to First + Last Name"
                  disabled={isCreating}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="user@domain.com"
                  disabled={isCreating}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {createFieldErrors.email && (
                  <p className="text-rose-600 text-[10px] mt-0.5">{createFieldErrors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Initial Password
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder={`Min. ${PASSWORD_MIN_LENGTH} characters`}
                    disabled={isCreating}
                    className="w-full px-3 py-2 pr-14 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword((prev) => !prev)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-500 hover:text-slate-800 px-1.5 py-0.5 rounded bg-slate-200/70 cursor-pointer"
                  >
                    {showNewPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                {createFieldErrors.password && (
                  <p className="text-rose-600 text-[10px] mt-0.5">{createFieldErrors.password}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  System Role
                </label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value as UserRole)}
                  disabled={isCreating}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="USER">USER (Standard Access)</option>
                  <option value="ADMIN">ADMIN (Administrative Access)</option>
                  {isOwner && <option value="OWNER">OWNER (Full System Privilege)</option>}
                </select>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  disabled={isCreating}
                  className="py-2 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreating}
                  className="btn-sheen py-2 px-5 bg-[#FE721D] hover:bg-[#e56315] text-white font-bold rounded-xl text-xs shadow-md shadow-orange-500/20 scroll-box-lift flex items-center gap-2 cursor-pointer"
                >
                  {isCreating ? 'Creating...' : 'Create User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md bg-white border border-slate-200/80 rounded-2xl shadow-2xl p-6 text-slate-900 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0">
                  {getInitials(editingUser)}
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900 text-base">Edit User Account</h3>
                  <p className="text-xs text-slate-500 truncate">{editingUser.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label="Close edit modal"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {editError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium">
                {editError}
              </div>
            )}

            <form onSubmit={(e) => void handleUpdateSubmit(e)} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={editFirstName}
                    onChange={(e) => setEditFirstName(e.target.value)}
                    required
                    disabled={isUpdating}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={editLastName}
                    onChange={(e) => setEditLastName(e.target.value)}
                    required
                    disabled={isUpdating}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Display Name
                </label>
                <input
                  type="text"
                  value={editDisplayName}
                  onChange={(e) => setEditDisplayName(e.target.value)}
                  required
                  disabled={isUpdating}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  System Role
                </label>
                <select
                  value={editRole}
                  onChange={(e) => setEditRole(e.target.value as UserRole)}
                  disabled={isUpdating || editingUser.id === user?.id}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                >
                  <option value="USER">USER (Standard Access)</option>
                  <option value="ADMIN">ADMIN (Administrative Access)</option>
                  {isOwner && <option value="OWNER">OWNER (Full System Privilege)</option>}
                </select>
                {editingUser.id === user?.id && (
                  <p className="text-[11px] text-amber-600 mt-1">
                    Active session protection: you cannot modify your own role.
                  </p>
                )}
              </div>

              {editingUser.id !== user?.id && (
                <label className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer">
                  <span className="text-xs font-bold text-slate-700">Account Active Access</span>
                  <input
                    type="checkbox"
                    checked={editIsActive}
                    onChange={(e) => setEditIsActive(e.target.checked)}
                    disabled={isUpdating}
                    className="h-4 w-4 accent-blue-600 cursor-pointer"
                  />
                </label>
              )}

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  disabled={isUpdating}
                  className="py-2 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="btn-sheen py-2 px-5 bg-[#20B5D6] hover:bg-[#1aa3c2] text-white font-bold rounded-xl text-xs shadow-md shadow-cyan-500/20 scroll-box-lift cursor-pointer"
                >
                  {isUpdating ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md bg-white border border-rose-200 rounded-2xl shadow-2xl p-6 space-y-4 animate-in zoom-in-95 duration-200">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900">Delete User Account</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Are you sure you want to permanently remove <strong>{deletingUser.displayName}</strong> (
                <span className="font-mono">{deletingUser.email}</span>)? All active device sessions will be revoked immediately.
              </p>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeletingUser(null)}
                disabled={isDeleting}
                className="py-2 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleConfirmDelete()}
                disabled={isDeleting}
                className="py-2 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm cursor-pointer"
              >
                {isDeleting ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admin Password Reset Modal */}
      {resettingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md bg-white border border-slate-200/90 rounded-2xl shadow-2xl p-6 space-y-4 animate-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">Reset User Password</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Sets a new Argon2id password for <strong>{resettingUser.displayName}</strong> and invalidates all active device sessions.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setResettingUser(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label="Close reset password modal"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {resetPasswordError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium">
                {resetPasswordError}
              </div>
            )}

            <form onSubmit={(e) => void handleResetPasswordSubmit(e)} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={showResetPassword ? 'text' : 'password'}
                    value={resetPasswordValue}
                    onChange={(e) => setResetPasswordValue(e.target.value)}
                    placeholder={`Min. ${PASSWORD_MIN_LENGTH} characters`}
                    disabled={isResettingPassword}
                    className="w-full px-3 py-2 pr-14 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowResetPassword((prev) => !prev)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-500 hover:text-slate-800 px-1.5 py-0.5 rounded bg-slate-200/70 cursor-pointer"
                  >
                    {showResetPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setResettingUser(null)}
                  disabled={isResettingPassword}
                  className="py-2 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isResettingPassword}
                  className="btn-sheen py-2 px-4 rounded-xl bg-[#FE721D] hover:bg-[#e56315] text-white font-bold text-xs shadow-sm cursor-pointer"
                >
                  {isResettingPassword ? 'Resetting...' : 'Reset & Revoke Sessions'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
