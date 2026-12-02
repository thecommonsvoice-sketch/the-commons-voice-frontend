"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import {
  formatPrice,
  getIndianMarketStatus,
  isPositive,
  useMarketData,
} from "./useMarketData";

export default function MarketIndices() {
  const { data, loading, error } = useMarketData();
  const indices = data?.indices ?? [];
  const status = getIndianMarketStatus();

  return (
    <section aria-label="Market indices">
      {/* Broadsheet section head */}
      <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-[#1A1715] pb-1.5 mb-4">
        <h2 className="font-headline text-xl sm:text-2xl font-black text-[#1A1715] tracking-tight flex items-center gap-2.5">
          <span className="font-sans text-[10px] uppercase tracking-widest bg-[#1A1715] text-[#FAF7F2] px-2 py-0.5 font-extrabold shrink-0">
            Board
          </span>
          The Market Board
        </h2>
        <div className="flex items-center gap-2 font-sans text-[10px] uppercase font-bold tracking-widest">
          <span
            className={`inline-flex items-center gap-1.5 px-2 py-0.5 border ${
              status.open
                ? "text-[#15803D] bg-[#F0FDF4] border-[#BBF7D0]"
                : "text-[#68635D] bg-[#F3EDE5] border-[#E2D9CE]"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                status.open ? "bg-[#16A34A] animate-pulse" : "bg-[#A8A29E]"
              }`}
            />
            {status.label}
          </span>
          <span className="text-[#68635D] bg-[#F3EDE5] px-2 py-0.5 border border-[#E2D9CE] hidden sm:inline">
            {data?.updatedAt
              ? `As of ${new Date(data.updatedAt).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}`
              : "Live Wire"}
          </span>
        </div>
      </div>

      {loading && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 border border-[#1A1715] bg-white">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="animate-pulse bg-[#F3EDE5] h-28 border-r border-b border-[#E2D9CE]"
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
        <p className="font-sans text-xs text-[#68635D] border border-dashed border-[#E2D9CE] p-4 bg-white">
          Index quotes are temporarily unavailable — the wire will reconnect
          automatically.
        </p>
      )}

      {!loading && indices.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 border border-[#1A1715] bg-white overflow-hidden">
          {indices.map((q) => {
            const up = isPositive(q.change);
            return (
              <div
                key={q.symbol}
                className="relative p-4 border-r border-b border-[#E2D9CE] last:border-r-0 hover:bg-[#F5EFEB] transition-colors group"
              >
                {/* Direction accent bar */}
                <span
                  className={`absolute top-0 left-0 w-full h-[3px] ${
                    up ? "bg-[#16A34A]" : "bg-[#DC2626]"
                  }`}
                />

                <div className="flex items-center justify-between mb-2 pt-1">
                  <span className="font-sans text-[10px] uppercase font-extrabold tracking-widest text-[#1A1715]">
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

                <div className="font-headline font-black text-[22px] leading-none text-[#1A1715] tracking-tight tabular-nums group-hover:text-[#C2410C] transition-colors">
                  {formatPrice(q.price)}
                </div>

                <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-dashed border-[#E2D9CE]">
                  <span
                    className={`font-sans text-[10px] font-bold tabular-nums ${
                      up ? "text-[#15803D]" : "text-[#B91C1C]"
                    }`}
                  >
                    {up ? "+" : ""}
                    {q.change.toFixed(2)} {q.currency}
                  </span>
                  <span className="font-sans text-[9px] uppercase tracking-wider text-[#A8A29E] font-bold">
                    {q.symbol.replace("^", "")}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <p className="font-sans text-[10px] uppercase tracking-widest text-[#68635D] mt-2 italic font-serif normal-case tracking-normal">
        Quotes delayed, for informational use only — not a trading feed.
      </p>
    </section>
  );
}
