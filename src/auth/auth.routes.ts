import { RequestHandler, Router } from 'express';
import { AuthController } from './auth.controller';

export function createAuthRoutes(
    authController: AuthController,
    authenticate: RequestHandler
): Router {
    const router = Router();

    router.post('/register', authController.register);
    router.post('/login', authController.login);
    router.post('/logout', authenticate, authController.logout);

    return router;
}