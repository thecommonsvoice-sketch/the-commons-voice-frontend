"use client";

import { Gem } from "lucide-react";
import {
  formatPrice,
  isPositive,
  useMarketData,
} from "./useMarketData";

export default function GoldSilverCard() {
  const { data, loading, error } = useMarketData();
  const commodities = data?.commodities ?? [];

  return (
    <div className="bg-[#FFFBEB] p-5 border-2 border-[#FDE68A] shadow-xs h-full">
      <div className="flex items-center justify-between border-b border-[#FDE68A] pb-2 mb-3.5">
        <span className="font-sans text-[10px] uppercase font-extrabold tracking-wider text-[#92400E] flex items-center gap-1.5">
          <Gem className="w-3.5 h-3.5" />
          Precious Metals
        </span>
        <span className="font-sans text-[9px] uppercase font-bold tracking-widest text-[#92400E] bg-[#FEF3C7] px-2 py-0.5 border border-[#FDE68A]">
          {loading ? "Loading…" : "Commodity Wire"}
        </span>
      </div>

      {error && !loading && (
        <p className="font-sans text-[11px] text-[#B91C1C]">
          Metal quotes unavailable right now.
        </p>
      )}

      {loading && (
        <div className="grid grid-cols-2 gap-2.5">
          {[...Array(2)].map((_, i) => (
            <div
              key={i}
              className="animate-pulse bg-[#FEF3C7] h-20 border border-[#FDE68A]"
            />
          ))}
        </div>
      )}

      {!loading && !error && commodities.length === 0 && (
        <p className="font-sans text-[11px] text-[#92400E]">
          No metal quotes available.
        </p>
      )}

      {!loading && commodities.length > 0 && (
        <div className="grid grid-cols-2 gap-2.5 text-xs">
          {commodities.map((q) => {
            const up = isPositive(q.change);
            return (
              <div
                key={q.symbol}
                className="bg-white p-2.5 border border-[#FDE68A] shadow-2xs hover:border-[#D97706] transition-colors"
              >
                <span className="text-[10px] text-[#64748B] font-bold uppercase font-sans block tracking-wider">
                  {q.name}
                  <span className="text-[#9CA3AF] font-normal">
                    {" "}
                    / {q.currency}
                  </span>
                </span>
                <div className="font-serif font-black text-[15px] text-[#0F172A] mt-0.5">
                  {formatPrice(q.price)}
                </div>
                <span
                  className={`text-[9.5px] font-bold font-sans inline-flex items-center gap-1 ${
                    up ? "text-[#15803D]" : "text-[#B91C1C]"
                  }`}
                >
                  ● {up ? "+" : ""}
                  {q.changePct.toFixed(2)}% today
                </span>
              </div>
            );
          })}
        </div>
      )}

      <p className="font-sans text-[9px] uppercase tracking-widest text-[#92400E]/70 mt-3">
        Indicative futures prices
      </p>
    </div>
  );
}
