//src/components/dashboard/portfolio-chart.tsx
"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import { Line, LineChart, XAxis, YAxis, Tooltip } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { portfolioChartData } from "@/lib/data";
import { cn } from "@/lib/utils";

const chartConfig = {
  value: {
    label: "Value",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export function PortfolioChart() {
  const latestValue = portfolioChartData[portfolioChartData.length - 1].value;
  const initialValue = portfolioChartData[0].value;
  const percentageChange = ((latestValue - initialValue) / initialValue) * 100;
  const isPositiveChange = percentageChange >= 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Portfolio Value</CardTitle>
        <CardDescription>
          Your total portfolio value across all connected chains and vaults.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <div className="text-4xl font-bold font-mono">
            ${latestValue.toLocaleString()}
          </div>
          <div
            className={cn(
              "flex items-center gap-2 text-sm",
              isPositiveChange ? "text-success" : "text-destructive"
            )}
          >
            {isPositiveChange ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <TrendingDown className="h-4 w-4" />
            )}
            <span>
              {isPositiveChange ? "+" : ""}
              {percentageChange.toFixed(2)}% all time
            </span>
          </div>
        </div>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <LineChart
            accessibilityLayer
            data={portfolioChartData}
            margin={{
              top: 5,
              right: 10,
              left: 10,
              bottom: 0,
            }}
          >
            <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `$${Number(value) / 1000}k`}
            />
            <Tooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  indicator="dot"
                  labelFormatter={(label, payload) => {
                    return new Date(payload[0]?.payload.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    });
                  }}
                  formatter={(value) => `$${Number(value).toLocaleString()}`}
                />
              }
            />
            <Line
              dataKey="value"
              type="monotone"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
