"use client";

import { useConnect } from "wagmi";
import { Button } from "@/components/ui/button";
import {
  CoinbaseWalletIcon,
  MetamaskIcon,
  WalletConnectIcon,
} from "../icons";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";

export function WalletOptions() {
  const { connectors, connect, error } = useConnect();
  const { toast } = useToast();

  useEffect(() => {
    if (error) {
      toast({
        variant: "destructive",
        title: "Failed to connect wallet",
        description: error.message,
      });
    }
  }, [error, toast]);

  const walletIcons: { [key: string]: JSX.Element } = {
    "Coinbase Wallet": <CoinbaseWalletIcon className="h-8 w-8" />,
    MetaMask: <MetamaskIcon className="h-8 w-8" />,
    WalletConnect: <WalletConnectIcon className="h-8 w-8" />,
  };

  const metamaskConnector = connectors.find((c) => c.name === "MetaMask");

  return (
    <div className="grid grid-cols-2 gap-4">
      {connectors
        .filter((c) => c.name !== 'Injected') // Filter out the generic "Injected"
        .map((connector) => (
        <Button
          key={connector.uid}
          onClick={() => connect({ connector })}
          variant="outline"
          className="h-auto py-4 flex flex-col gap-2 items-center justify-center"
        >
          {walletIcons[connector.name] || (
            <div className="h-8 w-8 bg-muted rounded-full" />
          )}
          <span className="text-sm font-medium">{connector.name}</span>
        </Button>
      ))}
       {metamaskConnector?.name === 'MetaMask' && !window.ethereum && (
         <a href="https://metamask.io/download/" target="_blank" rel="noreferrer" className="col-span-2">
            <Button variant="ghost" className="w-full">
                Install MetaMask
            </Button>
         </a>
      )}
    </div>
  );
}