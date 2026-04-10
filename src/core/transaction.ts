import { Keypair, TransactionBuilder, Networks, Operation, Asset } from '@stellar/stellar-sdk';
import { Horizon } from '@stellar/stellar-sdk';
import { TESTNET_URL, TESTNET_PASSPHRASE } from '../config/network';

const server = new Horizon.Server(TESTNET_URL);

export async function sendPayment(secretKey: string, destination: string, amount: string) {
  const keypair = Keypair.fromSecret(secretKey);
  const account = await server.loadAccount(keypair.publicKey());

  const transaction = new TransactionBuilder(account, {
    fee: '100',
    networkPassphrase: TESTNET_PASSPHRASE,
  })
    .addOperation(Operation.payment({
      destination,
      asset: Asset.native(),
      amount,
    }))
    .setTimeout(30)
    .build();

  transaction.sign(keypair);
  const result = await server.submitTransaction(transaction);
  return result;
}