import type { Request, Response, NextFunction } from 'express';
import { UserService } from './user.service.js';
import { sendSuccess } from '../../utils/response.js';
import {
  adminResetUserPasswordSchema,
  createUserSchema,
  updateUserSchema,
  usersQuerySchema,
} from '@kenenisa-os/shared';
import type { AuthenticatedRequest } from '../auth/auth.types.js';

export class UserController {
  /**
   * GET /api/v1/users
   */
  public static async getAllUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const validatedQuery = usersQuerySchema.parse(req.query);
      const users = await UserService.getAllUsers(validatedQuery);
      sendSuccess({
        res,
        req,
        statusCode: 200,
        message: 'Users retrieved successfully',
        data: { users },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/users/:id
   */
  public static async getUserById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = req.params.id as string;
      const user = await UserService.getUserById(id);
      sendSuccess({
        res,
        req,
        statusCode: 200,
        message: 'User retrieved successfully',
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/users/:id/security
   */
  public static async getUserSecuritySummary(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const id = req.params.id as string;
      const summary = await UserService.getUserSecuritySummary(id);
      sendSuccess({
        res,
        req,
        statusCode: 200,
        message: 'User security summary retrieved successfully',
        data: summary,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/users
   */
  public static async createUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const authReq = req as AuthenticatedRequest;
      const validatedInput = createUserSchema.parse(req.body);
      const ipAddress = req.ip || req.socket.remoteAddress;

      const user = await UserService.createUser(
        validatedInput,
        authReq.user.id,
        authReq.user.role,
        ipAddress,
      );

      sendSuccess({
        res,
        req,
        statusCode: 201,
        message: 'User account provisioned successfully',
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/v1/users/:id
   */
  public static async updateUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const authReq = req as AuthenticatedRequest;
      const id = req.params.id as string;
      const validatedInput = updateUserSchema.parse(req.body);
      const ipAddress = req.ip || req.socket.remoteAddress;

      const user = await UserService.updateUser(
        id,
        validatedInput,
        authReq.user.id,
        authReq.user.role,
        ipAddress,
      );

      sendSuccess({
        res,
        req,
        statusCode: 200,
        message: 'User account updated successfully',
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/users/:id/revoke-sessions
   */
  public static async revokeUserSessions(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const authReq = req as AuthenticatedRequest;
      const id = req.params.id as string;
      const ipAddress = req.ip || req.socket.remoteAddress;

      const revokedCount = await UserService.revokeUserSessions(
        id,
        authReq.user.id,
        authReq.user.role,
        ipAddress,
      );

      sendSuccess({
        res,
        req,
        statusCode: 200,
        message: 'User active sessions revoked successfully',
        data: { revokedCount },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/users/:id/reset-password
   */
  public static async resetUserPassword(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const authReq = req as AuthenticatedRequest;
      const id = req.params.id as string;
      const validatedInput = adminResetUserPasswordSchema.parse(req.body);
      const ipAddress = req.ip || req.socket.remoteAddress;

      await UserService.resetUserPassword(
        id,
        validatedInput.newPassword,
        authReq.user.id,
        authReq.user.role,
        ipAddress,
      );

      sendSuccess({
        res,
        req,
        statusCode: 200,
        message: 'User password updated and sessions revoked',
        data: { passwordReset: true },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/users/maintenance/cleanup-sessions
   */
  public static async cleanupExpiredSessions(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const authReq = req as AuthenticatedRequest;
      const ipAddress = req.ip || req.socket.remoteAddress;
      const deletedCount = await UserService.cleanupStaleSessions(authReq.user.id, ipAddress);

      sendSuccess({
        res,
        req,
        statusCode: 200,
        message: 'Expired and revoked sessions purged successfully',
        data: { deletedCount },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /api/v1/users/:id
   */
  public static async deleteUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const authReq = req as AuthenticatedRequest;
      const id = req.params.id as string;
      const ipAddress = req.ip || req.socket.remoteAddress;

      await UserService.deleteUser(id, authReq.user.id, authReq.user.role, ipAddress);

      sendSuccess({
        res,
        req,
        statusCode: 200,
        message: 'User account deleted successfully',
        data: null,
      });
    } catch (error) {
      next(error);
    }
  }
}
