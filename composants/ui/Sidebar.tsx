"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Theme } from "@/types/ui";
import {
  Wallet, LayoutDashboard, ArrowRightLeft, PieChart, SlidersHorizontal,
  Settings, LogOut, Menu, X,
} from "lucide-react";
import ThemeSwitcher from "@/composants/ThemeSwitcher";

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ size?: number | string }>;
  match?: "exact" | "startsWith"; // pour gérer les sous-routes si besoin
};

const NAV: NavItem[] = [
  { href: "/dashboard",    label: "Dashboard",    icon: LayoutDashboard, match: "exact" },
  { href: "/transactions", label: "Transactions", icon: ArrowRightLeft,  match: "startsWith" },
  { href: "/statistics",   label: "Statistics",   icon: PieChart,        match: "startsWith" },
  { href: "/budgets",      label: "Budgets",      icon: SlidersHorizontal, match: "startsWith" },
];

export default function Sidebar() {
  const [theme, setTheme] = useState<Theme>("light");
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  const isActive = (item: NavItem) => {
    if (item.match === "startsWith") return pathname.startsWith(item.href);
    return pathname === item.href;
  };

  const itemClass = (active: boolean) =>
    [
      "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors duration-200",
      active ? "bg-white/10 font-semibold text-white" : "hover:bg-black/5 text-muted",
    ].join(" ");

  return (
    <>
      {/* Sidebar */}
      <nav
        className={`glass-panel w-64 absolute lg:relative flex-shrink-0 flex flex-col p-4
        z-50 transition-transform duration-300
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-[120%]"} lg:translate-x-0
        m-3 lg:m-4
        h-[calc(100vh-1.5rem)] lg:h-[calc(100vh-2rem)]
        rounded-[28px] border border-white/10 overflow-hidden`}
      >
        {/* Close (mobile) */}
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden absolute right-3 top-3 p-2 rounded-lg hover:bg-white/10"
          aria-label="Fermer la sidebar"
        >
          <X size={18} />
        </button>

        <div className="flex items-center gap-3 mb-8 px-2">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center text-white">
            <Wallet size={24} />
          </div>
          <Link href="/"><h1 className="text-xl font-bold">Aura Finance</h1></Link>
        </div>

        <ul className="space-y-2 flex-grow">
          {NAV.map((item) => {
            const active = isActive(item);
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={itemClass(active)}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-auto space-y-1">
          <ThemeSwitcher setTheme={setTheme} />
          <Link
            href="/settings"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-black/5 transition-colors duration-200 text-muted"
          >
            <Settings /> Settings
          </Link>
          <Link
            href="/"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-black/5 transition-colors duration-200 text-muted"
          >
            <LogOut /> Logout
          </Link>
        </div>
      </nav>

      {/* Burger */}
      <button
        onClick={() => setSidebarOpen(true)}
        className={`lg:hidden fixed left-4 top-4 p-2 rounded-full hover:bg-black/10 transition
          ${isSidebarOpen ? "opacity-0 pointer-events-none" : "opacity-100"}
          z-40`}
        aria-label="Ouvrir la sidebar"
      >
        <Menu />
      </button>
    </>
  );
}
