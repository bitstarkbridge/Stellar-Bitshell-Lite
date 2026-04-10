import { Command } from 'commander';
import { walletCommand } from './commands/wallet';
import { paymentCommand } from './commands/payment';
import { assetCommand } from './commands/asset';
import { simulateCommand } from './commands/simulate';

const program = new Command();

program
  .name('stellar-bitshell')
  .description('CLI toolkit for Stellar blockchain')
  .version('1.0.0');

program.addCommand(walletCommand);
program.addCommand(paymentCommand);
program.addCommand(assetCommand);
program.addCommand(simulateCommand);

program.parse();