# Mint NFT Using Metaplex

A tiny playground to mint a single NFT on Solana.

## Install

Install dependencies:

```bash
npm install
```

## Usage

```bash
npx ts-node src/mintNft.ts
```

`Please load your local keypair in the code before running`

## Problems with current trading approach

We are currently trading NFTs in discord by pasting each other's wallet pubkey in hope that the other person hold their ends bargain. To be honest this approach is risky and comes with various problems.

### Problems with manual NFT trading

- Trust Issues: The biggest problem is comes with trusting an unknown person and getting scammed. It could end in one of two ways either losing your NFT or your SOL.

- No Atomic Transaction: This process is consists of two steps. One, You sending your SOL/NFT. Two, The other party sending their SOL/NFT. These two steps happens one by one and not together. So one party can fail to deliver after receiving payment.

- Manual Coordination: Both parties must manually exchange wallet addresses, confirm transaction, verify mint. One small mistake in copying the full address can lead to permanent loss


### Solution

**Escrow Program**

An Onchain escrow program can easily solve the above mentioned problems by bringing the followings:

- Trustless Transaction: Neither party can cheat
- Atomicity: Either both payments happen or nothing happens
- Transparent: Everything is visible onchain

In short, an escrow program brings fairness, security, and automation to NFT trading thus removing the need for trust between parties.


