import { UserRepository } from '../users/user.repository';
import { UserRole } from '../users/user.schema';
import { SponsorUserDto, UpdateSponsorDto } from './sponsor.types';
import { SponsorRepository } from './sponsor.repository';

export class SponsorService {
    constructor(
        private readonly userRepository: UserRepository,
        private readonly sponsorRepository: SponsorRepository
    ) {}

    listSponsors(): SponsorUserDto[] {
        const sponsorProfiles = this.sponsorRepository.findAll();
        const sponsorUsers = sponsorProfiles.map(sponsorProfile => {
            const user = this.userRepository.findById(sponsorProfile.userId);

            if (user?.role !== UserRole.Sponsor) {
                console.error(`Sponsor profile found where userId=${sponsorProfile.userId}, but no corresponding sponsor UserDto record exists.`);
                return undefined;
            }

            return { ...user, sponsorProfile };
        }).filter((profile) => profile !== undefined);

        return sponsorUsers;
    }

    getSponsorProfile(userId: number): SponsorUserDto | undefined {
        const user = this.userRepository.findById(userId);
        const sponsorProfile = this.sponsorRepository.findProfile(userId);

        if (user?.role !== UserRole.Sponsor || !sponsorProfile) {
            return undefined;
        }

        return { ...user, sponsorProfile };
    }

    updateSponsorProfile(userId: number, data: UpdateSponsorDto): SponsorUserDto | undefined {
        if (!this.getSponsorProfile(userId)) {
            return undefined;
        }

        const { name, email, city, newsletterSubscribed } = data;
        this.userRepository.update(userId, { name, email });
        this.sponsorRepository.updateProfile({ userId, city, newsletterSubscribed });

        return this.getSponsorProfile(userId);
    }

    deleteSponsor(userId: number): boolean {
        if (!this.getSponsorProfile(userId)) {
            return false;
        }

        this.sponsorRepository.deleteProfile(userId);
        return this.userRepository.delete(userId);
    }
}
