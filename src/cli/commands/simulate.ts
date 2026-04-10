import { Command } from 'commander';
import { simulateBridge } from '../../core/simulator';

const simulateCommand = new Command('simulate');

simulateCommand
  .command('bridge <btcTxHash>')
  .description('Simulate Bitcoin to Stellar bridge')
  .action(async (btcTxHash: string) => {
    const result = await simulateBridge(btcTxHash);
    console.log('Simulation result:', result);
  });

export { simulateCommand };