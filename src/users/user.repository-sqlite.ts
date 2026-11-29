import type Database from 'better-sqlite3';
import { UserDto, UnsafeCreateUserDto, UnsafeUserEntity, UpdateUserDto } from './user.types';
import { UserRepository } from './user.repository';

type UserRow = UserDto;

export class UserSqliteRepository implements UserRepository {
    constructor(private readonly db: Database.Database) {
        this.db.exec(`
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                passwordHash TEXT NOT NULL,
                role TEXT NOT NULL
            );
        `);
    }

    private mapRowToDto(row: UserRow): UserDto {
        return {
            id: row.id,
            name: row.name,
            email: row.email,
            role: row.role
        };
    }

    findById(id: number): UserDto | undefined {
        const row = this.db
            .prepare(`SELECT id, name, email, role FROM users WHERE id = ?`)
            .get(id) as UserRow | undefined;

        return row ? this.mapRowToDto(row) : undefined;
    }

    findByEmailWithPassword(email: string): UnsafeUserEntity | undefined {
        return this.db
            .prepare('SELECT id, name, email, passwordHash, role FROM users WHERE email = ?')
            .get(email) as UnsafeUserEntity | undefined;
    }

    create(data: UnsafeCreateUserDto): UserDto {
        const result = this.db
            .prepare('INSERT INTO users (name, email, passwordHash, role) VALUES (?, ?, ?, ?)')
            .run(data.name, data.email, data.passwordHash, data.role);

        return this.mapRowToDto({
            id: Number(result.lastInsertRowid),
            ...data
        });
    }

    update(id: number, data: UpdateUserDto): void {
        this.db
            .prepare(`
                UPDATE users
                SET name = COALESCE(?, name), email = COALESCE(?, email)
                WHERE id = ?
            `)
            .run(
                data.name ?? null,
                data.email ?? null,
                id
            );
    }

    delete(id: number): boolean {
        const result = this.db
            .prepare('DELETE FROM users WHERE id = ?')
            .run(id);

        return result.changes > 0;
    }
}
