"use client";

import { useMemo, useState } from "react";
import {
  Search, Filter, Calendar, ChevronDown, ArrowUpDown, Download, X
} from "lucide-react";

type TxType = "expense" | "income";
type Tx = {
  id: string;
  date: string;          // ISO yyyy-mm-dd
  label: string;
  amount: number;        // + = income, - = expense
  type: TxType;
  category: string;
  subcategory?: string;
  account?: string;
};

// --- Demo data ---------------------------------------------------------------
const DEMO: Tx[] = [
  { id: "1",  date: "2025-08-18", label: "Carrefour",          amount: -32.5,  type: "expense", category: "Food",          subcategory: "Groceries" },
  { id: "2",  date: "2025-08-15", label: "Salaire",            amount: 3500,   type: "income",  category: "Income",        subcategory: "Salary" },
  { id: "3",  date: "2025-08-12", label: "Netflix",            amount: -17.99, type: "expense", category: "Entertainment",  subcategory: "Streaming" },
  { id: "4",  date: "2025-08-11", label: "Café du coin",       amount: -3.2,   type: "expense", category: "Food",          subcategory: "Coffee" },
  { id: "5",  date: "2025-08-10", label: "Épargne auto",       amount: 150,    type: "income",  category: "Savings",       subcategory: "Transfer" },
  { id: "6",  date: "2025-08-08", label: "EDF",                amount: -68.3,  type: "expense", category: "Bills",         subcategory: "Electricity" },
  { id: "7",  date: "2025-08-06", label: "FNAC",               amount: -129.99,type: "expense", category: "Shopping",      subcategory: "Electronics" },
  { id: "8",  date: "2025-08-04", label: "Virement parents",   amount: 120,    type: "income",  category: "Income",        subcategory: "Transfer" },
  { id: "9",  date: "2025-08-03", label: "Uber",               amount: -14.6,  type: "expense", category: "Transport",     subcategory: "Taxi" },
  { id: "10", date: "2025-08-02", label: "Boulangerie",        amount: -6.4,   type: "expense", category: "Food",          subcategory: "Bakery" },
];

const CATEGORY_MAP: Record<string, string[]> = {
  Food: ["Groceries", "Restaurant", "Coffee", "Bakery"],
  Shopping: ["Electronics", "Clothes", "Books", "Other"],
  Bills: ["Electricity", "Internet", "Rent", "Phone"],
  Transport: ["Fuel", "Public", "Taxi", "Train"],
  Entertainment: ["Streaming", "Cinema", "Games", "Events"],
  Savings: ["Transfer", "Interest"],
  Income: ["Salary", "Freelance", "Refunds", "Transfer"],
};

