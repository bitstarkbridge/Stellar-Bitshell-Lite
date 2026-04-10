# CLI Usage

## Example Commands

- `stellar-bitshell wallet:create` - Creates a new Stellar wallet and displays the public and secret keys.
- `stellar-bitshell wallet:balance <publicKey>` - Retrieves and displays the balance for the given public key.
- `stellar-bitshell payment:send <destination> <amount> -s <secret>` - Sends a payment of XLM to the specified destination using the secret key.
- `stellar-bitshell asset:create <code> <issuer> -s <secret>` - Creates a custom asset (placeholder implementation).
- `stellar-bitshell simulate:bridge <btcTxHash>` - Simulates a Bitcoin to Stellar bridging process.