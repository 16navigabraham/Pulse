
"use client";

import { useState, useEffect } from "react";
import { useRaindexClient } from "@/lib/rain-client";
import { RaindexOrder, RaindexVault } from "@rainlanguage/orderbook";

export const useRaindex = () => {
  const client = useRaindexClient();
  const [orders, setOrders] = useState<RaindexOrder[]>([]);
  const [vaults, setVaults] = useState<RaindexVault[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!client) {
      // client might be null on server-side render
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [ordersResult, vaultsResult] = await Promise.all([
          client.getOrders(),
          client.getVaults(),
        ]);

        if (ordersResult.error) {
          throw new Error(`Failed to get orders: ${ordersResult.error.readableMsg}`);
        }
        setOrders(ordersResult.value || []);

        if (vaultsResult.error) {
            throw new Error(`Failed to get vaults: ${vaultsResult.error.readableMsg}`);
        }
        setVaults(vaultsResult.value || []);

      } catch (e: any) {
        setError(e.message || "An unknown error occurred.");
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [client]);

  return { orders, vaults, loading, error };
};
