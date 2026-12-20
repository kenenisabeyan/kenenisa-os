import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../app.js';
import { prisma } from '../lib/prisma.js';
import { generateSessionToken } from '../domain/auth/session.service.js';
import { UserRole } from '@prisma/client';
import type {
  ApiSuccessResponse,
  PublicUserDto,
  UserSecuritySummaryDto,
} from '@kenenisa-os/shared';

interface MockPrismaUser {
  findMany: ReturnType<typeof vi.fn>;
  findUnique: ReturnType<typeof vi.fn>;
  create: ReturnType<typeof vi.fn>;
  update: ReturnType<typeof vi.fn>;
  delete: ReturnType<typeof vi.fn>;
}

interface MockPrismaSession {
  findUnique: ReturnType<typeof vi.fn>;
  updateMany: ReturnType<typeof vi.fn>;
  count: ReturnType<typeof vi.fn>;
  deleteMany: ReturnType<typeof vi.fn>;
}

interface MockPrismaAuditLog {
  create: ReturnType<typeof vi.fn>;
  findMany: ReturnType<typeof vi.fn>;
}

vi.mock('../lib/prisma.js', () => {
  const mockPrisma = {
    user: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    },
    session: {
      findUnique: vi.fn(),
      updateMany: vi.fn(),
      count: vi.fn(),
      deleteMany: vi.fn(),
    },
    auditLog: {
      create: vi.fn(),
      findMany: vi.fn(),
    },
    userSettings: {
      create: vi.fn(),
    },
    $transaction: vi.fn((cb: (tx: unknown) => unknown) => cb(mockPrisma)),
    $disconnect: vi.fn(),
  };

  return { prisma: mockPrisma };
});

const app = createApp();

