export interface HasherStrategy {
    hash(value: string): Promise<string>;

    verify(hash: string, value: string): Promise<boolean>;
}
