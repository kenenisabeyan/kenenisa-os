import { apiClient } from '../../lib/api-client.js';
import type {
  CreateUserInput,
  UpdateUserInput,
  PublicUserDto,
} from '@kenenisa-os/shared';

export async function fetchUsers(): Promise<PublicUserDto[]> {
  const data = await apiClient<{ users: PublicUserDto[] }>('/api/v1/users');
  return data.users;
}

export async function fetchUserById(id: string): Promise<PublicUserDto> {
  const data = await apiClient<{ user: PublicUserDto }>(`/api/v1/users/${id}`);
  return data.user;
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

export async function deleteUser(id: string): Promise<void> {
  await apiClient<null>(`/api/v1/users/${id}`, {
    method: 'DELETE',
  });
}
