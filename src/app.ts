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

const app: Express = express();
const port: number = 3900;
const db = openDatabase('pets.sqlite3');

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
app.use('/sponsors', createSponsorRoutes(sponsorController));

// TODO: Temporary data for testing; remove later
if (userRepository.findById(1) == undefined) {
    db.exec(`INSERT INTO users (id, name, email, passwordHash, role)
        VALUES (1, 'Ad Min', 'admin@example.com', 'hashedpassword', 'admin')`);
}
if (userRepository.findById(2) == undefined) {
    db.exec(`INSERT INTO users (id, name, email, passwordHash, role)
        VALUES (2, 'Spon Sor', 'sponsor@example.com', 'hashedpassword', 'sponsor')`);
    db.exec(`INSERT INTO sponsor_profiles (userId, city, newsletterSubscribed)
        VALUES (2, 'Stoke-on-Trent', 1)`);
}

app.listen(port, () => {
    console.log(`Listening on http://localhost:${port}`);
});