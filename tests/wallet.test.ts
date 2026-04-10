import { createWallet } from '../src/core/wallet';

describe('Wallet', () => {
  it('should create a wallet', async () => {
    const wallet = await createWallet();
    expect(wallet.publicKey).toBeDefined();
    expect(wallet.secretKey).toBeDefined();
  });
});