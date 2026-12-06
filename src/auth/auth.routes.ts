import { RequestHandler, Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { AuthController } from './auth.controller';

export function createAuthRoutes(
    authController: AuthController,
    authenticate: RequestHandler
): Router {
    const router = Router();
    const loginLimiter = rateLimit({
        windowMs: 60 * 1000,
        limit: 5,
        standardHeaders: 'draft-8',
        legacyHeaders: false,
        message: { message: 'Too many login attempts. Please try again later.' },
    });

    router.post('/register', authController.register);
    router.post('/login', loginLimiter, authController.login);
    router.post('/logout', authenticate, authController.logout);

    return router;
}
