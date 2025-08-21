// app/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main className="relative z-10 min-h-screen w-full flex items-center justify-center p-6">
      <section className="glass-panel w-full max-w-md rounded-2xl p-6 lg:p-8">
        <header className="mb-6 text-center">
          <h1 className="text-3xl font-bold">Aura Finance</h1>
          <p className="text-muted mt-1">Connectez-vous pour accéder au dashboard</p>
        </header>

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault(); // demo : pas d’auth réelle
            router.push("/dashboard");
          }}
        >
          <div>
            <label htmlFor="email" className="block text-sm mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="vous@exemple.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl px-4 py-2.5 bg-white/5 border border-white/10 outline-none
                         focus:border-white/20 focus:bg-white/10 transition
                         shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)] backdrop-blur"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm mb-1">
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl px-4 py-2.5 bg-white/5 border border-white/10 outline-none
                         focus:border-white/20 focus:bg-white/10 transition
                         shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)] backdrop-blur"
              required
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="inline-flex items-center gap-2 select-none">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-white/20 bg-white/5"
              />
              Se souvenir de moi
            </label>
            <a href="#" className="text-muted hover:underline">
              Mot de passe oublié ?
            </a>
          </div>

          <button
            type="submit"
            className="w-full px-5 py-3 rounded-xl font-semibold
                       bg-black/10 hover:bg-black/20 transition-colors
                       border border-white/10 backdrop-blur
                       shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)]"
          >
            Se connecter
          </button>

          <p className="text-xs text-muted text-center">
            Démo : ce formulaire n’effectue aucune vérification et redirige directement vers le dashboard.
          </p>
        </form>
      </section>
    </main>
  );
}
