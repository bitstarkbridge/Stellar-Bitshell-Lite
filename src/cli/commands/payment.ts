import { Command } from 'commander';
import { sendPayment } from '../../core/transaction';

const paymentCommand = new Command('payment');

paymentCommand
  .command('send <destination> <amount>')
  .description('Send payment')
  .option('-s, --secret <secret>', 'Secret key')
  .action(async (destination: string, amount: string, options: any) => {
    await sendPayment(options.secret, destination, amount);
    console.log('Payment sent');
  });

export { paymentCommand };