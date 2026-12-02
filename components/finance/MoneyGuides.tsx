import { Landmark, PiggyBank, Receipt, TrendingUp } from "lucide-react";

const guides = [
  {
    icon: PiggyBank,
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
      <div className="flex items-center justify-between border-b border-[#E2D9CE] pb-2 mb-4">
        <h2 className="font-sans text-xs uppercase font-extrabold tracking-widest text-[#3C3835]">
          Money Guides
        </h2>
        <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-[#68635D] bg-[#F3EDE5] px-2 py-0.5 border border-[#E2D9CE]">
          Explainers
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {guides.map(({ icon: Icon, title, summary, points }) => (
          <article
            key={title}
            className="bg-[#FAF7F2] border border-[#E2D9CE] p-5 hover:border-[#1A1715] transition-colors"
          >
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="w-8 h-8 bg-[#1A1715] text-[#FAF7F2] flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4" />
              </span>
              <h3 className="font-serif font-black text-base text-[#1A1715]">
                {title}
              </h3>
            </div>
            <p className="font-serif text-sm text-[#3C3835] leading-relaxed mb-3">
              {summary}
            </p>
            <ul className="space-y-1.5">
              {points.map((point) => (
                <li
                  key={point}
                  className="font-sans text-[11.5px] text-[#68635D] flex items-start gap-2"
                >
                  <span className="text-[#C2410C] font-bold mt-px">›</span>
                  {point}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="font-sans text-[10px] uppercase tracking-widest text-[#68635D] mt-4">
        For information only — not investment advice
      </p>
    </section>
  );
}
