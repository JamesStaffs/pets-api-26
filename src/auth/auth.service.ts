import { UserDto, UserLoginDto } from '../users/user.types';
import { UserRepository } from '../users/user.repository';
import { SponsorRepository } from '../sponsors/sponsor.repository';
import { CreateSponsorDto } from '../sponsors/sponsor.types';
import { HasherStrategy } from '../hashers/hasher.strategy';
import { UserRole } from '../users/user.schema';

export class AuthService {
    constructor(
        private readonly userRepository: UserRepository,
        private readonly sponsorRepository: SponsorRepository,
        private readonly hasherStrategy: HasherStrategy
    ) {}

    registerUser = async (userData: CreateSponsorDto): Promise<UserDto> => {
        const hashedPassword = await this.hasherStrategy.hash(userData.password);

        const user: UserDto = this.userRepository.create({
            name: userData.name,
            email: userData.email,
            passwordHash: hashedPassword,
            role: UserRole.Sponsor,
        });

        this.sponsorRepository.createProfile({
            userId: user.id,
            city: userData.city,
            newsletterSubscribed: userData.newsletterSubscribed,
        });

        return user;
    };

    loginUser = async (credentials: UserLoginDto): Promise<boolean> => {
        const user = this.userRepository.findByEmailWithPassword(credentials.email);
        if (!user) {
            return false;
        }

        const success = await this.hasherStrategy.verify(user.passwordHash, credentials.password);
        return success;
    };
}