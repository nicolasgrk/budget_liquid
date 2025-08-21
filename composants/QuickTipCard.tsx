"use client";
import { Sparkles } from "lucide-react";

export default function QuickTipCard({
  tip = "Réduis tes abonnements : ~20 €/mois possibles.",
  cta = "Voir les optimisations",
  onClick,
}: { tip?: string; cta?: string; onClick?: () => void }) {
  return (
    <section className="glass-panel rounded-2xl p-4 sm:p-6 border border-white/10">
      <header className="flex items-center gap-2 mb-3">
        <Sparkles className="text-sky-300" size={18} />
        <h3 className="font-semibold">Conseil rapide</h3>
      </header>
      <p className="text-sm leading-relaxed">{tip}</p>
      <button
        onClick={onClick}
        className="mt-3 w-full px-3 py-2 rounded-lg bg-black/10 hover:bg-black/20 transition-colors border border-white/10 text-sm"
      >
        {cta}
      </button>
    </section>
  );
}
