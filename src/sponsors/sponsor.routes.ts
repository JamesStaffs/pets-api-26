import { RequestHandler, Router } from 'express';
import { SponsorController } from './sponsor.controller';

export function createSponsorRoutes(
    sponsorController: SponsorController,
    authenticate: RequestHandler,
    requireSponsor: RequestHandler,
    requireAdmin: RequestHandler,
): Router {
    const router = Router();

    router.get('/', authenticate, requireAdmin, sponsorController.getAllSponsors);

    router.get('/me', authenticate, requireSponsor, sponsorController.getMySponsorProfile);
    router.patch('/me', authenticate, requireSponsor, sponsorController.updateMySponsorProfile);
    
    router.delete('/:id', authenticate, requireAdmin, sponsorController.deleteSponsor);

    return router;
}
