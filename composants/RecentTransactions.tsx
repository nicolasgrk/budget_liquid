"use client";

import { useMemo, useState } from "react";
import {
  UtensilsCrossed, ShoppingCart, Receipt, PiggyBank, Landmark,
  Coffee, Popcorn, Wallet
} from "lucide-react";

type TxType = "expense" | "income";
type TxCategory =
  | "Food" | "Shopping" | "Bills" | "Savings" | "Bank"
  | "Coffee" | "Entertainment" | "Other";

export type Transaction = {
  id: string;
  label: string;
  date: string;          // ISO ou "DD MMM"
  amount: number;        // négatif = dépense, positif = revenu
  type: TxType;          // "expense" | "income"
  category: TxCategory;
};

type Props = {
  title?: string;
  items?: Transaction[]; // si non fourni, on affiche des données démo
  limit?: number;        // nb max de lignes (par défaut 8)
  onSeeAll?: () => void; // callback "Voir tout"
};

const categoryIcon = (c: TxCategory) => {
  switch (c) {
    case "Food": return UtensilsCrossed;
    case "Shopping": return ShoppingCart;
    case "Bills": return Receipt;
    case "Savings": return PiggyBank;
    case "Bank": return Landmark;
    case "Coffee": return Coffee;
    case "Entertainment": return Popcorn;
    default: return Wallet;
  }
};

const demo: Transaction[] = [
  { id: "1", label: "Carrefour", date: "2025-08-18", amount: -32.5, type: "expense", category: "Food" },
  { id: "2", label: "Salaire", date: "2025-08-15", amount: 3500, type: "income", category: "Bank" },
  { id: "3", label: "Netflix", date: "2025-08-12", amount: -17.99, type: "expense", category: "Entertainment" },
  { id: "4", label: "Café du coin", date: "2025-08-11", amount: -3.2, type: "expense", category: "Coffee" },
  { id: "5", label: "Épargne automatique", date: "2025-08-10", amount: 150, type: "income", category: "Savings" },
  { id: "6", label: "EDF", date: "2025-08-08", amount: -68.3, type: "expense", category: "Bills" },
  { id: "7", label: "FNAC", date: "2025-08-06", amount: -129.99, type: "expense", category: "Shopping" },
];

function formatAmount(v: number) {
  const fmt = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });
  return fmt.format(v);
}

export default function RecentTransactions({
  title = "Recent Transactions",
  items = demo,
  limit = 8,
  onSeeAll,
}: Props) {
  const [filter, setFilter] = useState<"all" | "expense" | "income">("all");

  const data = useMemo(() => {
    const base = filter === "all" ? items : items.filter(i => i.type === filter);
    return base.slice(0, limit);
  }, [items, limit, filter]);

  return (
    <section className="glass-panel rounded-2xl p-4 sm:p-6 h-[28rem] flex flex-col">
      <header className="mb-3">
            <h3 className="font-semibold mb-3">Recent Transactions</h3>

            {/* Segmented control sous le titre */}
            <fieldset className="segmented glass-panel">
                <legend className="sr-only">Filtrer</legend>

                <label className="segmented__opt">
                <input
                    className="segmented__input"
                    type="radio"
                    name="tx-filter"
                    c-option="1"
                    checked={filter === "all"}
                    onChange={() => setFilter("all")}
                />
                Tous
                </label>

                <label className="segmented__opt">
                <input
                    className="segmented__input"
                    type="radio"
                    name="tx-filter"
                    c-option="2"
                    checked={filter === "expense"}
                    onChange={() => setFilter("expense")}
                />
                Dépenses
                </label>

                <label className="segmented__opt">
                <input
                    className="segmented__input"
                    type="radio"
                    name="tx-filter"
                    c-option="3"
                    checked={filter === "income"}
                    onChange={() => setFilter("income")}
                />
                Revenus
                </label>
            </fieldset>
        </header>

<ul className="divide-y divide-white/10 flex-1 overflow-y-auto pr-2 scrollbar-glass scroll-fade-edges">
        {data.map((tx) => {
          const Icon = categoryIcon(tx.category);
          const positive = tx.amount > 0;
          return (
            <li key={tx.id} className="py-3 flex items-center gap-3">
              {/* Avatar / icône */}
              <div className="shrink-0 w-10 h-10 rounded-xl glass-panel flex items-center justify-center">
                <Icon className="opacity-90" size={18} />
              </div>

              {/* Libellé + date + badge catégorie */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <p className="truncate font-medium">{tx.label}</p>
                  <p className={`ml-auto tabular-nums font-semibold ${positive ? "text-emerald-400" : "text-rose-400"}`}>
                    {positive ? "+" : ""}{formatAmount(tx.amount)}
                  </p>
                </div>
                <div className="mt-0.5 flex items-center gap-2 text-xs text-muted">
                  <span>{new Date(tx.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "short" })}</span>
                  <span className="h-1 w-1 rounded-full bg-white/30" />
                  <span className="px-2 py-0.5 rounded-full glass-panel border border-white/10">
                    {tx.category}
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {onSeeAll && (
        <div className="pt-3">
          <button
            onClick={onSeeAll}
            className="w-full text-sm font-medium py-2 rounded-xl bg-black/10 hover:bg-black/20 border border-white/10 transition-colors"
          >
            Voir tout
          </button>
        </div>
      )}
    </section>
  );
}
