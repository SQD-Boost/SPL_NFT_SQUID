import { getAssets } from "./metaplex";

interface Element {
  id: string;
}

// extract all the associated tokenAddress (asset IDs) to a master collection
export const getTokenAddresses = async (): Promise<Set<string> | undefined> => {
  try {
    console.log("Extracting token addresses from metaplex API...");
    let page = 1; //metaplex page starts with 1

    const tokenAddresses = new Set("");

    while (true) {
      const assets = await getAssets(page);

      if (!assets.items.length) {
        break;
      }

      console.log(
        `Extracted ${assets.total} Token addresses on page ${assets.page} `
      );

      assets.items.forEach((element: Element) => {
        tokenAddresses.add(element.id);
      });

      page++;
    }
    return tokenAddresses;
  } catch (error) {
    console.log("error from getTokenaddresses", error);
    return;
  }
};
