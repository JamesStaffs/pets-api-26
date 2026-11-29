import type Database from 'better-sqlite3';
import { SponsorProfileDto, UpdateSponsorProfileDto } from './sponsor.types';
import { SponsorRepository } from './sponsor.repository';

type SponsorRow = Omit<SponsorProfileDto, 'newsletterSubscribed'> & {
    newsletterSubscribed: number;
};

export class SponsorSqliteRepository implements SponsorRepository {
    constructor(private readonly db: Database.Database) {
        this.db.exec(`
            CREATE TABLE IF NOT EXISTS sponsor_profiles (
                userId INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
                city TEXT NOT NULL,
                newsletterSubscribed INTEGER NOT NULL
            );
        `);
    }

    private mapRowToDto(row: SponsorRow): SponsorProfileDto {
        return {
            userId: row.userId,
            city: row.city,
            newsletterSubscribed: row.newsletterSubscribed === 1
        };
    }

    findAll(): SponsorProfileDto[] {
        const rows = this.db
            .prepare('SELECT userId, city, newsletterSubscribed FROM sponsor_profiles ORDER BY userId')
            .all() as SponsorRow[];

        return rows.map(this.mapRowToDto);
    }

    findProfile(userId: number): SponsorProfileDto | undefined {
        const row = this.db
            .prepare('SELECT userId, city, newsletterSubscribed FROM sponsor_profiles WHERE userId = ?')
            .get(userId) as SponsorRow | undefined;

        if (!row) {
            return undefined;
        }

        return this.mapRowToDto(row);
    }

    createProfile(profile: SponsorProfileDto): void {
        this.db
            .prepare('INSERT INTO sponsor_profiles (userId, city, newsletterSubscribed) VALUES (?, ?, ?)')
            .run(profile.userId, profile.city, profile.newsletterSubscribed ? 1 : 0);
    }

    updateProfile(profile: UpdateSponsorProfileDto): void {
        this.db
            .prepare(`
                UPDATE sponsor_profiles
                SET city = COALESCE(?, city), newsletterSubscribed = COALESCE(?, newsletterSubscribed)
                WHERE userId = ?
            `)
            .run(
                profile.city ?? null,
                profile.newsletterSubscribed === undefined ? null : profile.newsletterSubscribed ? 1 : 0,
                profile.userId
            );
    }

    deleteProfile(userId: number): boolean {
        const result = this.db
            .prepare('DELETE FROM sponsor_profiles WHERE userId = ?')
            .run(userId);

        return result.changes > 0;
    }
}
