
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

export function Positions() {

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
            {positionsData.map((position) => (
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
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
