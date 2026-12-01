import express, { type Express, type Request, type Response } from 'express';
import { openDatabase } from './database';
import { PetSqliteRepository } from './pets/pet.repository-sqlite';
import { PetController } from './pets/pet.controller';
import { createPetRoutes } from './pets/pet.routes';
import { UserSqliteRepository } from './users/user.repository-sqlite';
import { SponsorSqliteRepository } from './sponsors/sponsor.repository-sqlite';
import { SponsorService } from './sponsors/sponsor.service';
import { SponsorController } from './sponsors/sponsor.controller';
import { createSponsorRoutes } from './sponsors/sponsor.routes';
import { PlainTextHasherStrategy } from './hashers/hasher.strategy-plaintext';
import { AuthService } from './auth/auth.service';
import { AuthController } from './auth/auth.controller';
import { createAuthRoutes } from './auth/auth.routes';
import { createAuthenticateMiddleware, createRequireRoleMiddleware } from './auth/auth.middleware';
import { TokenBlocklist } from './auth/auth.blocklist';
import { UserRole } from './users/user.schema';

const app: Express = express();
const port: number = 3900;
const db = openDatabase('pets.sqlite3');

const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) {
    throw new Error('JWT_SECRET environment variable is required');
}

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!!!');
});

const petRepository = new PetSqliteRepository(db);
const petController = new PetController(petRepository);
app.use('/pets', createPetRoutes(petController));

const userRepository = new UserSqliteRepository(db);
const sponsorRepository = new SponsorSqliteRepository(db);
const sponsorService = new SponsorService(userRepository, sponsorRepository);
const sponsorController = new SponsorController(sponsorService);
const tokenBlocklist = new TokenBlocklist();
const authenticate = createAuthenticateMiddleware(jwtSecret, tokenBlocklist);
const requireSponsor = createRequireRoleMiddleware(UserRole.Sponsor);
const requireAdmin = createRequireRoleMiddleware(UserRole.Admin);
app.use('/sponsors', createSponsorRoutes(sponsorController, authenticate, requireSponsor, requireAdmin));

const plainTextHasher = new PlainTextHasherStrategy();
const authService = new AuthService(userRepository, sponsorRepository, plainTextHasher, jwtSecret, tokenBlocklist);
const authController = new AuthController(authService);
app.use('/auth', createAuthRoutes(authController, authenticate));

app.listen(port, () => {
    console.log(`Listening on http://localhost:${port}`);
});