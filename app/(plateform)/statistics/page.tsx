"use client";

import { useMemo, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, RadialLinearScale,
  BarElement, PointElement, LineElement, ArcElement,
  Tooltip, Legend, Title, Filler,
} from "chart.js";
import type { ChartData, ChartOptions } from "chart.js";
import { Bar, Radar } from "react-chartjs-2";
import { ArrowUpRight, ArrowDownRight, Calendar, Sparkles } from "lucide-react";

ChartJS.register(
  CategoryScale, LinearScale, RadialLinearScale,
  BarElement, PointElement, LineElement, ArcElement,
  Tooltip, Legend, Title, Filler
);

/** ------------------------------------------------------------------------ */
/** Demo data                                                                */
/** ------------------------------------------------------------------------ */
type Tx = {
  id: string;
  date: string;           // ISO yyyy-mm-dd
  label: string;
  amount: number;         // + = income, - = expense
  category: string;
  merchant?: string;
};

const CATS = ["Food","Shopping","Bills","Transport","Entertainment","Health","Other"] as const;
type Cat = (typeof CATS)[number];

const DEMO: Tx[] = [
  // Août
  { id:"a1", date:"2025-08-18", label:"Carrefour", amount:-32.5, category:"Food", merchant:"Carrefour" },
  { id:"a2", date:"2025-08-15", label:"Salaire", amount:3500, category:"Income", merchant:"Entreprise" },
  { id:"a3", date:"2025-08-12", label:"Netflix", amount:-17.99, category:"Entertainment", merchant:"Netflix" },
  { id:"a4", date:"2025-08-11", label:"Café du coin", amount:-3.2, category:"Food", merchant:"Café du coin" },
  { id:"a5", date:"2025-08-10", label:"Épargne auto", amount:150, category:"Income", merchant:"Virement" },
  { id:"a6", date:"2025-08-08", label:"EDF", amount:-68.3, category:"Bills", merchant:"EDF" },
  { id:"a7", date:"2025-08-06", label:"FNAC", amount:-129.99, category:"Shopping", merchant:"FNAC" },
  { id:"a8", date:"2025-08-04", label:"Uber", amount:-14.6, category:"Transport", merchant:"Uber" },
  { id:"a9", date:"2025-08-03", label:"Boulangerie", amount:-6.4, category:"Food", merchant:"Boulangerie" },
  // Juil
  { id:"j1", date:"2025-07-25", label:"Essence", amount:-54.2, category:"Transport", merchant:"Total" },
  { id:"j2", date:"2025-07-20", label:"Restaurant", amount:-42.0, category:"Food", merchant:"Bistro" },
  { id:"j3", date:"2025-07-15", label:"Salaire", amount:3500, category:"Income", merchant:"Entreprise" },
  { id:"j4", date:"2025-07-12", label:"Jeux", amount:-29.9, category:"Entertainment", merchant:"Steam" },
  { id:"j5", date:"2025-07-07", label:"Pharmacie", amount:-18.7, category:"Health", merchant:"Pharma+" },
  // Juin
  { id:"ju1", date:"2025-06-28", label:"Amazon", amount:-89.0, category:"Shopping", merchant:"Amazon" },
  { id:"ju2", date:"2025-06-15", label:"Salaire", amount:3500, category:"Income", merchant:"Entreprise" },
  { id:"ju3", date:"2025-06-06", label:"Internet", amount:-29.99, category:"Bills", merchant:"Fournisseur" },
  // Mai
  { id:"m1", date:"2025-05-22", label:"Carrefour", amount:-45.8, category:"Food", merchant:"Carrefour" },
  { id:"m2", date:"2025-05-15", label:"Salaire", amount:3500, category:"Income", merchant:"Entreprise" },
  { id:"m3", date:"2025-05-03", label:"Cinéma", amount:-13.5, category:"Entertainment", merchant:"UGC" },
  // Avril
  { id:"av1", date:"2025-04-16", label:"H&M", amount:-59.0, category:"Shopping", merchant:"H&M" },
  { id:"av2", date:"2025-04-11", label:"Tram", amount:-12.0, category:"Transport", merchant:"Transports" },
  // Mars
  { id:"ma1", date:"2025-03-21", label:"EDF", amount:-65.0, category:"Bills", merchant:"EDF" },
  { id:"ma2", date:"2025-03-15", label:"Salaire", amount:3500, category:"Income", merchant:"Entreprise" },
];