// --- Utils -------------------------------------------------------------------
const fmtAmount = (v: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(v);
const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" });

type SortKey = "date" | "label" | "amount" | "category" | "subcategory";
type Sort = { key: SortKey; dir: "asc" | "desc" };

export default function TransactionsPage() {
  // --- State filtres ---------------------------------------------------------
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | TxType>("all");
  const [cat, setCat] = useState<string>("");
  const [sub, setSub] = useState<string>("");
  const [dateFrom, setDateFrom] = useState<string>("");
  const [dateTo, setDateTo] = useState<string>("");
  const [sort, setSort] = useState<Sort>({ key: "date", dir: "desc" });

  // --- Dérivés ---------------------------------------------------------------
  const subOptions = useMemo(() => (cat ? CATEGORY_MAP[cat] ?? [] : []), [cat]);

  const filtered = useMemo(() => {
    let rows = DEMO.slice();

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      rows = rows.filter(r =>
        r.label.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        (r.subcategory ?? "").toLowerCase().includes(q)
      );
    }
    if (typeFilter !== "all") {
      rows = rows.filter(r => r.type === typeFilter);
    }
    if (cat) rows = rows.filter(r => r.category === cat);
    if (sub) rows = rows.filter(r => r.subcategory === sub);
    if (dateFrom) rows = rows.filter(r => r.date >= dateFrom);
    if (dateTo) rows = rows.filter(r => r.date <= dateTo);

    rows.sort((a, b) => {
      const dir = sort.dir === "asc" ? 1 : -1;
      switch (sort.key) {
        case "date": return (a.date > b.date ? 1 : -1) * dir;
        case "label": return a.label.localeCompare(b.label) * dir;
        case "category": return (a.category + (a.subcategory ?? "")).localeCompare(b.category + (b.subcategory ?? "")) * dir;
        case "subcategory": return (a.subcategory ?? "").localeCompare(b.subcategory ?? "") * dir;
        case "amount": return (a.amount - b.amount) * dir;
        default: return 0;
      }
    });
    return rows;
  }, [query, typeFilter, cat, sub, dateFrom, dateTo, sort]);

  const total = useMemo(() => filtered.reduce((acc, r) => acc + r.amount, 0), [filtered]);

  // --- Actions ---------------------------------------------------------------
  const toggleSort = (key: SortKey) =>
    setSort(s => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: key === "amount" ? "desc" : "asc" }));

  const resetFilters = () => {
    setQuery(""); setTypeFilter("all"); setCat(""); setSub(""); setDateFrom(""); setDateTo("");
  };

  const exportCSV = () => {
    const headers = ["Date", "Libellé", "Catégorie", "Sous-catégorie", "Type", "Montant"];
    const rows = filtered.map(r => [
      r.date, r.label, r.category, r.subcategory ?? "", r.type, r.amount.toString().replace(".", ",")
    ]);
    const csv = [headers, ...rows].map(a => a.map(x => `"${(x ?? "").toString().replace(/"/g, '""')}"`).join(";")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "transactions.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Transactions</h1>
        <div className="flex items-center gap-2">
          <button onClick={exportCSV}
            className="px-3 py-2 rounded-xl glass-panel border border-white/10 hover:bg-white/10 transition text-sm inline-flex items-center gap-2">
            <Download size={16} /> Export CSV
          </button>
        </div>
      </div>

      {/* Filtres */}
      <section className="glass-panel rounded-2xl p-4 sm:p-5 border border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          {/* Recherche */}
          <div className="lg:col-span-4">
            <label className="sr-only" htmlFor="search">Recherche</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 opacity-70" size={16} />
              <input
                id="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher (libellé, catégorie, sous-catégorie)"
                className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-white/5 border border-white/10 outline-none
                           focus:border-white/20 focus:bg-white/10 transition"
              />
              {query && (
                <button onClick={() => setQuery("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-white/10">
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Type (segmented) */}
          <div className="lg:col-span-3">
            <fieldset className="segmented glass-panel w-full">
              <legend className="sr-only">Type</legend>
              <label className="segmented__opt">
                <input className="segmented__input" type="radio" name="type" c-option="1"
                       checked={typeFilter === "all"} onChange={() => setTypeFilter("all")} />
                Tous
              </label>
              <label className="segmented__opt">
                <input className="segmented__input" type="radio" name="type" c-option="2"
                       checked={typeFilter === "expense"} onChange={() => setTypeFilter("expense")} />
                Dépenses
              </label>
              <label className="segmented__opt">
                <input className="segmented__input" type="radio" name="type" c-option="3"
                       checked={typeFilter === "income"} onChange={() => setTypeFilter("income")} />
                Revenus
              </label>
            </fieldset>
          </div>

          {/* Dates */}
          <div className="lg:col-span-2">
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 opacity-70" size={16} />
              <input
                type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/5 border border-white/10 outline-none
                           focus:border-white/20 focus:bg-white/10 transition"
              />
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 opacity-70" size={16} />
              <input
                type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/5 border border-white/10 outline-none
                           focus:border-white/20 focus:bg-white/10 transition"
              />
            </div>
          </div>

          {/* Catégories */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs mb-1">Catégorie</label>
              <div className="relative">
                <select
                  value={cat} onChange={(e) => { setCat(e.target.value); setSub(""); }}
                  className="w-full appearance-none pl-3 pr-8 py-2.5 rounded-xl bg-white/5 border border-white/10 outline-none
                             focus:border-white/20 focus:bg-white/10 transition">
                  <option value="">Toutes</option>
                  {Object.keys(CATEGORY_MAP).map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 opacity-70" size={16} />
              </div>
            </div>

            <div>
              <label className="block text-xs mb-1">Sous-catégorie</label>
              <div className="relative">
                <select
                  value={sub} onChange={(e) => setSub(e.target.value)} disabled={!cat}
                  className="w-full appearance-none pl-3 pr-8 py-2.5 rounded-xl bg-white/5 border border-white/10 outline-none
                             disabled:opacity-50 disabled:cursor-not-allowed
                             focus:border-white/20 focus:bg-white/10 transition">
                  <option value="">Toutes</option>
                  {subOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 opacity-70" size={16} />
              </div>
            </div>
          </div>

          {/* Reset */}
          <div className="lg:col-span-12 flex justify-end">
            <button onClick={resetFilters}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-black/10 hover:bg-black/20 border border-white/10 text-sm">
              <Filter size={16} /> Réinitialiser
            </button>
          </div>
        </div>
      </section>

      {/* Table */}
      <section className="glass-panel rounded-2xl border border-white/10 overflow-hidden">
        {/* Header sticky */}
        <div className="px-4 sm:px-5 py-3 bg-white/5 border-b border-white/10">
          <p className="text-sm text-muted">
            {filtered.length} transaction{filtered.length > 1 ? "s" : ""} — Total{" "}
            <span className={`font-semibold ${total >= 0 ? "text-emerald-300" : "text-rose-300"}`}>
              {fmtAmount(total)}
            </span>
          </p>
        </div>

        <div className="overflow-x-auto scrollbar-glass">
          <table className="min-w-full text-sm border-separate border-spacing-0">
            {/* 🔒 Colonnes verrouillées */}
            <colgroup>
              <col className="w-[160px]" />   {/* Date */}
              <col />                         {/* Libellé (flex) */}
              <col className="w-[160px]" />   {/* Catégorie */}
              <col className="w-[170px]" />   {/* Sous-catégorie */}
              <col className="w-[140px]" />   {/* Montant */}
            </colgroup>

            <thead className="sticky top-0 z-10 bg-white/5 backdrop-blur">
              <tr className="text-left">
                <Th label="Date"       onClick={() => toggleSort("date")}        active={sort.key==="date"}        dir={sort.dir} />
                <Th label="Libellé"    onClick={() => toggleSort("label")}       active={sort.key==="label"}       dir={sort.dir} />
                <Th label="Catégorie"  onClick={() => toggleSort("category")}    active={sort.key==="category"}    dir={sort.dir} />
                <Th label="Sous-cat."  onClick={() => toggleSort("subcategory")} active={sort.key==="subcategory"} dir={sort.dir} />
                <Th label="Montant"    onClick={() => toggleSort("amount")}      active={sort.key==="amount"}      dir={sort.dir} align="right" />
              </tr>
            </thead>

            <tbody className="divide-y divide-white/10">
              {filtered.map((r) => (
                <tr key={r.id} className="hover:bg-white/5 transition">
                  <td className="px-4 sm:px-5 py-3 align-middle whitespace-nowrap">{fmtDate(r.date)}</td>
                  <td className="px-4 sm:px-5 py-3 align-middle">
                    <span className="truncate block">{r.label}</span>
                  </td>
                  <td className="px-4 sm:px-5 py-3 align-middle">
                    <span className="px-2 py-0.5 rounded-full glass-panel border border-white/10 text-xs">
                      {r.category}
                    </span>
                  </td>
                  <td className="px-4 sm:px-5 py-3 align-middle">
                    {r.subcategory ? (
                      <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/10 text-xs">
                        {r.subcategory}
                      </span>
                    ) : <span className="text-muted">—</span>}
                  </td>
                  <td className="px-4 sm:px-5 py-3 align-middle text-right tabular-nums font-semibold whitespace-nowrap">
                    <span className={r.amount >= 0 ? "text-emerald-300" : "text-rose-300"}>
                      {r.amount >= 0 ? "+" : ""}{fmtAmount(r.amount)}
                    </span>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 sm:px-5 py-10 text-center text-muted">
                    Aucune transaction ne correspond aux filtres.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

// --------- small sub component: sortable TH -----------
function Th({
  label, onClick, active, dir, align = "left",
}: { label: string; onClick: () => void; active: boolean; dir: "asc" | "desc"; align?: "left" | "right" }) {
  return (
    <th
      onClick={onClick}
      className={[
        "px-4 sm:px-5 py-3 font-medium cursor-pointer select-none align-middle",
        "border-b border-white/10",      // ligne sous l’entête
        align === "right" ? "text-right" : "text-left",
      ].join(" ")}
      scope="col"
    >
      <span className="inline-flex items-center gap-1.5">
        {label}
        <svg
          viewBox="0 0 24 24" width="14" height="14"
          className={[
            "opacity-50 transition-transform",
            active ? (dir === "asc" ? "rotate-180 opacity-100" : "opacity-100") : ""
          ].join(" ")}
        >
          <path fill="currentColor" d="M7 10l5 5 5-5z" />
        </svg>
      </span>
    </th>
  );
}