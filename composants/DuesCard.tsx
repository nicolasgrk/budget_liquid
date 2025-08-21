"use client";
import { CalendarDays, CreditCard } from "lucide-react";

type DueItem = { id: string; label: string; date: string; amount: number };

export default function DuesCard({
  dues = [
    { id: "1", label: "Loyer", date: "01 sept.", amount: 950 },
    { id: "2", label: "EDF", date: "08 sept.", amount: 68.3 },
    { id: "3", label: "Internet", date: "12 sept.", amount: 29.99 },
  ],
}: { dues?: DueItem[] }) {
  const fmt = (v: number) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(v);

  return (
    <section className="glass-panel rounded-2xl p-4 sm:p-6 border border-white/10">
      <header className="flex items-center gap-2 mb-3">
        <CalendarDays className="text-emerald-300" size={18} />
        <h3 className="font-semibold">Échéances à venir</h3>
      </header>
      <ul className="divide-y divide-white/10 text-sm">
        {dues.map((d) => (
          <li key={d.id} className="py-2 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg glass-panel grid place-items-center">
              <CreditCard size={16} className="opacity-80" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{d.label}</p>
              <p className="text-xs text-muted">{d.date}</p>
            </div>
            <p className="font-semibold text-rose-300">-{fmt(d.amount)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
