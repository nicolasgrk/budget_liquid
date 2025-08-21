"use client";

import { useMemo, useState } from "react";
import {
  Plus, Calendar, ChevronDown, ChevronUp, Search,
  Plane, Home, Gift, Wrench, AlertTriangle, CheckCircle2
} from "lucide-react";

/* ------------------------------- Types & Data ------------------------------ */
type SubItem = { label: string; budget: number; spent: number };
type Project = {
  id: string;
  icon: "plane" | "home" | "gift" | "wrench";
  title: string;
  month: string;                 // "2025-08"
  budget: number;
  spent: number;
  subs: SubItem[];
  recent?: { date: string; label: string; amount: number }[];
};

const PROJECTS: Project[] = [
  {
    id: "p1",
    icon: "plane",
    title: "Vacances Portugal",
    month: "2025-08",
    budget: 1500,
    spent: 930,
    subs: [
      { label: "Transport", budget: 300, spent: 240 },
      { label: "Logement",  budget: 700, spent: 550 },
      { label: "Food",      budget: 300, spent: 120 },
      { label: "Activités", budget: 200, spent: 20  },
    ],
    recent: [
      { date: "2025-08-14", label: "Airbnb Porto", amount: -210 },
      { date: "2025-08-12", label: "Billets avion", amount: -180 },
      { date: "2025-08-10", label: "Restau bord de mer", amount: -46 },
    ]
  },
  {
    id: "p2",
    icon: "home",
    title: "Déménagement",
    month: "2025-08",
    budget: 2200,
    spent: 1780,
    subs: [
      { label: "Camion",       budget: 350, spent: 280 },
      { label: "Caution",      budget: 1000, spent: 1000 },
      { label: "Meubles",      budget: 600, spent: 420 },
      { label: "Divers",       budget: 250, spent: 80  },
    ],
    recent: [
      { date: "2025-08-18", label: "IKEA", amount: -220 },
      { date: "2025-08-16", label: "Location utilitaire", amount: -140 },
    ]
  },
  {
    id: "p3",
    icon: "gift",
    title: "Anniversaire",
    month: "2025-08",
    budget: 400,
    spent: 120,
    subs: [
      { label: "Cadeau",    budget: 250, spent: 80 },
      { label: "Gâteau",    budget: 80,  spent: 0  },
      { label: "Soirée",    budget: 70,  spent: 40 },
    ],
  },
  {
    id: "p4",
    icon: "wrench",
    title: "Rénovation salle de bain",
    month: "2025-09",
    budget: 3200,
    spent: 0,
    subs: [
      { label: "Matériaux", budget: 2200, spent: 0 },
      { label: "Main d’œuvre", budget: 900, spent: 0 },
      { label: "Divers", budget: 100, spent: 0 },
    ],
  },
];

/* ----------------------------- Helpers UI/logic ---------------------------- */
const fmt = (v: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(v);

function ringProps(size: number, stroke: number, pct: number) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return { r, c, offset: c * (1 - pct / 100) };
}

function statusOf(spent: number, budget: number) {
  const ratio = budget <= 0 ? 0 : spent / budget;
  return ratio >= 1.0 ? ("over" as const) : ratio >= 0.85 ? ("risk" as const) : ("ok" as const);
}

function IconFor({ name, size = 16 }: { name: Project["icon"]; size?: number }) {
  if (name === "plane") return <Plane size={size} />;
  if (name === "home") return <Home size={size} />;
  if (name === "gift") return <Gift size={size} />;
  return <Wrench size={size} />;
}

