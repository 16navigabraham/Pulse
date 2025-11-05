import type {
  PortfolioChartData,
  Position,
  ActiveOrder,
  Vault,
  ImagePlaceholder,
} from "@/lib/types";
import placeholderJson from "./placeholder-images.json";

const placeholderImages: ImagePlaceholder[] = placeholderJson.placeholderImages;

const getImage = (id: string): ImagePlaceholder => {
  const img = placeholderImages.find((p) => p.id === id);
  if (!img) {
    // Fallback in case image is not found
    return {
      id: "fallback",
      description: "Fallback image",
      imageUrl: "https://picsum.photos/seed/fallback/40/40",
      imageHint: "abstract pattern",
    };
  }
  return img;
};

export const portfolioChartData: PortfolioChartData[] = [
  { date: "2024-05-01", value: 45231 },
  { date: "2024-05-05", value: 46123 },
  { date: "2024-05-10", value: 48345 },
  { date: "2024-05-15", value: 47987 },
  { date: "2024-05-20", value: 51021 },
  { date: "2024-05-25", value: 52341 },
  { date: "2024-05-30", value: 53102 },
  { date: "2024-06-04", value: 55432 },
  { date: "2024-06-09", value: 56980 },
  { date: "2024-06-14", value: 58123 },
];

export const positionsData: Position[] = [
  {
    id: "1",
    name: "Apple Inc.",
    symbol: "AAPL",
    image: getImage("1"),
    network: "Base",
    change: 1.25,
    amount: 50.5,
    value: 10554.75,
  },
  {
    id: "2",
    name: "Tesla, Inc.",
    symbol: "TSLA",
    image: getImage("2"),
    network: "Arbitrum",
    change: -2.3,
    amount: 100,
    value: 17700,
  },
  {
    id: "3",
    name: "Bitcoin",
    symbol: "BTC",
    image: getImage("3"),
    network: "Base",
    change: 5.78,
    amount: 0.25,
    value: 16250,
  },
  {
    id: "4",
    name: "Ethereum",
    symbol: "ETH",
    image: getImage("4"),
    network: "Arbitrum",
    change: 3.45,
    amount: 3.5,
    value: 12250,
  },
];

export const activeOrdersData: ActiveOrder[] = [
  {
    id: "ord1",
    name: "Chainlink",
    symbol: "LINK",
    image: getImage("5"),
    type: "Buy",
    amount: 200,
    price: 13.5,
  },
  {
    id: "ord2",
    name: "Apple Inc.",
    symbol: "AAPL",
    image: getImage("1"),
    type: "Sell",
    amount: 10,
    price: 215,
  },
  {
    id: "ord3",
    name: "Ethereum",
    symbol: "ETH",
    image: getImage("4"),
    type: "Buy",
    amount: 1,
    price: 3400,
  },
];

export const vaultsData: Vault[] = [
  {
    id: "v1",
    name: "USDC Yield Vault",
    token: "USD Coin",
    image: getImage("6"),
    balance: 15234.89,
    apy: 4.5,
  },
  {
    id: "v2",
    name: "ETH Liquidity Vault",
    token: "Ethereum",
    image: getImage("4"),
    balance: 12250,
    apy: 8.2,
  },
];
