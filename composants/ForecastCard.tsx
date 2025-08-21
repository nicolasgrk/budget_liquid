"use client";

import { useMemo } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

type Props = {
  monthLabel?: string;          // ex: "Août 2025"
  incomeSoFar?: number;         // revenus cumulés à date
  expensesSoFar?: number;       // dépenses cumulées à date (positif)
};

export default function ForecastCard({
  monthLabel,
  incomeSoFar = 3500,
  expensesSoFar = 1250,
}: Props) {
  const {
    daysInMonth, day,
    projIncome, projExpenses, projBalance
  } = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth(); // 0-11
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const day = now.getDate();

    // Projections linéaires simples
    const projIncome = (incomeSoFar / day) * daysInMonth;
    const projExpenses = (expensesSoFar / day) * daysInMonth;
    const projBalance = projIncome - projExpenses;

    return { daysInMonth, day, projIncome, projExpenses, projBalance };
  }, [incomeSoFar, expensesSoFar]);

  const fmt = (v: number) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(v);

  const month = monthLabel ??
    new Date().toLocaleDateString("fr-FR", { month: "long", year: "numeric" });

  return (
    <section className="glass-panel rounded-2xl p-4 sm:p-6">
      <header className="mb-3">
        <h3 className="font-semibold">Prévisions – {month}</h3>
        <p className="text-xs text-muted">Jour {new Date().getDate()} / {daysInMonth}</p>
      </header>

      <div className="grid grid-cols-3 gap-3 text-sm">
        <div className="glass-panel rounded-xl p-3 border border-white/10">
          <p className="text-muted">Revenus à date</p>
          <p className="mt-1 font-semibold text-emerald-400">{fmt(incomeSoFar)}</p>
        </div>
        <div className="glass-panel rounded-xl p-3 border border-white/10">
          <p className="text-muted">Dépenses à date</p>
          <p className="mt-1 font-semibold text-rose-400">-{fmt(expensesSoFar)}</p>
        </div>
        <div className="glass-panel rounded-xl p-3 border border-white/10">
          <p className="text-muted">Balance à date</p>
          <p className={`mt-1 font-semibold ${incomeSoFar - expensesSoFar >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
            {fmt(incomeSoFar - expensesSoFar)}
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
        <div className="rounded-xl p-3 bg-black/10 border border-white/10">
          <div className="flex items-center gap-2 text-muted">
            <TrendingUp size={16} /> Prévision revenus
          </div>
          <p className="mt-1 font-semibold">{fmt(projIncome)}</p>
        </div>
        <div className="rounded-xl p-3 bg-black/10 border border-white/10">
          <div className="flex items-center gap-2 text-muted">
            <TrendingDown size={16} /> Prévision dépenses
          </div>
          <p className="mt-1 font-semibold">-{fmt(projExpenses)}</p>
        </div>
        <div className="rounded-xl p-3 bg-black/10 border border-white/10">
          <p className="text-muted">Prévision balance</p>
          <p className={`mt-1 font-semibold ${projBalance >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
            {fmt(projBalance)}
          </p>
        </div>
      </div>

      <p className="mt-3 text-xs text-muted">
        Estimation linéaire basée sur le rythme actuel.
      </p>
    </section>
  );
}
