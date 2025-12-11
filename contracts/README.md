# Blabla Smart Contracts

This directory contains the Foundry project for the Blabla token ($Bla) smart contract.

## Setup

1. Install Foundry:
```bash
curl -L https://foundry.paradigm.xyz | bash
foundryup
```

2. Install dependencies:
```bash
forge install OpenZeppelin/openzeppelin-contracts
```

3. Compile contracts:
```bash
forge build
```

4. Run tests:
```bash
forge test
```

## Deployment

1. Set up your `.env` file with:
   - `PRIVATE_KEY` - Your deployer private key
   - `RPC_URL` - Base network RPC URL

2. Deploy:
```bash
forge script script/Deploy.s.sol:DeployScript --rpc-url $RPC_URL --broadcast --verify
```

## Contract Overview

### BlaToken.sol

ERC-20 token with the following features:
- **Burn for Messages**: Users burn tokens to send voice messages
- **Reward Pool**: A portion of burned tokens goes to a reward pool
- **Scream Mode**: Bear Market mode that halves transmission costs
- **Popular Message Rewards**: Owner can reward popular messages from the pool

