import { PiggyBank, Receipt, TrendingUp, Landmark } from "lucide-react";

const guides = [
  {
    icon: PiggyBank,
    numeral: "I.",
    title: "Budgeting Basics",
    summary:
      "The 50/30/20 rule split between needs, wants and savings — and how to track your monthly cash flow without spreadsheets taking over your life.",
    points: [
      "Give every rupee a job before the month starts",
      "Review subscriptions you stopped using",
      "Keep a small emergency buffer in a sweep account",
    ],
  },
  {
    icon: Receipt,
    numeral: "II.",
    title: "Tax Saving (80C)",
    summary:
      "Legitimate ways to reduce your taxable income under Section 80C and related sections, updated for the current financial year.",
    points: [
      "EPF, PPF, ELSS and life insurance all count toward 80C",
      "Home loan principal and tuition fees are often missed",
      "Section 80D covers health insurance premiums",
    ],
  },
  {
    icon: TrendingUp,
    numeral: "III.",
    title: "SIP & Mutual Funds",
    summary:
      "How systematic investment plans average out market volatility, and how to choose between index, flexi-cap and debt funds.",
    points: [
      "Start small and increase with every salary hike",
      "Expense ratio matters more than past returns",
      "Stay invested through at least one full market cycle",
    ],
  },
  {
    icon: Landmark,
    numeral: "IV.",
    title: "Gold vs Fixed Deposit",
    summary:
      "Where safer instruments beat gold and where gold wins — evaluating returns, liquidity and taxation side by side.",
    points: [
      "Sovereign gold bonds carry a coupon on top of price moves",
      "Bank FDs are insured; market gold is not",
      "Ladder FDs so you never lock everything at once",
    ],
  },
];

export default function MoneyGuides() {
  return (
    <section aria-label="Money guides">
      {/* Broadsheet section head */}
      <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-[#1A1715] pb-1.5 mb-5">
        <h2 className="font-headline text-xl sm:text-2xl font-black text-[#1A1715] tracking-tight flex items-center gap-2.5">
          <span className="font-sans text-[10px] uppercase tracking-widest bg-[#C2410C] text-white px-2 py-0.5 font-extrabold shrink-0">
            Primer
          </span>
          Money Guides
        </h2>
        <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-[#68635D] hidden sm:block">
          Explainers · Not Advice
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
        {guides.map(({ icon: Icon, numeral, title, summary, points }) => (
          <article
            key={title}
            className="group border-t-2 border-[#1A1715] pt-4 hover:border-[#C2410C] transition-colors"
          >
            <div className="flex items-baseline gap-3 mb-2">
              <span className="font-headline text-2xl font-black text-[#C2410C] leading-none shrink-0">
                {numeral}
              </span>
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon className="w-4 h-4 text-[#68635D] shrink-0 group-hover:text-[#C2410C] transition-colors" />
                <h3 className="font-headline text-lg sm:text-xl font-bold text-[#1A1715] group-hover:text-[#C2410C] transition-colors leading-tight">
                  {title}
                </h3>
              </div>
            </div>

            <p className="font-serif text-sm text-[#3C3835] leading-relaxed mb-3 pl-0 sm:pl-[calc(1.5rem+0.75rem)]">
              {summary}
            </p>

            <ul className="space-y-1.5 pl-0 sm:pl-[calc(1.5rem+0.75rem)]">
              {points.map((point) => (
                <li
                  key={point}
                  className="font-sans text-[11.5px] text-[#68635D] flex items-start gap-2"
                >
                  <span className="text-[#C2410C] font-bold mt-px">—</span>
                  {point}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="font-serif italic text-xs text-[#68635D] mt-6 pt-3 border-t border-[#E2D9CE]">
        For information only — consult a registered financial adviser before
        investing.
      </p>
    </section>
  );
}