describe('User Management API Test Suite (Owner / Admin Hierarchical RBAC)', () => {
  const mockOwner = {
    id: '11111111-1111-1111-1111-111111111111',
    email: 'beyankenenisa@gmail.com',
    passwordHash: 'hash',
    firstName: 'Kenenisa',
    lastName: 'Beyan',
    displayName: 'Kenenisa Beyan',
    role: UserRole.OWNER,
    isActive: true,
    createdAt: new Date('2026-09-15T00:00:00Z'),
    updatedAt: new Date('2026-09-15T00:00:00Z'),
  };

  const mockAdmin = {
    id: '33333333-3333-3333-3333-333333333333',
    email: 'admin@kenenisa.com',
    passwordHash: 'hash',
    firstName: 'System',
    lastName: 'Admin',
    displayName: 'System Admin',
    role: UserRole.ADMIN,
    isActive: true,
    createdAt: new Date('2026-09-16T00:00:00Z'),
    updatedAt: new Date('2026-09-16T00:00:00Z'),
  };

  const mockStandardUser = {
    id: '22222222-2222-2222-2222-222222222222',
    email: 'team.member@kenenisa.com',
    passwordHash: 'hash',
    firstName: 'Team',
    lastName: 'Member',
    displayName: 'Team Member',
    role: UserRole.USER,
    isActive: true,
    createdAt: new Date('2026-09-16T00:00:00Z'),
    updatedAt: new Date('2026-09-16T00:00:00Z'),
  };

  let ownerToken: string;

  const mockSessionFor = (targetUser: { id: string; role: UserRole } & Record<string, unknown>) => {
    const { rawToken, tokenHash } = generateSessionToken();
    const mockSessionRepo = prisma.session as unknown as MockPrismaSession;
    mockSessionRepo.findUnique.mockResolvedValue({
      id: `session-${targetUser.id}`,
      userId: targetUser.id,
      tokenHash,
      expiresAt: new Date(Date.now() + 86400000),
      lastUsedAt: new Date(),
      revokedAt: null,
      user: targetUser,
    });
    return rawToken;
  };

  beforeEach(() => {
    vi.clearAllMocks();
    ownerToken = mockSessionFor(mockOwner);
  });

  it('1. GET /api/v1/users returns all system users for Owner', async () => {
    const mockUserRepo = prisma.user as unknown as MockPrismaUser;
    mockUserRepo.findMany.mockResolvedValue([mockOwner, mockStandardUser]);

    const res = await request(app)
      .get('/api/v1/users')
      .set('Cookie', [`auth_session=${ownerToken}`]);

    expect(res.status).toBe(200);
    const body = res.body as ApiSuccessResponse<{ users: PublicUserDto[] }>;
    expect(body.success).toBe(true);
    expect(body.data.users).toHaveLength(2);
    expect(body.data.users[0].email).toBe('beyankenenisa@gmail.com');
  });

  it('2. POST /api/v1/users allows Owner to provision a new user account', async () => {
    const mockUserRepo = prisma.user as unknown as MockPrismaUser;
    mockUserRepo.findUnique.mockResolvedValue(null);
    mockUserRepo.create.mockResolvedValue(mockStandardUser);

    const res = await request(app)
      .post('/api/v1/users')
      .set('Cookie', [`auth_session=${ownerToken}`])
      .send({
        email: 'newuser@kenenisa.com',
        password: 'SecureUserPassword#2026!',
        firstName: 'New',
        lastName: 'Engineer',
        role: 'USER',
      });

    expect(res.status).toBe(201);
    const body = res.body as ApiSuccessResponse<{ user: PublicUserDto }>;
    expect(body.success).toBe(true);
    expect(body.data.user.email).toBe('team.member@kenenisa.com');
  });

  it('3. POST /api/v1/users rejects duplicate email creation', async () => {
    const mockUserRepo = prisma.user as unknown as MockPrismaUser;
    mockUserRepo.findUnique.mockResolvedValue(mockOwner);

    const res = await request(app)
      .post('/api/v1/users')
      .set('Cookie', [`auth_session=${ownerToken}`])
      .send({
        email: 'beyankenenisa@gmail.com',
        password: 'SecureUserPassword#2026!',
        firstName: 'Kenenisa',
        lastName: 'Beyan',
        role: 'OWNER',
      });

    expect(res.status).toBe(409);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toBe('A user with this email address already exists');
  });

  it('4. PATCH /api/v1/users/:id updates user role and status', async () => {
    const mockUserRepo = prisma.user as unknown as MockPrismaUser;
    mockUserRepo.findUnique.mockResolvedValue(mockStandardUser);
    mockUserRepo.update.mockResolvedValue({
      ...mockStandardUser,
      role: UserRole.ADMIN,
    });

    const res = await request(app)
      .patch(`/api/v1/users/${mockStandardUser.id}`)
      .set('Cookie', [`auth_session=${ownerToken}`])
      .send({ role: 'ADMIN' });

    expect(res.status).toBe(200);
    const body = res.body as ApiSuccessResponse<{ user: PublicUserDto }>;
    expect(body.data.user.role).toBe('ADMIN');
  });

  it('5. GET /api/v1/users fails with 403 for unauthorized non-admin user', async () => {
    const standardToken = mockSessionFor(mockStandardUser);

    const res = await request(app)
      .get('/api/v1/users')
      .set('Cookie', [`auth_session=${standardToken}`]);

    expect(res.status).toBe(403);
    expect(res.body.success).toBe(false);
  });

  it('6. Prevents ADMIN from creating or modifying an OWNER account (403 Forbidden)', async () => {
    const adminToken = mockSessionFor(mockAdmin);
    const mockUserRepo = prisma.user as unknown as MockPrismaUser;

    const createOwnerRes = await request(app)
      .post('/api/v1/users')
      .set('Cookie', [`auth_session=${adminToken}`])
      .send({
        email: 'rogue.owner@kenenisa.com',
        password: 'SecureUserPassword#2026!',
        firstName: 'Rogue',
        lastName: 'Owner',
        role: 'OWNER',
      });

    expect(createOwnerRes.status).toBe(403);

    mockUserRepo.findUnique.mockResolvedValue(mockOwner);
    const suspendOwnerRes = await request(app)
      .patch(`/api/v1/users/${mockOwner.id}`)
      .set('Cookie', [`auth_session=${adminToken}`])
      .send({ isActive: false });

    expect(suspendOwnerRes.status).toBe(403);
  });

  it('7. Prevents actor from downgrading own active role or deactivating self', async () => {
    const mockUserRepo = prisma.user as unknown as MockPrismaUser;
    mockUserRepo.findUnique.mockResolvedValue(mockOwner);

    const roleRes = await request(app)
      .patch(`/api/v1/users/${mockOwner.id}`)
      .set('Cookie', [`auth_session=${ownerToken}`])
      .send({ role: 'USER' });

    expect(roleRes.status).toBe(422);

    const deactivateRes = await request(app)
      .patch(`/api/v1/users/${mockOwner.id}`)
      .set('Cookie', [`auth_session=${ownerToken}`])
      .send({ isActive: false });

    expect(deactivateRes.status).toBe(422);
  });

  it('8. POST /api/v1/users/:id/revoke-sessions revokes all active sessions', async () => {
    const mockUserRepo = prisma.user as unknown as MockPrismaUser;
    const mockSessionRepo = prisma.session as unknown as MockPrismaSession;
    mockUserRepo.findUnique.mockResolvedValue(mockStandardUser);
    mockSessionRepo.updateMany.mockResolvedValue({ count: 3 });

    const res = await request(app)
      .post(`/api/v1/users/${mockStandardUser.id}/revoke-sessions`)
      .set('Cookie', [`auth_session=${ownerToken}`]);

    expect(res.status).toBe(200);
    expect(res.body.data.revokedCount).toBe(3);
  });

  it('9. POST /api/v1/users/:id/reset-password validates strength, updates hash, and revokes sessions', async () => {
    const mockUserRepo = prisma.user as unknown as MockPrismaUser;
    const mockSessionRepo = prisma.session as unknown as MockPrismaSession;

    const weakRes = await request(app)
      .post(`/api/v1/users/${mockStandardUser.id}/reset-password`)
      .set('Cookie', [`auth_session=${ownerToken}`])
      .send({ newPassword: 'short' });

    expect(weakRes.status).toBe(422);

    mockUserRepo.findUnique.mockResolvedValue(mockStandardUser);
    mockUserRepo.update.mockResolvedValue(mockStandardUser);
    mockSessionRepo.updateMany.mockResolvedValue({ count: 2 });

    const resetRes = await request(app)
      .post(`/api/v1/users/${mockStandardUser.id}/reset-password`)
      .set('Cookie', [`auth_session=${ownerToken}`])
      .send({ newPassword: 'NewStrongPassword#2026!' });

    expect(resetRes.status).toBe(200);
    expect(resetRes.body.data.passwordReset).toBe(true);
    expect(mockUserRepo.update).toHaveBeenCalledTimes(1);
    expect(mockSessionRepo.updateMany).toHaveBeenCalledTimes(1);
  });

  it('10. GET /api/v1/users/:id/security returns session count and recent audit logs', async () => {
    const mockUserRepo = prisma.user as unknown as MockPrismaUser;
    const mockSessionRepo = prisma.session as unknown as MockPrismaSession;
    const mockAuditRepo = prisma.auditLog as unknown as MockPrismaAuditLog;

    mockUserRepo.findUnique.mockResolvedValue(mockStandardUser);
    mockSessionRepo.count.mockResolvedValue(2);
    mockAuditRepo.findMany.mockResolvedValue([
      {
        id: 'audit-1',
        entityType: 'User',
        entityId: mockStandardUser.id,
        action: 'USER_UPDATED',
        metadata: { role: 'USER' },
        createdAt: new Date('2026-09-17T00:00:00Z'),
      },
    ]);

    const res = await request(app)
      .get(`/api/v1/users/${mockStandardUser.id}/security`)
      .set('Cookie', [`auth_session=${ownerToken}`]);

    expect(res.status).toBe(200);
    const body = res.body as ApiSuccessResponse<UserSecuritySummaryDto>;
    expect(body.data.activeSessionCount).toBe(2);
    expect(body.data.recentAuditLogs).toHaveLength(1);
    expect(body.data.recentAuditLogs[0].action).toBe('USER_UPDATED');
  });

  it('11. POST /api/v1/users/maintenance/cleanup-sessions purges stale sessions', async () => {
    const mockSessionRepo = prisma.session as unknown as MockPrismaSession;
    mockSessionRepo.deleteMany.mockResolvedValue({ count: 7 });

    const res = await request(app)
      .post('/api/v1/users/maintenance/cleanup-sessions')
      .set('Cookie', [`auth_session=${ownerToken}`]);

    expect(res.status).toBe(200);
    expect(res.body.data.deletedCount).toBe(7);
  });
});
