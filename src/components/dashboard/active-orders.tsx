
"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useRaindex } from "@/hooks/use-raindex";
import { Skeleton } from "../ui/skeleton";
import { getImage } from "@/lib/data";
import { ActiveOrder } from "@/lib/types";
import { useMemo } from "react";

export function ActiveOrders() {
  const { orders, loading, error } = useRaindex();

  const activeOrdersData = useMemo(() => {
    if (!orders) return [];
    // The SDK gives us orders, but we might need to map them to fit the UI needs.
    // For now, let's assume a simple mapping and add a 'type' for UI rendering.
    // This part will likely need refinement based on real data structure.
    return orders.map(order => ({
      ...order,
      type: Math.random() > 0.5 ? 'Buy' : 'Sell',
      name: order.inputsList.items[0]?.token.name || 'Unknown',
      symbol: order.inputsList.items[0]?.token.symbol || 'N/A',
      image: getImage('5'), // Placeholder, ideally derived from token
      amount: order.inputsList.items[0]?.balance.toFloat() || 0,
      price: order.outputsList.items[0]?.balance.toFloat() || 0, // Simplified price logic
    })) as ActiveOrder[];
  }, [orders]);

  const renderSkeleton = () => (
    Array.from({ length: 3 }).map((_, i) => (
      <TableRow key={`skel-order-${i}`}>
        <TableCell>
          <div className="flex items-center gap-3">
            <Skeleton className="h-8 w-8 rounded-full" />
            <div className="flex flex-col gap-1">
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-4 w-10" />
            </div>
          </div>
        </TableCell>
        <TableCell className="text-right">
          <Skeleton className="h-4 w-16" />
        </TableCell>
        <TableCell className="text-right">
          <Skeleton className="h-4 w-20" />
        </TableCell>
        <TableCell className="flex justify-center gap-2">
          <Skeleton className="h-8 w-20" />
          <Skeleton className="h-8 w-20" />
        </TableCell>
      </TableRow>
    ))
  );


  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Token</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-center">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              renderSkeleton()
            ) : error ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-destructive">
                  Error loading orders: {error}
                </TableCell>
              </TableRow>
            ) : (
              activeOrdersData.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Image
                        src={order.image.imageUrl}
                        alt={`${order.symbol} logo`}
                        width={32}
                        height={32}
                        className="rounded-full"
                        data-ai-hint={order.image.imageHint}
                      />
                      <div>
                        <div className="font-medium">{order.symbol}</div>
                        <Badge
                          variant="outline"
                          className={
                            order.type === "Buy"
                              ? "border-transparent bg-success/20 text-success hover:bg-success/30"
                              : "border-transparent bg-destructive/20 text-destructive hover:bg-destructive/30"
                          }
                        >
                          {order.type}
                        </Badge>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    {order.amount.toFixed(4)}
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    ${order.price.toLocaleString()}
                  </TableCell>
                  <TableCell className="flex justify-center gap-2">
                    <Button variant="outline" size="sm">
                      Modify
                    </Button>
                    <Button variant="destructive" size="sm">
                      Cancel
                    </Button>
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
