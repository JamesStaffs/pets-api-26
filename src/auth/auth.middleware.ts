import { NextFunction, Request, RequestHandler, Response } from 'express';
import jwt from 'jsonwebtoken';
import { UserRole } from '../users/user.schema';
import { TokenBlocklist } from './auth.blocklist';

export interface AuthenticatedUser {
    id: number;
    role: UserRole;
    tokenId: string;
    tokenExpiresAt: number;
}

declare global {
    namespace Express {
        interface Request {
            user?: AuthenticatedUser;
        }
    }
}

export function createAuthenticateMiddleware(jwtSecret: string, blocklist: TokenBlocklist): RequestHandler {
    return (req: Request, res: Response, next: NextFunction) => {
        const authorization = req.headers.authorization;
        const token = authorization?.startsWith('Bearer ') ? authorization.slice('Bearer '.length) : undefined;

        if (!token) {
            return res.status(401).send({ message: 'Authentication required' });
        }

        try {
            const payload = jwt.verify(token, jwtSecret) as jwt.JwtPayload;
            const id = Number(payload.sub);

            if (!Number.isInteger(id) || !payload.jti || !payload.exp) {
                return res.status(401).send({ message: 'Authentication required' });
            }

            if (blocklist.isRevoked(payload.jti)) {
                return res.status(401).send({ message: 'Token has been revoked' });
            }

            req.user = {
                id,
                role: payload.role,
                tokenId: payload.jti,
                tokenExpiresAt: payload.exp,
            };
            return next();
        } catch {
            return res.status(401).send({ message: 'Authentication required' });
        }
    };
}

export function createRequireRoleMiddleware(role: UserRole): RequestHandler {
    return (req: Request, res: Response, next: NextFunction) => {
        if (req.user?.role !== role) {
            return res.status(403).send({ message: 'Insufficient permissions' });
        }

        return next();
    };
}
