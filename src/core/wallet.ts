import { Keypair } from '@stellar/stellar-sdk';
import { Horizon } from '@stellar/stellar-sdk';
import { TESTNET_URL } from '../config/network';

const server = new Horizon.Server(TESTNET_URL);

export async function createWallet() {
  const keypair = Keypair.random();
  return {
    publicKey: keypair.publicKey(),
    secretKey: keypair.secret(),
  };
}

export async function getBalance(publicKey: string) {
  const account = await server.loadAccount(publicKey);
  return account.balances;
}