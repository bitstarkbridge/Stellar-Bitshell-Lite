# Architecture

## System Layers

- **CLI Layer**: Handles user commands and interfaces with the command-line interface using Commander.js.
- **Core Logic Layer**: Contains business logic for wallets, transactions, assets, and simulations.
- **Blockchain Interaction Layer**: Integrates with the Stellar SDK for interacting with the Stellar network.
- **Simulation Layer**: Provides mock implementations for cross-chain simulations like Bitcoin to Stellar bridging.