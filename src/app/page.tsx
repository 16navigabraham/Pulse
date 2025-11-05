import { ConnectWallet } from "@/components/layout/connect-wallet";
import { Button } from "@/components/ui/button";
import { Activity } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-4 border-b shrink-0 bg-background/80 backdrop-blur-sm sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Activity className="h-6 w-6 text-primary" />
          <h1 className="text-lg font-semibold tracking-tight">
            Portfolio Pulse
          </h1>
        </div>
        <Button asChild>
          <Link href="/dashboard">Go to Dashboard</Link>
        </Button>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center text-center p-4">
        <div className="max-w-2xl">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            The Ultimate Crypto Portfolio Tracker
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Get a unified view of all your crypto assets across different chains and protocols. Track your performance, manage your positions, and discover new opportunities.
          </p>
          <div className="mt-8">
            <ConnectWallet />
          </div>
        </div>
      </main>
    </div>
  );
}
