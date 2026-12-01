export class TokenBlocklist {
    private readonly revokedTokens = new Map<string, number>();

    revoke = (tokenId: string, expiresAt: number): void => {
        this.revokedTokens.set(tokenId, expiresAt);
        this.removeExpired();
    };

    isRevoked = (tokenId: string): boolean => {
        return this.revokedTokens.has(tokenId);
    };

    private removeExpired = (): void => {
        const nowInSeconds = Math.floor(Date.now() / 1000);
        for (const [tokenId, expiresAt] of this.revokedTokens) {
            if (expiresAt <= nowInSeconds) {
                this.revokedTokens.delete(tokenId);
            }
        }
    };
}
