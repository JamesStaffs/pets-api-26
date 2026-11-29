import Database from 'better-sqlite3';

export function openDatabase(filePath: string): Database.Database {
    const db = new Database(filePath);
    db.pragma('foreign_keys = ON');
    return db;
}