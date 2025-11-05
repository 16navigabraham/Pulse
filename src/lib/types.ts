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

export type ActiveOrder = {
  id: string;
  symbol: string;
  type: "Buy" | "Sell";
  amount: number;
  price: number;
  image: ImagePlaceholder;
};

export type Vault = {
  id: string;
  name: string;
  token: string;
  image: ImagePlaceholder;
  balance: number;
  apy: number;
};
