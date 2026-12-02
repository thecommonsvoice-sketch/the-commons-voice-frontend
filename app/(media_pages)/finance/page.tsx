"use client";

import React from "react";
import { Landmark, RefreshCw } from "lucide-react";
import MarketIndices from "@/components/finance/MarketIndices";
import GoldSilverCard from "@/components/finance/GoldSilverCard";
import CryptoPrices from "@/components/finance/CryptoPrices";
import FinanceArticles from "@/components/finance/FinanceArticles";
import MoneyGuides from "@/components/finance/MoneyGuides";
import { LiveCurrencyBox } from "@/components/LiveCurrencyTicker";

export default function FinancePage() {
  return (
    <main className="relative p-6 max-w-7xl mx-auto">
      {/* Decorative background shapes */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-200/20 rounded-full -z-10 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-200/20 rounded-full -z-10 blur-3xl" />

      {/* Hero */}
      <header className="text-center mb-10">
        <span className="inline-flex items-center gap-2 font-sans text-[10px] uppercase font-extrabold tracking-[0.2em] text-[#15803D] bg-[#F0FDF4] border border-[#86EFAC] px-3 py-1 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse" />
          Markets · Money · Wealth
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3">
          Finance
        </h1>
        <p className="font-serif text-sm sm:text-base text-[#3C3835] max-w-2xl mx-auto leading-relaxed">
          Live indices, currencies, commodities and crypto — alongside our
          reporters&apos; coverage of the stories moving your money.
        </p>
      </header>

      {/* Market indices */}
      <div className="mb-8">
        <MarketIndices />
      </div>

      {/* FX + Metals + Crypto */}
      <section
        aria-label="Currencies, metals and crypto"
        className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-12"
      >
        <LiveCurrencyBox />
        <GoldSilverCard />
        <CryptoPrices />
      </section>

      {/* Divider */}
      <div className="flex items-center gap-3 mb-10">
        <div className="h-px flex-1 bg-[#E2D9CE]" />
        <Landmark className="w-4 h-4 text-[#68635D]" />
        <div className="h-px flex-1 bg-[#E2D9CE]" />
      </div>

      {/* Own finance articles */}
      <div className="mb-14">
        <FinanceArticles />
      </div>

      {/* Static guides */}
      <div className="mb-12">
        <MoneyGuides />
      </div>

      {/* Footer note */}
      <div className="flex items-center justify-center gap-2 mt-6 text-center text-[#68635D] font-sans text-[11px] uppercase tracking-widest">
        <RefreshCw className="w-3 h-3" />
        Market data refreshes automatically
      </div>
    </main>
  );
}
