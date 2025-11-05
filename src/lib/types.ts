import type { RaindexOrder, RaindexVault } from "@rainlanguage/orderbook";

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export type PortfolioChartData = {
  date: string;
  value: number;
};

export type Position = {
  id: string;
  name: string;
  symbol: string;
  image: ImagePlaceholder;
  network: "Base" | "Arbitrum";
  change: number;
  amount: number;
  value: number;
};

export type ActiveOrder = RaindexOrder & {
  // Add any additional properties if needed, for now we extend the SDK type
  // For example, we might want to add a `type` property if the SDK doesn't provide it
  type: "Buy" | "Sell";
};


export type Vault = RaindexVault & {
  // Extend with properties from our original Vault type if they are not in RaindexVault
  name: string;
  token: string;
  image: ImagePlaceholder;
  apy: number;
};