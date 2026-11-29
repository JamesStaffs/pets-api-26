import { Request, Response } from 'express';
import { UpdateSponsorSchema } from './sponsor.schema';
import { SponsorService } from './sponsor.service';

export class SponsorController {
    constructor(private readonly sponsorService: SponsorService) {}

    getAllSponsors = (req: Request, res: Response) => {
        return res.send(this.sponsorService.listSponsors());
    };

    getMySponsorProfile = (req: Request, res: Response) => {
        // TODO: replace req.params.id with the current logged in user
        const sponsor = this.sponsorService.getSponsorProfile(Number(req.params.id));
        if (!sponsor) {
            return res.status(404).send({
                message: 'Sponsor profile cannot be found'
            });
        }

        return res.send(sponsor);
    };

    updateMySponsorProfile = (req: Request, res: Response) => {
        const validate = UpdateSponsorSchema.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).send({
                message: 'Invalid request body',
                validation: validate.error.issues
            });
        }

        const sponsor = this.sponsorService.updateSponsorProfile(Number(req.params.id), validate.data);
        if (!sponsor) {
            return res.status(404).send({
                message: 'Sponsor profile cannot be found'
            });
        }

        return res.send(sponsor);
    };

    deleteSponsor = (req: Request, res: Response) => {
        const deleted = this.sponsorService.deleteSponsor(Number(req.params.id));

        if (!deleted) {
            return res.status(404).send({
                message: 'Sponsor profile and/or user cannot be found'
            });
        }

        return res.status(204).send();
    };
}
