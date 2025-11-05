
"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "../ui/skeleton";
import { useRaindex } from "@/hooks/use-raindex";
import { useEffect, useState } from "react";
import { getImage } from "@/lib/data";

export function Vaults() {
  const { vaults, loading, error } = useRaindex();

  const renderSkeleton = () => (
    Array.from({ length: 2 }).map((_, i) => (
        <div key={`skel-vault-${i}`}>
            <div className="grid grid-cols-2 md:grid-cols-4 items-center gap-4">
              <div className="flex items-center gap-4">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div>
                  <Skeleton className="h-5 w-32 mb-1" />
                  <Skeleton className="h-4 w-24" />
                </div>
              </div>
              <div className="text-left md:text-center">
                <Skeleton className="h-4 w-12 mb-1" />
                <Skeleton className="h-5 w-24" />
              </div>
              <div className="text-left md:text-center">
                <Skeleton className="h-4 w-8 mb-1" />
                <Skeleton className="h-5 w-16" />
              </div>
              <div className="flex gap-2 justify-end">
                <Skeleton className="h-9 w-24" />
                <Skeleton className="h-9 w-24" />
              </div>
            </div>
            {i < 1 && <Separator className="mt-6" />}
        </div>
    ))
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Vaults</CardTitle>
        <CardDescription>Your balances in Raindex vaults.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        {loading ? (
            renderSkeleton()
        ) : error ? (
            <div className="text-red-500 text-center">{error}</div>
        ) : (
        vaults.map((vault, index) => {
          // Placeholder for APY and name until available from SDK
          const vaultImage = getImage(vault.token.symbol === 'WETH' ? '4' : '6');

          return (
            <div key={vault.id}>
              <div className="grid grid-cols-2 md:grid-cols-4 items-center gap-4">
                <div className="flex items-center gap-4">
                  <Image
                    src={vaultImage.imageUrl}
                    alt={`${vault.token.symbol} logo`}
                    width={40}
                    height={40}
                    className="rounded-full"
                    data-ai-hint={vaultImage.imageHint}
                  />
                  <div>
                    <p className="font-semibold">{vault.token.label} Vault</p>
                    <p className="text-sm text-muted-foreground">{vault.token.symbol}</p>
                  </div>
                </div>
                <div className="text-left md:text-center">
                  <p className="text-sm text-muted-foreground">Balance</p>
                  <p className="font-mono font-semibold">
                    ${parseFloat(vault.balance.formattedBalance).toLocaleString()}
                  </p>
                </div>
                <div className="text-left md:text-center">
                  <p className="text-sm text-muted-foreground">APY</p>
                  <p className="font-semibold text-success">N/A</p>
                </div>
                <div className="flex gap-2 justify-end">
                  <Button variant="outline">Deposit</Button>
                  <Button variant="secondary">Withdraw</Button>
                </div>
              </div>
              {index < vaults.length - 1 && <Separator className="mt-6" />}
            </div>
          )
        }))}
      </CardContent>
    </Card>
  );
}
