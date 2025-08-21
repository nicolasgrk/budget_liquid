"use client";

import { PiggyBank } from "lucide-react";

type Props = {
  title?: string;
  target?: number;     // objectif total
  current?: number;    // atteint
  deadlineLabel?: string; // ex: "Déc 2025"
};

export default function SavingsGoalCard({
  title = "Objectif d’épargne",
  target = 5000,
  current = 1200,
  deadlineLabel = "Déc 2025",
}: Props) {
  const pct = Math.min(100, Math.round((current / target) * 100));
  const size = 120;
  const stroke = 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - pct / 100);

  const fmt = (v: number) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(v);

  return (
    <section className="glass-panel rounded-2xl p-4 sm:p-6">
      <header className="flex items-center gap-2 mb-3">
        <PiggyBank size={18} className="opacity-80" />
        <h3 className="font-semibold">{title}</h3>
      </header>

      <div className="flex items-center gap-6">
        {/* Progress circulaire */}
        <div className="relative w-[120px] h-[120px]">
          <svg width={size} height={size} className="-rotate-90">
            <circle
              cx={size/2} cy={size/2} r={r}
              stroke="rgba(255,255,255,0.15)" strokeWidth={stroke} fill="none"
            />
            <circle
              cx={size/2} cy={size/2} r={r}
              stroke="url(#grad)"
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={c}
              strokeDashoffset={offset}
              fill="none"
            />
            <defs>
              <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor="rgba(192,132,252,1)" />
                <stop offset="100%" stopColor="rgba(99,102,241,1)" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <span className="text-xl font-bold">{pct}%</span>
          </div>
        </div>

        {/* Infos */}
        <div className="flex-1">
          <p className="text-sm text-muted">Atteint</p>
          <p className="font-semibold">{fmt(current)}</p>

          <div className="mt-2 h-2 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-white/30"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="mt-2 text-sm flex items-center justify-between">
            <span className="text-muted">Objectif</span>
            <span className="font-medium">{fmt(target)}</span>
          </div>

          <p className="mt-1 text-xs text-muted">Échéance : {deadlineLabel}</p>
        </div>
      </div>
    </section>
  );
}
