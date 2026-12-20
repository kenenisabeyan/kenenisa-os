import { Router } from 'express';
import { UserController } from './user.controller.js';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import {
  adminResetUserPasswordSchema,
  createUserSchema,
  updateUserSchema,
  usersQuerySchema,
} from '@kenenisa-os/shared';

export const userRouter = Router();

// Protect all user management routes for OWNER and ADMIN roles
userRouter.use(requireAuth, requireRole('OWNER', 'ADMIN'));

userRouter.get('/', validate({ query: usersQuerySchema }), (req, res, next) =>
  UserController.getAllUsers(req, res, next),
);
userRouter.post('/maintenance/cleanup-sessions', (req, res, next) =>
  UserController.cleanupExpiredSessions(req, res, next),
);
userRouter.get('/:id/security', (req, res, next) =>
  UserController.getUserSecuritySummary(req, res, next),
);
userRouter.post('/:id/revoke-sessions', (req, res, next) =>
  UserController.revokeUserSessions(req, res, next),
);
userRouter.post(
  '/:id/reset-password',
  validate({ body: adminResetUserPasswordSchema }),
  (req, res, next) => UserController.resetUserPassword(req, res, next),
);
userRouter.get('/:id', (req, res, next) => UserController.getUserById(req, res, next));
userRouter.post('/', validate({ body: createUserSchema }), (req, res, next) =>
  UserController.createUser(req, res, next),
);
userRouter.patch('/:id', validate({ body: updateUserSchema }), (req, res, next) =>
  UserController.updateUser(req, res, next),
);
userRouter.delete('/:id', (req, res, next) => UserController.deleteUser(req, res, next));
