"use client";

import { RaindexClient } from "@rainlanguage/orderbook";
import { RAIN_SDK_CONFIG_YAML } from "./rain-config";
import { useMemo } from "react";

// This is a singleton to ensure we only have one instance of the client.
let raindexClient: RaindexClient | null = null;

const getRaindexClient = () => {
  if (typeof window === "undefined") {
    // RaindexClient might depend on browser APIs, so we only run it on the client.
    return null;
  }
  if (!raindexClient) {
    const result = RaindexClient.new([RAIN_SDK_CONFIG_YAML]);
    if (result.error) {
      console.error("Failed to initialize Raindex Client:", result.error.readableMsg);
      // In a real app, you might want to show this error to the user
      return null;
    }
    raindexClient = result.value;
  }
  return raindexClient;
};


export const useRaindexClient = () => {
    // useMemo ensures that we are not re-creating the client on every render.
    const client = useMemo(() => getRaindexClient(), []);
    return client;
}
