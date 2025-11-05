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
  name: string;
  symbol: string;
  image: ImagePlaceholder;
  type: "Buy" | "Sell";
  amount: number;
  price: number;
};

export type Vault = {
  id: string;
  name: string;
  token: string;
  image: ImagePlaceholder;
  balance: number;
  apy: number;
};
