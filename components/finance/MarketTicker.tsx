"use client";

import { useEffect, useRef, useState } from "react";
import {
  formatPrice,
  isPositive,
  useMarketData,
} from "./useMarketData";

export default function MarketTicker() {
  const { data } = useMarketData();
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [duration, setDuration] = useState(40);

  const quotes = [
    ...(data?.indices ?? []),
    ...(data?.commodities ?? []),
  ];

  useEffect(() => {
    if (!marqueeRef.current || quotes.length === 0) return;
    const totalWidth = marqueeRef.current.scrollWidth;
    const speed = window.innerWidth < 640 ? 60 : 140;
    setDuration(Math.max(18, totalWidth / speed));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const repeated = [...quotes, ...quotes];

  return (
    <div className="w-full border-b border-[#3C3835] bg-[#1A1715] text-[#FAF7F2] h-9">
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 h-full flex items-center gap-3 overflow-hidden whitespace-nowrap font-sans text-xs">
        <div className="flex-shrink-0 flex items-center gap-1.5 px-2 py-0.5 bg-[#C2410C] text-white text-[10px] font-extrabold uppercase tracking-widest">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white"></span>
          </span>
          <span>Market Tape</span>
        </div>

        <div className="overflow-hidden flex-1">
          {quotes.length > 0 ? (
            <div
              ref={marqueeRef}
              className="inline-block"
              style={{
                display: "inline-block",
                animation: `marquee ${duration}s linear infinite`,
              }}
            >
              {repeated.map((q, i) => {
                const up = isPositive(q.change);
                return (
                  <span key={`${q.symbol}-${i}`} className="mx-5 inline-block">
                    <span className="font-bold text-[#FAF7F2]">{q.name}</span>{" "}
                    <span className="font-mono text-[#E7E1D9]">
                      {formatPrice(q.price)}
                    </span>{" "}
                    <span
                      className={`font-bold ${
                        up ? "text-[#4ADE80]" : "text-[#F87171]"
                      }`}
                    >
                      {up ? "▲" : "▼"} {Math.abs(q.changePct).toFixed(2)}%
                    </span>
                  </span>
                );
              })}
            </div>
          ) : (
            <span className="text-[#A8A29E] italic font-serif">
              Connecting to the market wire…
            </span>
          )}
        </div>

        <span className="ml-auto shrink-0 hidden md:inline text-[11px] text-[#A8A29E] uppercase tracking-wider">
          Delayed Quotes
        </span>
      </div>

      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0%);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
