import { prisma } from '../../lib/prisma.js';
import { hashPassword } from '../../utils/password.js';
import {
  AuthorizationError,
  ConflictError,
  NotFoundError,
  ValidationError,
} from '../../utils/errors.js';
import { toPublicUser } from '../auth/auth.utils.js';
import { recordAuditLog } from '../../services/audit.service.js';
import {
  cleanupExpiredSessions as purgeExpiredSessions,
  revokeAllSessionsForUser,
} from '../auth/session.service.js';
import { Prisma, TaskPriority, UserRole } from '@prisma/client';
import type {
  CreateUserInput,
  PublicUserDto,
  UpdateUserInput,
  UserRole as SharedUserRole,
  UserSecuritySummaryDto,
  UsersQueryInput,
} from '@kenenisa-os/shared';

function assertActorCanAssignRole(actorRole: SharedUserRole, targetRole: SharedUserRole): void {
  if (targetRole === 'OWNER' && actorRole !== 'OWNER') {
    throw new AuthorizationError('Only Owner accounts can create or assign the Owner role');
  }
}

function assertActorCanManageTarget(actorRole: SharedUserRole, targetUserRole: UserRole): void {
  if (targetUserRole === UserRole.OWNER && actorRole !== 'OWNER') {
    throw new AuthorizationError('Only Owner accounts can manage an Owner account');
  }
}

export class UserService {
  /**
   * Retrieves registered users in the system with optional search, role, and active filters.
   */
  public static async getAllUsers(query: UsersQueryInput = {}): Promise<PublicUserDto[]> {
    const where: Prisma.UserWhereInput = {};

    if (query.role) {
      where.role = query.role as UserRole;
    }

    if (query.status === 'ACTIVE') {
      where.isActive = true;
    } else if (query.status === 'INACTIVE') {
      where.isActive = false;
    }

    if (query.search) {
      where.OR = [
        { email: { contains: query.search, mode: 'insensitive' } },
        { firstName: { contains: query.search, mode: 'insensitive' } },
        { lastName: { contains: query.search, mode: 'insensitive' } },
        { displayName: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    const hasFilters = Object.keys(where).length > 0;
    const users = await prisma.user.findMany({
      ...(hasFilters ? { where } : {}),
      orderBy: { createdAt: 'desc' },
    });
    return users.map(toPublicUser);
  }

  /**
   * Retrieves a single user by ID.
   */
  public static async getUserById(userId: string): Promise<PublicUserDto> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user) {
      throw new NotFoundError('User not found');
    }
    return toPublicUser(user);
  }

  /**
   * Retrieves a user's sanitized profile, active session count, and recent security audit events.
   */
  public static async getUserSecuritySummary(userId: string): Promise<UserSecuritySummaryDto> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user) {
      throw new NotFoundError('User not found');
    }

    const now = new Date();
    const [activeSessionCount, logs] = await Promise.all([
      prisma.session.count({
        where: {
          userId,
          revokedAt: null,
          expiresAt: { gt: now },
        },
      }),
      prisma.auditLog.findMany({
        where: {
          OR: [{ entityType: 'User', entityId: userId }, { userId }],
        },
        orderBy: { createdAt: 'desc' },
        take: 10,
      }),
    ]);

