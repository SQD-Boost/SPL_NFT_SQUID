import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { dasApi } from "@metaplex-foundation/digital-asset-standard-api";
import { config } from "dotenv";
config();

const collection = process.env.COLLECTION as string;
const rpc_url = process.env.RPC_URL as string;

export const getAssets = async (page: number) => {
  const umi = createUmi(rpc_url).use(dasApi());
  const assets = await umi.rpc.getAssetsByGroup({
    groupKey: "collection",
    groupValue: collection,
    page,
  });
  return assets;
};
