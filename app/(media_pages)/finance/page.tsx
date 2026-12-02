"use client";

import React from "react";
import MarketTicker from "@/components/finance/MarketTicker";
import MarketIndices from "@/components/finance/MarketIndices";
import GoldSilverCard from "@/components/finance/GoldSilverCard";
import CryptoPrices from "@/components/finance/CryptoPrices";
import FinanceArticles from "@/components/finance/FinanceArticles";
import MoneyGuides from "@/components/finance/MoneyGuides";
import { LiveCurrencyBox } from "@/components/LiveCurrencyTicker";

export default function FinancePage() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="w-full bg-[#FAF7F2] text-[#1A1715] min-h-screen">
      {/* Exchange-style scrolling tape */}
      <MarketTicker />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-6 sm:py-8">
        {/* ── FOLIO LINE ── */}
        <div className="flex flex-wrap items-center justify-between gap-y-1.5 border-b border-[#E2D9CE] pb-2 font-sans text-[10px] uppercase font-bold tracking-widest text-[#68635D]">
          <span>The Commons Voice · Financial Edition</span>
          <span className="hidden md:inline font-serif italic normal-case tracking-normal text-[11px]">
            {today}
          </span>
          <span className="flex items-center gap-1.5 text-[#15803D]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse" />
            Live Markets
          </span>
        </div>

        {/* ── MASTHEAD ── */}
        <header className="text-center pt-7 pb-6 mb-8 border-b-[3px] border-double border-[#1A1715]">
          <div className="flex items-center justify-center gap-3 mb-3 font-sans text-[10px] uppercase font-extrabold tracking-[0.3em] text-[#C2410C]">
            <span className="h-px w-10 bg-[#C2410C]" />
            Markets · Money · Wealth
            <span className="h-px w-10 bg-[#C2410C]" />
          </div>

          <h1 className="font-headline font-black text-[13vw] sm:text-7xl md:text-8xl leading-[0.9] tracking-tight text-[#1A1715]">
            FINANCE
          </h1>

          <p className="font-serif italic text-sm sm:text-base text-[#3C3835] max-w-2xl mx-auto mt-4 leading-relaxed">
            Live indices, currencies, commodities and crypto — alongside our
            reporters&apos; coverage of the stories moving your money.
          </p>
        </header>

        {/* ── THE MARKET BOARD ── */}
        <div className="mb-10">
          <MarketIndices />
        </div>

        {/* ── THE TAPE ── */}
        <section aria-label="Currencies, metals and crypto">
          <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-[#1A1715] pb-1.5 mb-4">
            <h2 className="font-headline text-xl sm:text-2xl font-black text-[#1A1715] tracking-tight flex items-center gap-2.5">
              <span className="font-sans text-[10px] uppercase tracking-widest bg-[#C2410C] text-white px-2 py-0.5 font-extrabold shrink-0">
                Tape
              </span>
              Currencies · Metals · Crypto
            </h2>
            <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-[#68635D] hidden sm:block">
              Indicative Rates
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <LiveCurrencyBox />
            <GoldSilverCard />
            <CryptoPrices />
          </div>
        </section>

        {/* ── ORNAMENT DIVIDER ── */}
        <div className="flex items-center gap-4 my-12">
          <div className="h-px flex-1 bg-[#D1C4B5]" />
          <span className="font-headline text-lg text-[#C2410C] leading-none">
            ❦
          </span>
          <div className="h-px flex-1 bg-[#D1C4B5]" />
        </div>

        {/* ── THE FINANCE DESK ── */}
        <div className="mb-14">
          <FinanceArticles />
        </div>

        {/* ── MONEY GUIDES ── */}
        <div className="mb-12">
          <MoneyGuides />
        </div>

        {/* ── FOLIO FOOTER ── */}
        <footer className="pt-4 border-t-2 border-[#1A1715] flex flex-wrap items-center justify-between gap-2 font-sans text-[10px] uppercase font-bold tracking-widest text-[#68635D]">
          <span>The Commons Voice · Financial Desk</span>
          <span className="hidden sm:inline">
            Quotes: Yahoo Finance · CoinGecko · Open Exchange Rates
          </span>
          <span className="font-serif italic normal-case tracking-normal">
            Information only — not investment advice
          </span>
        </footer>
      </main>
    </div>
  );
}
