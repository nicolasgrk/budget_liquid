"use client";

import { useMemo, useState } from "react";
import {
  User, Mail, Globe, Languages, CreditCard, Bell, Shield,
  Download, Upload, Trash2, Bot, Accessibility,
  KeyRound, Calendar, LogOut
} from "lucide-react";
import ThemeSwitcher from "@/composants/ThemeSwitcher";
import type { Theme } from "@/types/ui";

type Tab = "account" | "preferences" | "notifications" | "security" | "data";

export default function SettingsPage() {
  const [tab, setTab] = useState<Tab>("account");

  // mini-state démo
  const [name, setName] = useState("Alex Martin");
  const [email, setEmail] = useState("alex@example.com");
  const [currency, setCurrency] = useState<"EUR" | "USD" | "GBP">("EUR");
  const [locale, setLocale] = useState<"fr-FR" | "en-US">("fr-FR");
  const [monthStart, setMonthStart] = useState<number>(1);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tipsAI, setTipsAI] = useState(true);

  const [notifEmail, setNotifEmail] = useState(true);
  const [notifPush, setNotifPush] = useState(true);
  const [notifBudget, setNotifBudget] = useState(true);
  const [notifBills, setNotifBills] = useState(true);

  const [twoFA, setTwoFA] = useState(false);

  // helper export mock
  const exportData = (kind: "csv" | "json") => {
    const sample = { user: { name, email }, settings: { currency, locale, monthStart } };
    const dataStr =
      kind === "json"
        ? JSON.stringify(sample, null, 2)
        : `name;email;currency;locale;monthStart\n${name};${email};${currency};${locale};${monthStart}`;
    const blob = new Blob([dataStr], { type: kind === "json" ? "application/json" : "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement("a"), { href: url, download: `aura-settings.${kind}` });
    a.click();
    URL.revokeObjectURL(url);
  };

  // onglets compacts
  const Tabs = (
    <fieldset className="segmented segmented--auto glass-panel shrink-0">
      <legend className="sr-only">Sections</legend>
      {([
        ["account", "Compte"],
        ["preferences", "Préférences"],
        ["notifications", "Notifications"],
        ["security", "Sécurité"],
        ["data", "Données"],
      ] as [Tab, string][]).map(([key, label]) => (
        <label key={key} className="segmented__opt">
          <input
            className="segmented__input"
            type="radio"
            name="tab"
            checked={tab === key}
            onChange={() => setTab(key)}
          />
          {label}
        </label>
      ))}
    </fieldset>
  );

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="glass-panel rounded-2xl p-3 sm:p-4 border border-white/10">
        <div className="flex items-center gap-2 sm:gap-3 flex-nowrap overflow-x-auto no-scrollbar">
          <h1 className="text-lg sm:text-2xl font-bold shrink-0">Settings</h1>
          {Tabs}
          <div className="ml-auto flex items-center gap-2 text-sm shrink-0">
            <button
              className="px-3 py-2 rounded-xl glass-panel border border-white/10 hover:bg-white/10 transition inline-flex items-center gap-2"
              onClick={() => alert("Simulé : préférences sauvegardées ✅")}
            >
              Sauvegarder
            </button>
          </div>
        </div>
      </div>

      {/* PANELS */}
      {tab === "account" && (
        <AccountPanel
          name={name} setName={setName}
          email={email} setEmail={setEmail}
        />
      )}

      {tab === "preferences" && (
        <PreferencesPanel
          currency={currency} setCurrency={setCurrency}
          locale={locale} setLocale={setLocale}
          monthStart={monthStart} setMonthStart={setMonthStart}
          reducedMotion={reducedMotion} setReducedMotion={setReducedMotion}
          tipsAI={tipsAI} setTipsAI={setTipsAI}
        />
      )}

      {tab === "notifications" && (
        <NotificationsPanel
          notifEmail={notifEmail} setNotifEmail={setNotifEmail}
          notifPush={notifPush} setNotifPush={setNotifPush}
          notifBudget={notifBudget} setNotifBudget={setNotifBudget}
          notifBills={notifBills} setNotifBills={setNotifBills}
        />
      )}

      {tab === "security" && <SecurityPanel twoFA={twoFA} setTwoFA={setTwoFA} />}

      {tab === "data" && (
        <DataPanel
          onExport={(kind) => exportData(kind)}
          onImport={() => alert("Import (démo) — brancher un vrai parseur plus tard")}
          onDelete={() => confirm("Supprimer le compte ? (démo)") && alert("Compte supprimé (simulé)")}
        />
      )}
    </div>
  );
}

