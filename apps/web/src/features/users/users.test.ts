import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  cleanupStaleSessions,
  createUser,
  deleteUser,
  fetchUserById,
  fetchUserSecurity,
  fetchUsers,
  resetUserPassword,
  revokeUserSessions,
  updateUser,
} from './api.js';
import { apiClient } from '../../lib/api-client.js';

vi.mock('../../lib/api-client.js', () => ({
  apiClient: vi.fn(),
}));

describe('Frontend Users Management API Client Test Suite', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetchUsers retrieves user directory with optional query params', async () => {
    const mockUsers = [
      { id: 'user-1', email: 'owner@kenenisa.com', role: 'OWNER', isActive: true },
    ];
    (apiClient as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({ users: mockUsers });

    const res = await fetchUsers();
    expect(apiClient).toHaveBeenCalledWith('/api/v1/users');
    expect(res).toEqual(mockUsers);

    await fetchUsers({ search: 'admin', role: 'ADMIN', status: 'ACTIVE' });
    expect(apiClient).toHaveBeenCalledWith(
      '/api/v1/users?search=admin&role=ADMIN&status=ACTIVE',
    );
  });

  it('fetchUserById retrieves single user account by id', async () => {
    const mockUser = { id: 'user-2', email: 'member@kenenisa.com', role: 'USER', isActive: true };
    (apiClient as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({ user: mockUser });

    const res = await fetchUserById('user-2');
    expect(apiClient).toHaveBeenCalledWith('/api/v1/users/user-2');
    expect(res).toEqual(mockUser);
  });

  it('fetchUserSecurity retrieves session count and recent audit events', async () => {
    const summary = {
      user: { id: 'user-2', email: 'member@kenenisa.com', role: 'USER', isActive: true },
      activeSessionCount: 2,
      recentAuditLogs: [],
    };
    (apiClient as unknown as ReturnType<typeof vi.fn>).mockResolvedValue(summary);

    const res = await fetchUserSecurity('user-2');
    expect(apiClient).toHaveBeenCalledWith('/api/v1/users/user-2/security', { skipCache: true });
    expect(res).toEqual(summary);
  });

  it('createUser provisions new account via POST /api/v1/users', async () => {
    const input = {
      email: 'new.user@kenenisa.com',
      password: 'StrongPassword#2026',
      firstName: 'New',
      lastName: 'User',
      role: 'USER' as const,
    };
    const created = { id: 'user-3', ...input, displayName: 'New User', isActive: true };
    (apiClient as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({ user: created });

    const res = await createUser(input);
    expect(apiClient).toHaveBeenCalledWith('/api/v1/users', {
      method: 'POST',
      body: JSON.stringify(input),
    });
    expect(res).toEqual(created);
  });

  it('updateUser patches role or status via PATCH /api/v1/users/:id', async () => {
    const updated = { id: 'user-2', role: 'ADMIN', isActive: false };
    (apiClient as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({ user: updated });

    const res = await updateUser('user-2', { role: 'ADMIN', isActive: false });
    expect(apiClient).toHaveBeenCalledWith('/api/v1/users/user-2', {
      method: 'PATCH',
      body: JSON.stringify({ role: 'ADMIN', isActive: false }),
    });
    expect(res).toEqual(updated);
  });

  it('revokeUserSessions & resetUserPassword trigger user security actions cleanly', async () => {
    (apiClient as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({ revokedCount: 3 });
    const revokeRes = await revokeUserSessions('user-2');
    expect(apiClient).toHaveBeenCalledWith('/api/v1/users/user-2/revoke-sessions', {
      method: 'POST',
    });
    expect(revokeRes).toEqual({ revokedCount: 3 });

    (apiClient as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({ passwordReset: true });
    const resetRes = await resetUserPassword('user-2', { newPassword: 'NewStrongPassword#2026!' });
    expect(apiClient).toHaveBeenCalledWith('/api/v1/users/user-2/reset-password', {
      method: 'POST',
      body: JSON.stringify({ newPassword: 'NewStrongPassword#2026!' }),
    });
    expect(resetRes).toEqual({ passwordReset: true });
  });

  it('cleanupStaleSessions & deleteUser invoke maintenance and deletion endpoints', async () => {
    (apiClient as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({ deletedCount: 5 });
    const purgeRes = await cleanupStaleSessions();
    expect(apiClient).toHaveBeenCalledWith('/api/v1/users/maintenance/cleanup-sessions', {
      method: 'POST',
    });
    expect(purgeRes).toEqual({ deletedCount: 5 });

    (apiClient as unknown as ReturnType<typeof vi.fn>).mockResolvedValue(null);
    await deleteUser('user-2');
    expect(apiClient).toHaveBeenCalledWith('/api/v1/users/user-2', {
      method: 'DELETE',
    });
  });
});
