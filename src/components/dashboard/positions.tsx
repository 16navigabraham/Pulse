
"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowUp, ArrowDown } from "lucide-react";
import { BaseIcon, ArbitrumIcon } from "@/components/icons";
import { positionsData } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { useRaindex } from "@/hooks/use-raindex";

export function Positions() {
  const { vaults, loading, error } = useRaindex();

  const renderSkeleton = () => (
    Array.from({ length: 4 }).map((_, i) => (
      <TableRow key={`skel-pos-${i}`}>
        <TableCell>
          <div className="flex items-center gap-3">
            <Skeleton className="h-8 w-8 rounded-full" />
            <div className="flex flex-col gap-1">
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
        </TableCell>
        <TableCell>
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-5 rounded-full" />
            <Skeleton className="h-4 w-16" />
          </div>
        </TableCell>
        <TableCell className="text-right">
          <Skeleton className="h-4 w-12 mx-auto" />
        </TableCell>
        <TableCell className="text-right">
          <Skeleton className="h-4 w-24 mx-auto" />
        </TableCell>
        <TableCell className="text-right">
          <Skeleton className="h-4 w-24 mx-auto" />
        </TableCell>
      </TableRow>
    ))
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Positions</CardTitle>
        <CardDescription>
          Aggregated from Base and Arbitrum networks.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Token</TableHead>
              <TableHead>Network</TableHead>
              <TableHead className="text-right">24h Change</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Value</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              renderSkeleton()
            ) : error ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-destructive">
                  Error loading positions: {error}
                </TableCell>
              </TableRow>
            ) : (
              positionsData.map((position) => (
                <TableRow key={position.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Image
                        src={position.image.imageUrl}
                        alt={`${position.name} logo`}
                        width={32}
                        height={32}
                        className="rounded-full"
                        data-ai-hint={position.image.imageHint}
                      />
                      <div>
                        <div className="font-medium">{position.symbol}</div>
                        <div className="text-xs text-muted-foreground">
                          {position.name}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {position.network === "Base" ? (
                        <BaseIcon className="h-5 w-5" />
                      ) : (
                        <ArbitrumIcon className="h-5 w-5" />
                      )}
                      {position.network}
                    </div>
                  </TableCell>
                  <TableCell
                    className={cn(
                      "text-right font-medium flex justify-end items-center gap-1",
                      position.change > 0 ? "text-success" : "text-destructive"
                    )}
                  >
                    {position.change > 0 ? (
                      <ArrowUp className="h-3 w-3" />
                    ) : (
                      <ArrowDown className="h-3 w-3" />
                    )}
                    {Math.abs(position.change)}%
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    {position.amount.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    ${position.value.toLocaleString()}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

