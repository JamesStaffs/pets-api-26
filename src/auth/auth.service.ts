import { UserDto, UserLoginDto } from '../users/user.types';
import { UserRepository } from '../users/user.repository';
import { SponsorRepository } from '../sponsors/sponsor.repository';
import { CreateSponsorDto } from '../sponsors/sponsor.types';
import { HasherStrategy } from '../hashers/hasher.strategy';
import jwt from 'jsonwebtoken';
import { UserRole } from '../users/user.schema';
import { randomUUID } from 'node:crypto';
import { TokenBlocklist } from './auth.blocklist';
import { AuthenticatedUser } from './auth.middleware';

export class AuthService {
    constructor(
        private readonly userRepository: UserRepository,
        private readonly sponsorRepository: SponsorRepository,
        private readonly hasherStrategy: HasherStrategy,
        private readonly jwtSecret: string,
        private readonly tokenBlocklist: TokenBlocklist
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

    loginUser = async (credentials: UserLoginDto): Promise<string | undefined> => {
        const user = this.userRepository.findByEmailWithPassword(credentials.email);
        if (!user) {
            return undefined;
        }

        const success = await this.hasherStrategy.verify(user.passwordHash, credentials.password);
        if (!success) {
            return undefined;
        }

        return jwt.sign({ role: user.role }, this.jwtSecret, {
            subject: String(user.id),
            jwtid: randomUUID(),
            expiresIn: '1h',
        });
    };

    logoutUser = (user: AuthenticatedUser): void => {
        this.tokenBlocklist.revoke(user.tokenId, user.tokenExpiresAt);
    };
}