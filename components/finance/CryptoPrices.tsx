"use client";

import { useEffect, useState } from "react";
import { Bitcoin } from "lucide-react";

interface CryptoRow {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number | null;
}

const COINS = ["bitcoin", "ethereum", "tether", "binancecoin", "ripple"];
const COIN_META: Record<string, { name: string; symbol: string }> = {
  bitcoin: { name: "Bitcoin", symbol: "BTC" },
  ethereum: { name: "Ethereum", symbol: "ETH" },
  tether: { name: "Tether", symbol: "USDT" },
  binancecoin: { name: "BNB", symbol: "BNB" },
  ripple: { name: "XRP", symbol: "XRP" },
};

function formatUsd(value: number): string {
  if (!Number.isFinite(value)) return "--";
  if (value >= 1000) {
    return value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    });
  }
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: value < 1 ? 4 : 2,
  });
}

export default function CryptoPrices() {
  const [rows, setRows] = useState<CryptoRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchCrypto() {
      try {
        const ids = COINS.join(",");
        const res = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`,
          { cache: "no-store" }
        );
        if (!res.ok) throw new Error("Crypto service unavailable");
        const data: Record<
          string,
          { usd?: number; usd_24h_change?: number }
        > = await res.json();

        if (!isMounted) return;

        const mapped: CryptoRow[] = COINS.filter((id) => data[id]?.usd).map(
          (id) => ({
            id,
            symbol: COIN_META[id]?.symbol ?? id.toUpperCase(),
            name: COIN_META[id]?.name ?? id,
            price: data[id].usd as number,
            change24h:
              typeof data[id].usd_24h_change === "number"
                ? (data[id].usd_24h_change as number)
                : null,
          })
        );
        setRows(mapped);
        setError(null);
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : "Crypto prices unavailable"
          );
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchCrypto();
    const interval = setInterval(fetchCrypto, 120_000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="bg-[#EFF6FF] p-5 border-2 border-[#BFDBFE] shadow-xs h-full">
      <div className="flex items-center justify-between border-b border-[#BFDBFE] pb-2 mb-3.5">
        <span className="font-sans text-[10px] uppercase font-extrabold tracking-wider text-[#1E40AF] flex items-center gap-1.5">
          <Bitcoin className="w-3.5 h-3.5" />
          Crypto Watch
        </span>
        <span className="font-sans text-[9px] uppercase font-bold tracking-widest text-[#1E40AF] bg-[#DBEAFE] px-2 py-0.5 border border-[#BFDBFE]">
          {loading ? "Loading…" : "24h Change"}
        </span>
      </div>

      {error && (
        <p className="font-sans text-[11px] text-[#B91C1C]">{error}</p>
      )}

      {loading && !error && (
        <div className="grid grid-cols-1 gap-2">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="animate-pulse bg-[#DBEAFE] h-9 border border-[#BFDBFE]"
            />
          ))}
        </div>
      )}

      {!loading && !error && rows.length === 0 && (
        <p className="font-sans text-[11px] text-[#1E40AF]">
          No crypto quotes available.
        </p>
      )}

      {!loading && rows.length > 0 && (
        <ul className="space-y-1.5">
          {rows.map((coin) => {
            const up = (coin.change24h ?? 0) >= 0;
            return (
              <li
                key={coin.id}
                className="flex items-center justify-between bg-white px-2.5 py-2 border border-[#BFDBFE] hover:border-[#2563EB] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="font-sans text-[10px] font-extrabold text-[#1E40AF] bg-[#DBEAFE] w-9 h-5 flex items-center justify-center">
                    {coin.symbol}
                  </span>
                  <span className="font-sans text-[11px] font-bold text-[#0F172A]">
                    {coin.name}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[11.5px] font-bold text-[#0F172A]">
                    {formatUsd(coin.price)}
                  </span>
                  {coin.change24h !== null && (
                    <span
                      className={`font-sans text-[10px] font-bold w-14 text-right ${
                        up ? "text-[#15803D]" : "text-[#B91C1C]"
                      }`}
                    >
                      {up ? "+" : ""}
                      {coin.change24h.toFixed(2)}%
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <p className="font-sans text-[9px] uppercase tracking-widest text-[#1E40AF]/70 mt-3">
        Prices indicative, not investment advice
      </p>
    </div>
  );
}
