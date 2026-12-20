import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  fetchUsers,
  fetchUserById,
  createUser,
  updateUser,
  deleteUser,
} from './api.js';
import { apiClient } from '../../lib/api-client.js';

vi.mock('../../lib/api-client.js', () => ({
  apiClient: vi.fn(),
}));

describe('Frontend Users Management API Client Test Suite', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetchUsers retrieves user directory from GET /api/v1/users', async () => {
    const mockUsers = [
      { id: 'user-1', email: 'owner@kenenisa.com', role: 'OWNER', isActive: true },
    ];
    (apiClient as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({ users: mockUsers });

    const res = await fetchUsers();
    expect(apiClient).toHaveBeenCalledWith('/api/v1/users');
    expect(res).toEqual(mockUsers);
  });

  it('fetchUserById retrieves single user account by id', async () => {
    const mockUser = { id: 'user-2', email: 'member@kenenisa.com', role: 'USER', isActive: true };
    (apiClient as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({ user: mockUser });

    const res = await fetchUserById('user-2');
    expect(apiClient).toHaveBeenCalledWith('/api/v1/users/user-2');
    expect(res).toEqual(mockUser);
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

  it('deleteUser removes user account via DELETE /api/v1/users/:id', async () => {
    (apiClient as unknown as ReturnType<typeof vi.fn>).mockResolvedValue(null);

    await deleteUser('user-2');
    expect(apiClient).toHaveBeenCalledWith('/api/v1/users/user-2', {
      method: 'DELETE',
    });
  });
});
