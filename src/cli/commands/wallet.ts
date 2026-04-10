import { Command } from 'commander';
import { createWallet, getBalance } from '../../core/wallet';

const walletCommand = new Command('wallet');

walletCommand
  .command('create')
  .description('Create a new Stellar wallet')
  .action(async () => {
    const wallet = await createWallet();
    console.log('Wallet created:', wallet);
  });

walletCommand
  .command('balance <publicKey>')
  .description('Get balance for a public key')
  .action(async (publicKey: string) => {
    const balance = await getBalance(publicKey);
    console.log('Balance:', balance);
  });

export { walletCommand };