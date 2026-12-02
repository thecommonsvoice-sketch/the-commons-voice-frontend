"use client";

import { useCallback, useEffect, useState } from "react";

export interface MarketQuote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePct: number;
  currency: string;
}

export interface MarketPayload {
  indices: MarketQuote[];
  commodities: MarketQuote[];
  updatedAt: string;
}

// Module-level cache so MarketIndices and GoldSilverCard share one fetch
let cached: MarketPayload | null = null;
let cacheAt = 0;
const CLIENT_TTL = 60_000;

export function useMarketData() {
  const [data, setData] = useState<MarketPayload | null>(cached);
  const [loading, setLoading] = useState(!cached);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const base = process.env.NEXT_PUBLIC_API_URL || "";
      const res = await fetch(`${base}/finance/market`, { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to fetch market data");
      const payload: MarketPayload = await res.json();
      cached = payload;
      cacheAt = Date.now();
      setData(payload);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Market data unavailable");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (cached && Date.now() - cacheAt < CLIENT_TTL) {
      setLoading(false);
    } else {
      load();
    }

    // Auto-refresh every minute while the page is open
    const interval = setInterval(load, 60_000);
    return () => clearInterval(interval);
  }, [load]);

  return { data, loading, error, reload: load };
}

export function formatPrice(value: number): string {
  if (!Number.isFinite(value)) return "--";
  if (value >= 1000) {
    return value.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: value < 1 ? 4 : 2,
  });
}

export function isPositive(change: number): boolean {
  return change >= 0;
}

/** NSE market hours: Mon–Fri, 9:15–15:30 IST */
export function getIndianMarketStatus(
  now: Date = new Date()
): { open: boolean; label: string } {
  try {
    const ist = new Date(
      now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
    );
    const day = ist.getDay();
    const mins = ist.getHours() * 60 + ist.getMinutes();
    const weekday = day >= 1 && day <= 5;
    const open = weekday && mins >= 9 * 60 + 15 && mins <= 15 * 60 + 30;
    return { open, label: open ? "NSE Open" : "NSE Closed" };
  } catch {
    return { open: false, label: "NSE" };
  }
}
