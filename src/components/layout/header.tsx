import { Activity } from "lucide-react";
import { MarketStatus } from "@/components/dashboard/market-status";
import { ConnectWallet } from "./connect-wallet";

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-4 border-b shrink-0 bg-background/80 backdrop-blur-sm sm:px-6 lg:px-8">
      <div className="flex items-center gap-2">
        <Activity className="h-6 w-6 text-primary" />
        <h1 className="text-lg font-semibold tracking-tight">Portfolio Pulse</h1>
      </div>
      <div className="flex items-center gap-4">
        <MarketStatus />
        <ConnectWallet />
      </div>
    </header>
  );
}
