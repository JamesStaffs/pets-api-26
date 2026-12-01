import argon2 from 'argon2';
import { HasherStrategy } from './hasher.strategy';

export class Argon2HasherStrategy implements HasherStrategy {
    hash = (value: string): Promise<string> => {
        return argon2.hash(value);
    };

    verify = (hash: string, value: string): Promise<boolean> => {
        return argon2.verify(hash, value);
    };
}