/* ---------------------------------- Page ---------------------------------- */
export default function BudgetsPage() {
  const [month, setMonth] = useState<string>("2025-08");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "ok" | "risk" | "over">("all");

  const monthProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS
      .filter(p => p.month === month)
      .filter(p => !q || p.title.toLowerCase().includes(q))
      .filter(p => {
        if (statusFilter === "all") return true;
        return statusOf(p.spent, p.budget) === statusFilter;
      });
  }, [month, query, statusFilter]);

  const global = useMemo(() => {
    const budget = monthProjects.reduce((s, p) => s + p.budget, 0);
    const spent  = monthProjects.reduce((s, p) => s + p.spent, 0);
    const remaining = Math.max(0, budget - spent);
    // prévision simple: rythme courant extrapolé au mois (31 fixé pour démo)
    const day = 21; const daysInMonth = 31; // placeholder
    const forecast = (spent / Math.max(1, day)) * daysInMonth;
    return { budget, spent, remaining, forecast };
  }, [monthProjects]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-lg sm:text-2xl font-bold shrink-0">Budgets</h1>

        <div className="flex items-center gap-2 sm:gap-3 flex-nowrap overflow-x-auto no-scrollbar">
          {/* Mois */}
          <div className="relative">
            <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-70" />
            <input
              type="month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="pl-9 pr-3 py-2.5 rounded-xl bg-white/5 border border-white/10 outline-none
                         focus:border-white/20 focus:bg-white/10 transition"
            />
          </div>

          {/* Recherche */}
          <div className="relative flex-1 min-w-[200px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-70" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un projet…"
              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/5 border border-white/10 outline-none
                         focus:border-white/20 focus:bg-white/10 transition"
            />
          </div>
        </div>
      </div>

      {/* Filtres statut */}
      <fieldset className="segmented segmented--auto glass-panel shrink-0">
        <legend className="sr-only">Statut</legend>
        <label className="segmented__opt">
          <input className="segmented__input" type="radio" name="st" c-option="1"
                 checked={statusFilter==="all"} onChange={() => setStatusFilter("all")} />
          Tous
        </label>
        <label className="segmented__opt">
          <input className="segmented__input" type="radio" name="st" c-option="2"
                 checked={statusFilter==="ok"} onChange={() => setStatusFilter("ok")} />
          OK
        </label>
        <label className="segmented__opt">
          <input className="segmented__input" type="radio" name="st" c-option="3"
                 checked={statusFilter==="risk"} onChange={() => setStatusFilter("risk")} />
          À risque
        </label>
        <label className="segmented__opt">
          <input className="segmented__input" type="radio" name="st" c-option="4"
                 checked={statusFilter==="over"} onChange={() => setStatusFilter("over")} />
          Dépassé
        </label>
      </fieldset>

      {/* Budget global du mois */}
      <MonthlyBudgetCard
        month={month}
        budget={global.budget}
        spent={global.spent}
        forecast={global.forecast}
      />

      {/* Projets */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {monthProjects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
        {monthProjects.length === 0 && (
          <div className="glass-panel rounded-2xl p-6 border border-white/10">
            <p className="text-muted">Aucun budget pour ce mois.</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------- Components -------------------------------- */

function MonthlyBudgetCard({
  month, budget, spent, forecast
}: { month: string; budget: number; spent: number; forecast: number }) {
  const remaining = Math.max(0, budget - spent);
  const pct = budget > 0 ? Math.min(100, Math.round((spent / budget) * 100)) : 0;
  const size = 116, stroke = 10;
  const { r, c, offset } = ringProps(size, stroke, pct);
  const monthLabel = useMemo(
    () => new Date(month + "-01").toLocaleDateString("fr-FR", { month: "long", year: "numeric" }),
    [month]
  );

  const stat = statusOf(spent, budget);
  const StatIcon = stat === "over" ? AlertTriangle : CheckCircle2;

  return (
    <section className="glass-panel rounded-2xl p-4 sm:p-6 border border-white/10">
      <header className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold">Budget global — {monthLabel}</h3>
          <p className="text-xs text-muted">Suivi mensuel</p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <StatIcon size={16} className={stat === "over" ? "text-rose-300" : "text-emerald-300"} />
          <span className={stat === "over" ? "text-rose-300" : "text-emerald-300"}>
            {stat === "over" ? "Dépassé / à risque" : "Sous contrôle"}
          </span>
        </div>
      </header>

      <div className="flex items-center gap-6">
        {/* Anneau */}
        <div className="relative w-[116px] h-[116px]">
          <svg width={size} height={size} className="-rotate-90">
            <circle cx={size/2} cy={size/2} r={r} stroke="rgba(255,255,255,.15)" strokeWidth={stroke} fill="none" />
            <circle
              cx={size/2} cy={size/2} r={r}
              stroke="url(#grad-month)"
              strokeWidth={stroke} strokeLinecap="round"
              strokeDasharray={c} strokeDashoffset={offset} fill="none"
            />
            <defs>
              <linearGradient id="grad-month" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor="rgba(192,132,252,1)" />
                <stop offset="100%" stopColor="rgba(99,102,241,1)" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <span className="text-xl font-bold">{pct}%</span>
          </div>
        </div>

        {/* Chiffres */}
        <div className="flex-1">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <InfoTile label="Budget" value={fmt(budget)} />
            <InfoTile label="Dépensé" value={fmt(spent)} tone="danger" />
            <InfoTile label="Restant" value={fmt(remaining)} tone="success" />
            <InfoTile label="Prévision fin de mois" value={fmt(Math.round(forecast))} />
          </div>

          {/* Progress bar */}
          <div className="mt-3 h-2 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full bg-white/30" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoTile({ label, value, tone }: { label: string; value: string; tone?: "success" | "danger" }) {
  return (
    <div className="glass-panel rounded-xl p-3 border border-white/10">
      <p className="text-xs text-muted">{label}</p>
      <p className={`mt-1 font-semibold ${tone === "success" ? "text-emerald-300" : tone === "danger" ? "text-rose-300" : ""}`}>
        {value}
      </p>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const pct = Math.min(100, Math.round((project.spent / Math.max(1, project.budget)) * 100));
  const stat = statusOf(project.spent, project.budget);

  return (
    <section className="glass-panel rounded-2xl p-4 sm:p-6 border border-white/10 flex flex-col">
      <header className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl glass-panel border border-white/10 grid place-items-center">
            <IconFor name={project.icon} size={16} />
          </div>
          <h3 className="font-semibold">{project.title}</h3>
        </div>

        <span
          className={[
            "px-2 py-0.5 rounded-full text-xs border",
            stat === "over" ? "border-rose-400/30 text-rose-300 bg-rose-300/10" :
            stat === "risk" ? "border-amber-400/30 text-amber-300 bg-amber-300/10" :
                              "border-emerald-400/30 text-emerald-300 bg-emerald-300/10"
          ].join(" ")}
        >
          {stat === "over" ? "Dépassé" : stat === "risk" ? "À risque" : "OK"}
        </span>
      </header>

      {/* chiffres */}
      <div className="grid grid-cols-3 gap-3 text-sm">
        <div className="glass-panel rounded-xl p-3 border border-white/10">
          <p className="text-xs text-muted">Budget</p>
          <p className="mt-1 font-semibold">{fmt(project.budget)}</p>
        </div>
        <div className="glass-panel rounded-xl p-3 border border-white/10">
          <p className="text-xs text-muted">Dépensé</p>
          <p className="mt-1 font-semibold text-rose-300">{fmt(project.spent)}</p>
        </div>
        <div className="glass-panel rounded-xl p-3 border border-white/10">
          <p className="text-xs text-muted">Restant</p>
          <p className="mt-1 font-semibold text-emerald-300">{fmt(Math.max(0, project.budget - project.spent))}</p>
        </div>
      </div>

      {/* progress */}
      <div className="mt-3">
        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full bg-white/30" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-1 text-xs text-muted tabular-nums">{pct}% du budget utilisé</div>
      </div>

      {/* breakdown */}
      <div className="mt-4">
        <p className="text-xs text-muted mb-2">Répartition</p>
        <div className="space-y-2">
          {project.subs.map((s) => {
            const pp = Math.min(100, Math.round((s.spent / Math.max(1, s.budget)) * 100));
            return (
              <div key={s.label}>
                <div className="flex items-center justify-between text-sm">
                  <span>{s.label}</span>
                  <span className="tabular-nums text-muted">{fmt(s.spent)} / {fmt(s.budget)}</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-white/30" style={{ width: `${pp}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* details */}
      <button
        onClick={() => setOpen(!open)}
        className="mt-4 px-3 py-2 rounded-lg bg-black/10 hover:bg-black/20 border border-white/10 text-sm inline-flex items-center gap-2 self-start"
      >
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        Détails
      </button>

      {open && (
        <div className="mt-3 glass-panel rounded-xl p-3 border border-white/10">
          {project.recent && project.recent.length > 0 ? (
            <ul className="divide-y divide-white/10">
              {project.recent.map((t) => (
                <li key={t.date + t.label} className="py-2 flex items-center justify-between">
                  <div>
                    <p className="font-medium">{t.label}</p>
                    <p className="text-xs text-muted">{new Date(t.date).toLocaleDateString("fr-FR", { day:"2-digit", month:"short" })}</p>
                  </div>
                  <p className="font-semibold text-rose-300">{fmt(t.amount)}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">Aucune dépense enregistrée pour le moment.</p>
          )}
        </div>
      )}
    </section>
  );
}
