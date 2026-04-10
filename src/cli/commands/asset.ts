import { Command } from 'commander';
import { createAsset } from '../../core/asset';

const assetCommand = new Command('asset');

assetCommand
  .command('create <code> <issuer>')
  .description('Create a custom asset')
  .option('-s, --secret <secret>', 'Secret key')
  .action(async (code: string, issuer: string, options: any) => {
    await createAsset(options.secret, code, issuer);
    console.log('Asset created');
  });

export { assetCommand };