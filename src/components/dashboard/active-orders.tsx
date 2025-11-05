//src/components/dashboard/active-orders.tsx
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
import { Skeleton } from "../ui/skeleton";
import { getImage } from "@/lib/data";
import { useMemo, useState, useEffect } from "react";

const mockOrders = [
    {
        id: 'order-1',
        symbol: 'ETH',
        type: 'Buy',
        amount: 1.5,
        price: 3500,
        image: getImage('4'),
    },
    {
        id: 'order-2',
        symbol: 'BTC',
        type: 'Sell',
        amount: 0.2,
        price: 65000,
        image: getImage('3'),
    },
     {
        id: 'order-3',
        symbol: 'AAPL',
        type: 'Buy',
        amount: 10,
        price: 210,
        image: getImage('1'),
    }
]

export function ActiveOrders() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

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
            ) : (
              mockOrders.map((order) => (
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
