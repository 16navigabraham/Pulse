//src/components/dashboard/market-status.tsx
"use client";

import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

type MarketStatus = "OPEN" | "CLOSED" | "LOADING";

export function MarketStatus() {
  const [status, setStatus] = useState<MarketStatus>("LOADING");

  useEffect(() => {
    const checkMarketStatus = () => {
      const now = new Date();
      const day = now.getUTCDay();
      const hour = now.getUTCHours();
      const minutes = now.getUTCMinutes();

      // Market hours: Monday to Friday, 9:30 AM to 4:00 PM ET
      // ET is UTC-4 during DST, UTC-5 during standard time.
      // We'll use a general window of 13:30 to 20:00 UTC.
      const isWeekday = day >= 1 && day <= 5;
      const isMarketHours = hour > 13 || (hour === 13 && minutes >= 30);
      const isBeforeClose = hour < 20;

      if (isWeekday && isMarketHours && isBeforeClose) {
        setStatus("OPEN");
      } else {
        setStatus("CLOSED");
      }
    };

    checkMarketStatus();
    // Check every minute
    const interval = setInterval(checkMarketStatus, 60000);

    return () => clearInterval(interval);
  }, []);

  const isOpen = status === "OPEN";

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        {status === "LOADING" ? (
          <div className="h-4 w-16 animate-pulse rounded-md bg-muted" />
        ) : (
          <>
            <span
              className={cn(
                "h-2.5 w-2.5 rounded-full",
                isOpen ? "bg-success animate-pulse" : "bg-destructive"
              )}
            />
            <span>US Market</span>
            <span className={cn(isOpen ? "text-success" : "text-destructive")}>
              {status}
            </span>
          </>
        )}
      </div>
      <div className="flex items-center gap-2 text-sm font-semibold">
        {isOpen ? (
          <Sun className="h-4 w-4 text-yellow-400" />
        ) : (
          <Moon className="h-4 w-4 text-blue-300" />
        )}
        <span>24/7 Crypto Trading</span>
      </div>
    </div>
  );
}
