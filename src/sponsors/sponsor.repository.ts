import { SponsorProfileDto, UpdateSponsorProfileDto } from './sponsor.types';

export interface SponsorRepository {
    findAll(): SponsorProfileDto[];

    findProfile(userId: number): SponsorProfileDto | undefined;

    createProfile(profile: SponsorProfileDto): void;

    updateProfile(profile: UpdateSponsorProfileDto): void;

    deleteProfile(userId: number): boolean;
}
