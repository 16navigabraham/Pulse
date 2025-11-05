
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
import { activeOrdersData } from "@/lib/data";

export function ActiveOrders() {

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
            {activeOrdersData.map((order) => (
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
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