/** Helpers ******************************************************************/
function startOfDay(d: Date) { const x = new Date(d); x.setHours(0,0,0,0); return x; }
function addDays(d: Date, n: number) { const x = new Date(d); x.setDate(x.getDate()+n); return x; }
function daysBetween(a: Date, b: Date) { return Math.ceil((startOfDay(b).getTime()-startOfDay(a).getTime())/86400000); }
function monthKey(d: Date) { return d.toLocaleDateString("fr-FR",{month:"short"}); }

const palette: Record<Cat, string> = {
  Food: "rgba(251,146,60,0.8)",
  Shopping: "rgba(236,72,153,0.8)",
  Bills: "rgba(139,92,246,0.8)",
  Transport: "rgba(59,130,246,0.8)",
  Entertainment: "rgba(16,185,129,0.8)",
  Health: "rgba(244,114,182,0.8)",
  Other: "rgba(148,163,184,0.8)",
};

const whiteTicks = {
  ticks: { color: "#fff" },
  grid:  { color: "rgba(255,255,255,0.12)" },
};
const basePlugins = {
  legend: { labels: { color: "#fff" } },
  tooltip:{ titleColor:"#fff", bodyColor:"#fff" },
};

const isCat = (x: string): x is Cat =>
  (CATS as readonly string[]).includes(x);

/** Page *********************************************************************/
type Range = "30d" | "90d" | "365d";

