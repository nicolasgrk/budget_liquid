"use client";

import { ShieldAlert, Sparkles, CalendarDays, CreditCard } from "lucide-react";

type DueItem = { id: string; label: string; date: string; amount: number };
type Props = {
  alerts?: string[];           // messages d’alerte
  tip?: string;                // conseil IA
  dues?: DueItem[];            // prochaines échéances
};

export default function InsightsPanel({
  alerts = ["Catégorie Shopping à 90% du budget", "Abonnements : +15% ce mois-ci"],
  tip = "Réduis tes abonnements : -20 €/mois possibles.",
  dues = [
    { id: "1", label: "Loyer", date: "01 sept.", amount: 950 },
    { id: "2", label: "EDF", date: "08 sept.", amount: 68.3 },
    { id: "3", label: "Internet", date: "12 sept.", amount: 29.99 },
  ],
}: Props) {

  const fmt = (v: number) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(v);

  return (
    <section className="grid md:grid-cols-3 gap-4">
      {/* Alertes */}
      <div className="glass-panel rounded-2xl p-4 sm:p-6 border border-white/10">
        <div className="flex items-center gap-2 mb-3">
          <ShieldAlert className="text-amber-300" size={18} />
          <h3 className="font-semibold">Alertes</h3>
        </div>
        <ul className="space-y-2 text-sm">
          {alerts.map((a, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300 mt-2" />
              <span>{a}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Conseil rapide */}
      <div className="glass-panel rounded-2xl p-4 sm:p-6 border border-white/10">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="text-sky-300" size={18} />
          <h3 className="font-semibold">Conseil rapide</h3>
        </div>
        <p className="text-sm leading-relaxed">{tip}</p>
        <button className="mt-3 px-3 py-1.5 rounded-lg bg-black/10 hover:bg-black/20 transition-colors border border-white/10 text-sm">
          Voir les optimisations
        </button>
      </div>

      {/* Échéances */}
      <div className="glass-panel rounded-2xl p-4 sm:p-6 border border-white/10">
        <div className="flex items-center gap-2 mb-3">
          <CalendarDays className="text-emerald-300" size={18} />
          <h3 className="font-semibold">Échéances à venir</h3>
        </div>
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
      </div>
    </section>
  );
}
