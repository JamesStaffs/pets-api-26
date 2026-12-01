import { HasherStrategy } from './hasher.strategy';

export class PlainTextHasherStrategy implements HasherStrategy {
    hash = async (value: string): Promise<string> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(value);
            }, 1000);
        });
    };

    verify = async (hash: string, value: string): Promise<boolean> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(hash === value);
            }, 1000);
        });
    };
}