export default function StatisticsPage() {
  const [range, setRange] = useState<Range>("90d");

  // bornes de la période
  const now = useMemo(() => new Date(), []);
  const from = useMemo(() => {
    const d = new Date(now);
    if (range === "30d") d.setDate(d.getDate()-29);
    else if (range === "90d") d.setDate(d.getDate()-89);
    else d.setDate(d.getDate()-364);
    return startOfDay(d);
  }, [range, now]);

  // transactions de la période
  const tx = useMemo(
    () => DEMO.filter(t => {
      const d = new Date(t.date);
      return d >= from && d <= now;
    }),
    [from, now]
  );

  // KPIs
  const kpis = useMemo(() => {
    const exp = tx.filter(t => t.amount < 0).reduce((s,t)=>s+t.amount, 0);
    const inc = tx.filter(t => t.amount > 0).reduce((s,t)=>s+t.amount, 0);
    const days = Math.max(1, daysBetween(from, now));
    const perDay = Math.abs(exp) / days;
    return { expenses: exp, incomes: inc, net: inc + exp, perDay };
  }, [tx, from, now]);

  // Mois présents (labels)
  const months = useMemo(() => {
    const labels: string[] = [];
    const d = new Date(from);
    while (d <= now) {
      labels.push(monthKey(d));
      d.setMonth(d.getMonth()+1);
    }
    return Array.from(new Set(labels));
  }, [from, now]);

  /** Bar empilée: Dépenses par catégorie par mois ***************************/
  const stacked: ChartData<"bar"> = useMemo(() => {
    const byMonthCat: Record<string, Partial<Record<Cat, number>>> = {};
    tx.forEach(t => {
      if (t.amount >= 0) return;
      const m = monthKey(new Date(t.date));
      const cat: Cat = isCat(t.category) ? t.category : "Other";
      if (!byMonthCat[m]) byMonthCat[m] = {};
      byMonthCat[m]![cat] = (byMonthCat[m]![cat] ?? 0) + Math.abs(t.amount);
    });

    const labels = months.length ? months : Object.keys(byMonthCat);
    const datasets = (CATS as readonly Cat[]).map((c) => ({
      label: c,
      data: labels.map(m => byMonthCat[m]?.[c] ?? 0),
      backgroundColor: palette[c],
      stack: "expenses",
    }));

    return { labels, datasets };
  }, [tx, months]);

  const stackedOptions: ChartOptions<"bar"> = {
    responsive: true, maintainAspectRatio: false,
    plugins: { ...basePlugins, legend: { labels: { color: "#fff" } } },
    scales: { x: { stacked: true, ...whiteTicks }, y: { stacked: true, ...whiteTicks } },
  };

  /** Radar: répartition par catégorie (période courante vs précédente) ******/
  const radar: ChartData<"radar"> = useMemo(() => {
    const prevFrom = range === "30d" ? addDays(from, -30)
                     : range === "90d" ? addDays(from, -90)
                     : addDays(from, -365);

    const prevTx = DEMO.filter(t => {
      const d = new Date(t.date);
      return d >= prevFrom && d < from;
    });

    const sumCat = (arr: Tx[]) => {
      const acc: Record<Cat, number> = {
        Food:0, Shopping:0, Bills:0, Transport:0, Entertainment:0, Health:0, Other:0
      };
      arr.forEach(t => {
        if (t.amount >= 0) return;
        const cat: Cat = isCat(t.category) ? t.category : "Other";
        acc[cat] += Math.abs(t.amount);
      });
      return acc;
    };

    const cur = sumCat(tx);
    const prev = sumCat(prevTx);

    return {
      labels: Array.from(CATS),
      datasets: [
        {
          label: "Actuel",
          data: Array.from(CATS).map(c => cur[c]),
          borderColor: "rgba(99,102,241,1)",
          backgroundColor: "rgba(99,102,241,0.25)",
          pointBackgroundColor: "#fff",
        },
        {
          label: "Précédent",
          data: Array.from(CATS).map(c => prev[c]),
          borderColor: "rgba(236,72,153,1)",
          backgroundColor: "rgba(236,72,153,0.18)",
          pointBackgroundColor: "#fff",
        },
      ],
    };
  }, [tx, from, range]);

  const radarOptions: ChartOptions<"radar"> = {
    responsive: true, maintainAspectRatio: false,
    plugins: { ...basePlugins, legend: { labels: { color: "#fff" } } },
    scales: {
      r: {
        angleLines: { color: "rgba(255,255,255,0.12)" },
        grid: { color: "rgba(255,255,255,0.12)" },
        ticks: { color: "#fff", backdropColor: "transparent" },
        pointLabels: { color: "#fff" },
      },
    },
  };

  /** Rythme par jour de semaine *********************************************/
  const weekdayBar: ChartData<"bar"> = useMemo(() => {
    const days = ["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"];
    const sums = new Array(7).fill(0);
    tx.forEach(t => {
      if (t.amount >= 0) return;
      const d = new Date(t.date);
      const idx = (d.getDay()+6) % 7; // 0=>Lun
      sums[idx] += Math.abs(t.amount);
    });
    return {
      labels: days,
      datasets: [{ label: "Dépenses", data: sums, backgroundColor: "rgba(192,132,252,0.85)" }],
    };
  }, [tx]);

  const topMerchants = useMemo<[string, number][]>(() => {
  const map = new Map<string, number>();
  tx.forEach(t => {
    if (t.amount >= 0) return;               // on ne garde que les dépenses
    const key = t.merchant ?? t.label;        // fallback sur le libellé
    map.set(key, (map.get(key) ?? 0) + Math.abs(t.amount));
  });
  return Array.from(map.entries())
    .sort((a,b)=>b[1]-a[1])
    .slice(0, 6);
}, [tx]);

  const weekdayOptions: ChartOptions<"bar"> = {
    responsive: true, maintainAspectRatio: false,
    plugins: { ...basePlugins, legend: { display: false } },
    scales: { x: whiteTicks, y: whiteTicks },
  };

  const fmtMoney = (v:number) =>
    new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"}).format(v);

  const rangeLabel = range === "30d" ? "30 jours" : range === "90d" ? "90 jours" : "12 mois";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Statistics</h1>

        {/* Range segmented */}
        <fieldset className="segmented glass-panel w-full sm:w-auto">
          <legend className="sr-only">Période</legend>
          <label className="segmented__opt">
            <input className="segmented__input" type="radio" name="range" c-option="1"
              checked={range==="30d"} onChange={()=>setRange("30d")} />
            30 j
          </label>
          <label className="segmented__opt">
            <input className="segmented__input" type="radio" name="range" c-option="2"
              checked={range==="90d"} onChange={()=>setRange("90d")} />
            90 j
          </label>
          <label className="segmented__opt">
            <input className="segmented__input" type="radio" name="range" c-option="3"
              checked={range==="365d"} onChange={()=>setRange("365d")} />
            12 mois
          </label>
        </fieldset>
      </div>

      {/* KPIs */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="glass-panel rounded-2xl p-4 border border-white/10">
          <p className="text-xs text-muted">Dépenses ({rangeLabel})</p>
          <p className="mt-1 text-lg font-semibold text-rose-300">
            {fmtMoney(Math.abs(kpis.expenses))}
          </p>
        </div>
        <div className="glass-panel rounded-2xl p-4 border border-white/10">
          <p className="text-xs text-muted">Revenus ({rangeLabel})</p>
          <p className="mt-1 text-lg font-semibold text-emerald-300">
            {fmtMoney(kpis.incomes)}
          </p>
        </div>
        <div className="glass-panel rounded-2xl p-4 border border-white/10">
          <p className="text-xs text-muted">Net</p>
          <p className={`mt-1 text-lg font-semibold ${kpis.net>=0?"text-emerald-300":"text-rose-300"}`}>
            {fmtMoney(kpis.net)}
          </p>
        </div>
        <div className="glass-panel rounded-2xl p-4 border border-white/10">
          <p className="text-xs text-muted">Dépense moyenne / jour</p>
          <p className="mt-1 text-lg font-semibold">{fmtMoney(kpis.perDay)}</p>
        </div>
      </section>

      {/* Grid charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Dépenses par catégorie / mois (empilé) */}
        <section className="glass-panel rounded-2xl p-4 sm:p-6 lg:col-span-2 border border-white/10 h-[360px]">
          <div className="flex items-center gap-2 mb-3">
            <Calendar size={16} className="opacity-80" />
            <h3 className="font-semibold">Dépenses par catégorie / mois</h3>
          </div>
          <div className="h-[280px]">
            <Bar data={stacked} options={stackedOptions} />
          </div>
        </section>

        {/* Radar répartition */}
        <section className="glass-panel rounded-2xl p-4 sm:p-6 border border-white/10 h-[360px]">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={16} className="opacity-80" />
            <h3 className="font-semibold">Répartition par catégorie</h3>
          </div>
          <div className="h-[280px]">
            <Radar data={radar} options={radarOptions} />
          </div>
        </section>

        {/* Rythme par jour de semaine */}
        <section className="glass-panel rounded-2xl p-4 sm:p-6 lg:col-span-2 border border-white/10 h-[320px]">
          <div className="flex items-center gap-2 mb-3">
            {kpis.net>=0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
            <h3 className="font-semibold">Rythme des dépenses par jour de semaine</h3>
          </div>
          <div className="h-[240px]">
            <Bar data={weekdayBar} options={weekdayOptions} />
          </div>
        </section>

        {/* Top marchands */}
        <section className="glass-panel rounded-2xl p-4 sm:p-6 border border-white/10">
          <h3 className="font-semibold mb-3">Top marchands (dépenses)</h3>
          <ul className="space-y-2">
            {topMerchants.map(([m, total], i) => (
              <li key={m} className="flex items-center gap-3">
                <div className="w-8 text-right text-muted tabular-nums">{i+1}.</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium truncate">{m}</p>
                    <p className="font-semibold text-rose-300">{fmtMoney(total)}</p>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full bg-white/30" style={{ width: `${Math.min(100, (total / (topMerchants[0]?.[1] || 1))*100)}%` }} />
                  </div>
                </div>
              </li>
            ))}
            {topMerchants.length === 0 && <li className="text-sm text-muted">Aucune dépense dans la période.</li>}
          </ul>
        </section>
      </div>
    </div>
  );
}
