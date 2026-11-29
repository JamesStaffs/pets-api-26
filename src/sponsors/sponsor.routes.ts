import { Router } from 'express';
import { SponsorController } from './sponsor.controller';

export function createSponsorRoutes(
    sponsorController: SponsorController,
): Router {
    const router = Router();

    router.get('/', sponsorController.getAllSponsors);

    // TODO: replace /me/:id with /me and use the current logged in user
    router.get('/me/:id', sponsorController.getMySponsorProfile);
    router.patch('/me/:id', sponsorController.updateMySponsorProfile);
    
    router.delete('/:id', sponsorController.deleteSponsor);

    return router;
}
