"use client";
import { ShieldAlert } from "lucide-react";

export default function AlertsCard({
  items = ["Catégorie Shopping à 90% du budget", "Abonnements : +15% ce mois-ci"],
}: { items?: string[] }) {
  return (
    <section className="glass-panel rounded-2xl p-4 sm:p-6 border border-white/10">
      <header className="flex items-center gap-2 mb-3">
        <ShieldAlert className="text-amber-300" size={18} />
        <h3 className="font-semibold">Alertes</h3>
      </header>
      <ul className="space-y-2 text-sm">
        {items.map((a, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber-300" />
            <span>{a}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
