import { apiClient } from '../../lib/api-client.js';
import type {
  AdminResetUserPasswordInput,
  CreateUserInput,
  PublicUserDto,
  UpdateUserInput,
  UserSecuritySummaryDto,
  UsersQueryInput,
} from '@kenenisa-os/shared';

export async function fetchUsers(query: UsersQueryInput = {}): Promise<PublicUserDto[]> {
  const params = new URLSearchParams();
  if (query.search) params.append('search', query.search);
  if (query.role) params.append('role', query.role);
  if (query.status) params.append('status', query.status);

  const suffix = params.toString() ? `?${params.toString()}` : '';
  const data = await apiClient<{ users: PublicUserDto[] }>(`/api/v1/users${suffix}`);
  return data.users;
}

export async function fetchUserById(id: string): Promise<PublicUserDto> {
  const data = await apiClient<{ user: PublicUserDto }>(`/api/v1/users/${id}`);
  return data.user;
}

export async function fetchUserSecurity(id: string): Promise<UserSecuritySummaryDto> {
  return apiClient<UserSecuritySummaryDto>(`/api/v1/users/${id}/security`, { skipCache: true });
}

export async function createUser(input: CreateUserInput): Promise<PublicUserDto> {
  const data = await apiClient<{ user: PublicUserDto }>('/api/v1/users', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  return data.user;
}

export async function updateUser(id: string, input: UpdateUserInput): Promise<PublicUserDto> {
  const data = await apiClient<{ user: PublicUserDto }>(`/api/v1/users/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
  return data.user;
}

export async function revokeUserSessions(id: string): Promise<{ revokedCount: number }> {
  return apiClient<{ revokedCount: number }>(`/api/v1/users/${id}/revoke-sessions`, {
    method: 'POST',
  });
}

export async function resetUserPassword(
  id: string,
  input: AdminResetUserPasswordInput,
): Promise<{ passwordReset: boolean }> {
  return apiClient<{ passwordReset: boolean }>(`/api/v1/users/${id}/reset-password`, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export async function cleanupStaleSessions(): Promise<{ deletedCount: number }> {
  return apiClient<{ deletedCount: number }>('/api/v1/users/maintenance/cleanup-sessions', {
    method: 'POST',
  });
}

export async function deleteUser(id: string): Promise<void> {
  await apiClient<null>(`/api/v1/users/${id}`, {
    method: 'DELETE',
  });
}