/* ------------------------- Subcomponents (panels) ------------------------- */

function AccountPanel({
  name, setName, email, setEmail,
}: {
  name: string; setName: (v: string) => void;
  email: string; setEmail: (v: string) => void;
}) {
  return (
    <section className="glass-panel rounded-2xl p-4 sm:p-6 border border-white/10">
      <header className="flex items-center gap-2 mb-4">
        <User size={18} className="opacity-80" />
        <h2 className="font-semibold">Compte</h2>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Avatar (démo) */}
        <div className="md:col-span-1">
          <div className="glass-panel border border-white/10 rounded-2xl p-4 flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/10 grid place-items-center text-2xl">A</div>
            <div>
              <p className="text-sm text-muted">Photo de profil</p>
              <div className="mt-1 flex gap-2">
                <button className="px-3 py-1.5 rounded-lg bg-black/10 hover:bg-black/20 border border-white/10 text-sm">Téléverser</button>
                <button className="px-3 py-1.5 rounded-lg bg-black/10 hover:bg-black/20 border border-white/10 text-sm">Retirer</button>
              </div>
            </div>
          </div>
        </div>

        {/* Infos */}
        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Nom complet">
            <input
              value={name}
              onChange={(e)=>setName(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-white/20 focus:bg-white/10"
            />
          </Field>
          <Field label="Email">
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-70"/>
              <input
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-white/20 focus:bg-white/10"
              />
            </div>
          </Field>

          <Field label="Comptes & connexions">
            <div className="flex gap-2">
              <button className="px-3 py-2 rounded-xl glass-panel border border-white/10 hover:bg-white/10 text-sm inline-flex items-center gap-2">
                <CreditCard size={16}/> Lier une banque
              </button>
              <button className="px-3 py-2 rounded-xl bg-black/10 hover:bg-black/20 border border-white/10 text-sm inline-flex items-center gap-2">
                <LogOut size={16}/> Déconnecter tout
              </button>
            </div>
          </Field>
        </div>
      </div>
    </section>
  );
}

function PreferencesPanel({
  currency, setCurrency, locale, setLocale,
  monthStart, setMonthStart, reducedMotion, setReducedMotion,
  tipsAI, setTipsAI,
}: {
  currency: "EUR" | "USD" | "GBP"; setCurrency: (v: "EUR"|"USD"|"GBP") => void;
  locale: "fr-FR" | "en-US"; setLocale: (v: "fr-FR"|"en-US") => void;
  monthStart: number; setMonthStart: (v: number) => void;
  reducedMotion: boolean; setReducedMotion: (v:boolean)=>void;
  tipsAI: boolean; setTipsAI: (v:boolean)=>void;
}) {
  const fmt = useMemo(
    () => new Intl.NumberFormat(locale, { style:"currency", currency }).format,
    [currency, locale]
  );
  const setThemeProxy: React.Dispatch<React.SetStateAction<Theme>> = (value) => {
    const prev = (document.body.getAttribute("data-theme") as Theme) ?? "light";
    const next = typeof value === "function" ? (value as (p: Theme) => Theme)(prev) : value;
    document.body.setAttribute("data-theme", next);
  };
  return (
    <section className="glass-panel rounded-2xl p-4 sm:p-6 border border-white/10 space-y-6">
      <header className="flex items-center gap-2">
        <Globe size={18} className="opacity-80" />
        <h2 className="font-semibold">Préférences</h2>
      </header>

      {/* Thème */}
      <div>
        <p className="text-sm text-muted mb-2">Thème</p>
      <ThemeSwitcher setTheme={setThemeProxy} />
      </div>

      {/* Langue & devise */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Field label="Langue">
          <div className="relative">
            <Languages size={16} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-70"/>
            <select
              value={locale}
              onChange={(e)=>setLocale(e.target.value as "fr-FR" | "en-US")}
              className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-white/20 focus:bg-white/10"
            >
              <option value="fr-FR">Français</option>
              <option value="en-US">English</option>
            </select>
          </div>
        </Field>

        <Field label="Devise">
          <div className="relative">
            <select
              value={currency}
              onChange={(e)=>setCurrency(e.target.value as "EUR" | "USD" | "GBP")}
              className="w-full pl-3 pr-8 py-2.5 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-white/20 focus:bg-white/10"
            >
              <option value="EUR">Euro (EUR)</option>
              <option value="USD">Dollar (USD)</option>
              <option value="GBP">Livre (GBP)</option>
            </select>
          </div>
        </Field>

        <Field label="Premier jour du mois (budgets)">
          <div className="flex items-center gap-3">
            <input
              type="range" min={1} max={28} value={monthStart}
              onChange={(e)=>setMonthStart(Number(e.target.value))}
              className="flex-1 accent-white/70"
            />
            <span className="text-sm glass-panel border border-white/10 rounded-lg px-2 py-1">{monthStart}</span>
          </div>
        </Field>
      </div>

      {/* Accessibilité & IA */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TileToggle
          icon={<Accessibility size={16}/>}
          title="Réduire les animations"
          desc="Active un mode avec moins de mouvements."
          checked={reducedMotion} onChange={setReducedMotion}
        />
        <TileToggle
          icon={<Bot size={16}/>}
          title="Conseils IA dans l’app"
          desc="Affiche des astuces contextuelles (budget, abonnements…)."
          checked={tipsAI} onChange={setTipsAI}
        />
      </div>

      {/* Aperçu format monétaire */}
      <div className="glass-panel border border-white/10 rounded-xl p-3 text-sm text-muted">
        Aperçu format : {fmt(1234.56)}
      </div>
    </section>
  );
}

type BoolSetter = React.Dispatch<React.SetStateAction<boolean>>;

type NotificationsProps = {
  notifEmail: boolean;  setNotifEmail: BoolSetter;
  notifPush: boolean;   setNotifPush: BoolSetter;
  notifBudget: boolean; setNotifBudget: BoolSetter;
  notifBills: boolean;  setNotifBills: BoolSetter;
};

function NotificationsPanel({
  notifEmail, setNotifEmail, notifPush, setNotifPush,
  notifBudget, setNotifBudget, notifBills, setNotifBills,
}: NotificationsProps) {
  return (
    <section className="glass-panel rounded-2xl p-4 sm:p-6 border border-white/10 space-y-4">
      <header className="flex items-center gap-2">
        <Bell size={18} className="opacity-80" />
        <h2 className="font-semibold">Notifications</h2>
      </header>

      <TileToggle
        icon={<Mail size={16}/>}
        title="Email"
        desc="Résumé hebdo, alertes de dépassement."
        checked={notifEmail} onChange={setNotifEmail}
      />
      <TileToggle
        icon={<Bell size={16}/>}
        title="Push"
        desc="Alerte immédiate lors d’une transaction."
        checked={notifPush} onChange={setNotifPush}
      />
      <TileToggle
        icon={<Shield size={16}/>}
        title="Alerte budget"
        desc="Préviens-moi quand une catégorie dépasse 90%."
        checked={notifBudget} onChange={setNotifBudget}
      />
      <TileToggle
        icon={<Calendar size={16}/>}
        title="Échéances"
        desc="Rappels pour loyer/factures à venir."
        checked={notifBills} onChange={setNotifBills}
      />
    </section>
  );
}

function SecurityPanel({ twoFA, setTwoFA }: { twoFA: boolean; setTwoFA: (v:boolean)=>void }) {
  return (
    <section className="glass-panel rounded-2xl p-4 sm:p-6 border border-white/10 space-y-6">
      <header className="flex items-center gap-2">
        <Shield size={18} className="opacity-80" />
        <h2 className="font-semibold">Sécurité</h2>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Field label="Mot de passe actuel"><input type="password" className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 outline-none"/></Field>
        <Field label="Nouveau mot de passe"><input type="password" className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 outline-none"/></Field>
        <Field label="Confirmer"><input type="password" className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 outline-none"/></Field>
      </div>
      <button className="px-3 py-2 rounded-xl glass-panel border border-white/10 hover:bg-white/10 text-sm inline-flex items-center gap-2">
        <KeyRound size={16}/> Mettre à jour (démo)
      </button>

      <div className="glass-panel border border-white/10 rounded-xl p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-medium">Authentification à deux facteurs</p>
            <p className="text-sm text-muted">Ajoute une seconde étape lors de la connexion.</p>
          </div>
          <Toggle checked={twoFA} onChange={setTwoFA} />
        </div>
      </div>
    </section>
  );
}

type DataPanelProps = {
  onExport: (kind: "csv" | "json") => void;
  onImport: () => void;
  onDelete: () => void;
};

function DataPanel({ onExport, onImport, onDelete }: DataPanelProps) {
  return (
    <section className="glass-panel rounded-2xl p-4 sm:p-6 border border-white/10 space-y-6">
      <header className="flex items-center gap-2">
        <Download size={18} className="opacity-80" />
        <h2 className="font-semibold">Données</h2>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-panel border border-white/10 rounded-xl p-4">
          <p className="font-medium mb-2">Exporter</p>
          <div className="flex gap-2">
            <button onClick={()=>onExport("csv")}
              className="px-3 py-2 rounded-xl glass-panel border border-white/10 hover:bg-white/10 text-sm inline-flex items-center gap-2">
              <Download size={16}/> CSV
            </button>
            <button onClick={()=>onExport("json")}
              className="px-3 py-2 rounded-xl glass-panel border border-white/10 hover:bg-white/10 text-sm inline-flex items-center gap-2">
              <Download size={16}/> JSON
            </button>
          </div>
        </div>

        <div className="glass-panel border border-white/10 rounded-xl p-4">
          <p className="font-medium mb-2">Importer</p>
          <button onClick={onImport}
            className="px-3 py-2 rounded-xl bg-black/10 hover:bg-black/20 border border-white/10 text-sm inline-flex items-center gap-2">
            <Upload size={16}/> Choisir un fichier (démo)
          </button>
        </div>

        <div className="glass-panel border border-white/10 rounded-xl p-4">
          <p className="font-medium mb-2">Zone dangereuse</p>
          <button onClick={onDelete}
            className="px-3 py-2 rounded-xl border border-rose-400/30 bg-rose-300/10 hover:bg-rose-300/20 text-sm inline-flex items-center gap-2 text-rose-300">
            <Trash2 size={16}/> Supprimer le compte
          </button>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ UI helpers ------------------------------ */

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs text-muted mb-1">{label}</span>
      {children}
    </label>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v:boolean)=>void }) {
  return (
    <button
      type="button"
      onClick={()=>onChange(!checked)}
      aria-pressed={checked}
      className={[
        "relative inline-flex h-6 w-11 items-center rounded-full border border-white/10 transition",
        checked ? "bg-white/30" : "bg-white/10"
      ].join(" ")}
    >
      <span
        className={[
          "inline-block h-4 w-4 transform rounded-full bg-white transition",
          checked ? "translate-x-6" : "translate-x-1"
        ].join(" ")}
      />
    </button>
  );
}

function TileToggle({
  icon, title, desc, checked, onChange
}: { icon: React.ReactNode; title: string; desc: string; checked: boolean; onChange:(v:boolean)=>void }) {
  return (
    <div className="glass-panel border border-white/10 rounded-xl p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg glass-panel border border-white/10 grid place-items-center">{icon}</div>
            <p className="font-medium">{title}</p>
          </div>
          <p className="text-sm text-muted mt-1">{desc}</p>
        </div>
        <Toggle checked={checked} onChange={onChange} />
      </div>
    </div>
  );
}
