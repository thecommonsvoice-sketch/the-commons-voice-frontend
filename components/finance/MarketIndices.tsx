"use client";

import { Activity, ArrowDownRight, ArrowUpRight } from "lucide-react";
import {
  formatPrice,
  isPositive,
  useMarketData,
} from "./useMarketData";

export default function MarketIndices() {
  const { data, loading, error } = useMarketData();
  const indices = data?.indices ?? [];

  return (
    <section aria-label="Market indices">
      <div className="flex items-center justify-between border-b border-[#E2D9CE] pb-2 mb-4">
        <h2 className="font-sans text-xs uppercase font-extrabold tracking-widest text-[#3C3835] flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-[#C2410C]" />
          Market Indices
        </h2>
        <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-[#68635D] bg-[#F3EDE5] px-2 py-0.5 border border-[#E2D9CE]">
          {data?.updatedAt
            ? `Updated ${new Date(data.updatedAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}`
            : "Live"}
        </span>
      </div>

      {loading && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="animate-pulse bg-[#F3EDE5] h-24 rounded-none border border-[#E2D9CE]"
            />
          ))}
        </div>
      )}

      {error && !loading && (
        <p className="font-sans text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] p-3">
          {error}
        </p>
      )}

      {!loading && !error && indices.length === 0 && (
        <p className="font-sans text-xs text-[#68635D]">
          Index quotes are temporarily unavailable.
        </p>
      )}

      {!loading && indices.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {indices.map((q) => {
            const up = isPositive(q.change);
            return (
              <div
                key={q.symbol}
                className="bg-[#FAF7F2] border border-[#E2D9CE] p-3.5 hover:border-[#1A1715] transition-colors"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-sans text-[10px] uppercase font-extrabold tracking-widest text-[#68635D]">
                    {q.name}
                  </span>
                  <span
                    className={`inline-flex items-center gap-0.5 font-sans text-[10px] font-bold ${
                      up ? "text-[#15803D]" : "text-[#B91C1C]"
                    }`}
                  >
                    {up ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                    {Math.abs(q.changePct).toFixed(2)}%
                  </span>
                </div>
                <div className="font-serif font-black text-lg text-[#1A1715] tracking-tight">
                  {formatPrice(q.price)}
                </div>
                <div
                  className={`font-sans text-[10px] font-semibold mt-0.5 ${
                    up ? "text-[#15803D]" : "text-[#B91C1C]"
                  }`}
                >
                  {up ? "+" : ""}
                  {q.change.toFixed(2)}{" "}
                  <span className="text-[#68635D] font-normal">
                    {q.currency}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
