# SPL STANDARD NFT SQUID

Simple Squid template for indexing SPL NFT. The solana SPL architecture treats NFTs as tokens with a integer supply of 1 having unique mint address with metadata pointing to an identity token Token (master collection). This indexer tracks all the associated token address and indexes all relevant transfers

## INSTALL SQD CLI

Install SQD CLI if you haven't [SQD Docs](https://docs.sqd.ai/sdk/quickstart/)

## SET UP

Clone the Repo & Set Up Environment.

create .env file and paste the code below

```
DB_NAME=postgres
DB_USER=postgres
DB_PASS=postgres
DB_PORT=23751

RPC_URL=https://api.mainnet-beta.solana.com
COLLECTION=C7on9fL8YFp5W6M7a6SvehMKBppauZXu2eYDTZG4BN2i

```

## This is a simple squid workflow

```bash
# Install dependencies
npm i

# BUILD, MIGRATE DB, and Run indexer
sqd process

# Serve to graphql endpoint - http://localhost:4000/graphql
sqd serve

```

For further details, please consult heavily commented [main.ts](./src/main.ts).
For even more details, see [Solana Indexing Docs](https://docs.subsquid.io/solana-indexing/)