    return {
      user: toPublicUser(user),
      activeSessionCount,
      recentAuditLogs: logs.map((log) => ({
        id: log.id,
        entityType: log.entityType,
        entityId: log.entityId,
        action: log.action,
        metadata: (log.metadata as Record<string, unknown> | null) ?? null,
        createdAt: log.createdAt.toISOString(),
      })),
    };
  }

  /**
   * Creates/provisions a new user account (Owner / Admin action with hierarchy enforcement).
   */
  public static async createUser(
    input: CreateUserInput,
    createdByUserId: string,
    actorRole: SharedUserRole = 'OWNER',
    ipAddress?: string,
  ): Promise<PublicUserDto> {
    const requestedRole = (input.role || 'USER') as SharedUserRole;
    assertActorCanAssignRole(actorRole, requestedRole);

    const normalizedEmail = input.email.trim().toLowerCase();

    const existing = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });
    if (existing) {
      throw new ConflictError('A user with this email address already exists');
    }

    const passwordHash = await hashPassword(input.password);
    const displayName =
      input.displayName?.trim() || `${input.firstName.trim()} ${input.lastName.trim()}`;
    const role = requestedRole as UserRole;

    // Atomically create user and default UserSettings inside transaction
    const newUser = await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          email: normalizedEmail,
          passwordHash,
          firstName: input.firstName.trim(),
          lastName: input.lastName.trim(),
          displayName,
          role,
          isActive: true,
        },
      });

      await tx.userSettings.create({
        data: {
          userId: user.id,
          timezone: 'Africa/Addis_Ababa',
          weekStartsOn: 1,
          dailyWorkCapacityMinutes: 480,
          weeklyWorkCapacityMinutes: 2400,
          defaultTaskPriority: TaskPriority.P2,
          defaultProjectView: 'board',
          theme: 'light',
        },
      });

      return user;
    });

    await recordAuditLog({
      userId: createdByUserId,
      entityType: 'User',
      entityId: newUser.id,
      action: 'USER_CREATED',
      metadata: { email: newUser.email, role: newUser.role, ipAddress },
    });

    return toPublicUser(newUser);
  }

  /**
   * Updates an existing user account's profile, role, or active status.
   */
  public static async updateUser(
    targetUserId: string,
    input: UpdateUserInput,
    updatedByUserId: string,
    actorRole: SharedUserRole = 'OWNER',
    ipAddress?: string,
  ): Promise<PublicUserDto> {
    const user = await prisma.user.findUnique({
      where: { id: targetUserId },
    });
    if (!user) {
      throw new NotFoundError('User not found');
    }

    assertActorCanManageTarget(actorRole, user.role);

    if (input.role) {
      assertActorCanAssignRole(actorRole, input.role);
    }

    // Prevent self-deactivation or self-role modification
    if (targetUserId === updatedByUserId && input.isActive === false) {
      throw new ValidationError('You cannot deactivate your own active account');
    }
    if (targetUserId === updatedByUserId && input.role && input.role !== user.role) {
      throw new ValidationError('You cannot modify your own active role');
    }

    const updatedUser = await prisma.user.update({
      where: { id: targetUserId },
      data: {
        ...(input.firstName && { firstName: input.firstName.trim() }),
        ...(input.lastName && { lastName: input.lastName.trim() }),
        ...(input.displayName?.trim() && { displayName: input.displayName.trim() }),
        ...(input.role && { role: input.role as UserRole }),
        ...(input.isActive !== undefined && { isActive: input.isActive }),
      },
    });

    // Revoke all active sessions immediately upon account deactivation
    if (input.isActive === false) {
      await revokeAllSessionsForUser(targetUserId);
    }

    await recordAuditLog({
      userId: updatedByUserId,
      entityType: 'User',
      entityId: targetUserId,
      action: 'USER_UPDATED',
      metadata: { changes: input, ipAddress },
    });

    return toPublicUser(updatedUser);
  }

  /**
   * Revokes all active sessions for a target user immediately without suspending their account.
   */
  public static async revokeUserSessions(
    targetUserId: string,
    revokedByUserId: string,
    actorRole: SharedUserRole = 'OWNER',
    ipAddress?: string,
  ): Promise<number> {
    const user = await prisma.user.findUnique({
      where: { id: targetUserId },
    });
    if (!user) {
      throw new NotFoundError('User not found');
    }

    assertActorCanManageTarget(actorRole, user.role);

    const revokedCount = await revokeAllSessionsForUser(targetUserId);

    await recordAuditLog({
      userId: revokedByUserId,
      entityType: 'User',
      entityId: targetUserId,
      action: 'USER_SESSIONS_REVOKED',
      metadata: { targetEmail: user.email, revokedCount, ipAddress },
    });

    return revokedCount;
  }

  /**
   * Sets a new Argon2id password for a target user and revokes all existing sessions.
   */
  public static async resetUserPassword(
    targetUserId: string,
    newPassword: string,
    resetByUserId: string,
    actorRole: SharedUserRole = 'OWNER',
    ipAddress?: string,
  ): Promise<void> {
    const user = await prisma.user.findUnique({
      where: { id: targetUserId },
    });
    if (!user) {
      throw new NotFoundError('User not found');
    }

    assertActorCanManageTarget(actorRole, user.role);

    const passwordHash = await hashPassword(newPassword);

    await prisma.user.update({
      where: { id: targetUserId },
      data: { passwordHash },
    });

    await revokeAllSessionsForUser(targetUserId);

    await recordAuditLog({
      userId: resetByUserId,
      entityType: 'User',
      entityId: targetUserId,
      action: 'USER_PASSWORD_RESET',
      metadata: { targetEmail: user.email, ipAddress },
    });
  }

  /**
   * Purges expired and revoked PostgreSQL sessions as an administrative maintenance action.
   */
  public static async cleanupStaleSessions(
    actorUserId: string,
    ipAddress?: string,
  ): Promise<number> {
    const deletedCount = await purgeExpiredSessions();

    await recordAuditLog({
      userId: actorUserId,
      entityType: 'Session',
      entityId: actorUserId,
      action: 'SESSIONS_CLEANUP',
      metadata: { deletedCount, ipAddress },
    });

    return deletedCount;
  }

  /**
   * Deletes / removes a user account cleanly after revoking sessions.
   */
  public static async deleteUser(
    targetUserId: string,
    deletedByUserId: string,
    actorRole: SharedUserRole = 'OWNER',
    ipAddress?: string,
  ): Promise<void> {
    if (targetUserId === deletedByUserId) {
      throw new ValidationError('You cannot delete your own logged-in account');
    }

    const user = await prisma.user.findUnique({
      where: { id: targetUserId },
    });
    if (!user) {
      throw new NotFoundError('User not found');
    }

    assertActorCanManageTarget(actorRole, user.role);

    await revokeAllSessionsForUser(targetUserId);
    await prisma.user.delete({
      where: { id: targetUserId },
    });

    await recordAuditLog({
      userId: deletedByUserId,
      entityType: 'User',
      entityId: targetUserId,
      action: 'USER_DELETED',
      metadata: { deletedEmail: user.email, ipAddress },
    });
  }
}
