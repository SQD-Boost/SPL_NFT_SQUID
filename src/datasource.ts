import { DataSourceBuilder, SolanaRpcClient } from "@subsquid/solana-stream";
import * as tokenProgram from "./abi/tokenTest";

export const dataSource = (assets: Set<string>) => {
  const mintsFilter =
    tokenProgram.instructions.transferChecked.accountSelection({
      tokenMint: Array.from(assets),
    });

  return new DataSourceBuilder()
    .setGateway("https://v2.archive.subsquid.io/network/solana-mainnet")
    .setRpc(
      process.env.SOLANA_NODE == null
        ? undefined
        : {
            client: new SolanaRpcClient({
              url: process.env.SOLANA_NODE,
            }),
            strideConcurrency: 10,
          }
    )
    .setBlockRange({ from: 299804550 })
    .setFields({
      block: {
        timestamp: true,
      },
      transaction: {
        signatures: true,
      },
      instruction: {
        programId: true,
        accounts: true,
        data: true,
      },
      tokenBalance: {
        preAmount: false,
        postAmount: false,
        preOwner: true,
        postOwner: true,
      },
    })
    .addInstruction({
      where: {
        programId: [tokenProgram.programId],
        d1: [tokenProgram.instructions.transferChecked.d1],
        ...mintsFilter,
        isCommitted: true,
      },
      include: {
        transaction: true,
        transactionInstructions: false,
        transactionTokenBalances: true,
      },
    })

    .build();
};
