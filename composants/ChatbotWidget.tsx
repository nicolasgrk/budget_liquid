"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Bot, Sparkles } from "lucide-react";
import { usePathname } from "next/navigation";

type Msg = { id: string; role: "user" | "assistant"; text: string };

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [thinking, setThinking] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  // Fermer quand on change de page (facultatif)
  useEffect(() => { setOpen(false); }, [pathname]);

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking, open]);

  function send(text?: string) {
    const content = (text ?? input).trim();
    if (!content) return;
    const id = crypto.randomUUID();
    setMessages((m) => [...m, { id, role: "user", text: content }]);
    setInput("");
    setThinking(true);

    // Réponse simulée (démo)
    setTimeout(() => {
      const reply =
        "Je suis une démo UI 👋\n\n" +
        "• Je peux te montrer des budgets par catégorie\n" +
        "• Te prévenir en cas de dépassement\n" +
        "• Projeter ta balance de fin de mois\n\n" +
        "Essaie: “Montre mes dépenses Food ce mois-ci”.";
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: "assistant", text: reply }]);
      setThinking(false);
    }, 700);
  }

  return (
    <>
      {/* Bouton flottant */}
      <button
        aria-label={open ? "Fermer l’assistant" : "Ouvrir l’assistant"}
        onClick={() => setOpen((v) => !v)}
        className="
          fixed z-50 right-4 bottom-4
          rounded-full p-3 glass-panel border border-white/10
          shadow-[0_8px_24px_rgba(0,0,0,.25)]
          hover:bg-white/5 transition
        "
        style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom,0px))" }}
      >
        {open ? <X /> : <MessageCircle />}
      </button>

      {/* Panneau du chatbot */}
      {open && (
        <section
          className="
            fixed z-50 right-4 bottom-[5rem]
            w-[min(420px,calc(100vw-1.5rem))]
            h-[520px] glass-panel rounded-2xl border border-white/10
            p-4 flex flex-col
          "
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full glass-panel border border-white/10 grid place-items-center">
                <Bot size={16} />
              </div>
              <div>
                <p className="font-semibold leading-tight">Aura Assistant</p>
                <p className="text-xs text-muted -mt-0.5">Toujours là pour ton budget</p>
              </div>
            </div>
            <button
              aria-label="Fermer"
              onClick={() => setOpen(false)}
              className="p-2 rounded-lg hover:bg-white/10 transition"
            >
              <X size={18} />
            </button>
          </div>

          {/* Suggestions (quand vide) */}
          {messages.length === 0 && !thinking && (
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "Prévision fin de mois",
                "Dépenses Food ce mois-ci",
                "Alertes de dépassement",
              ].map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="px-3 py-1.5 rounded-full glass-panel border border-white/10 text-sm hover:bg-white/10"
                >
                  <Sparkles className="inline-block mr-1" size={14} /> {s}
                </button>
              ))}
            </div>
          )}

          {/* Messages */}
          <div className="mt-3 flex-1 overflow-y-auto pr-2 scrollbar-glass scroll-fade-edges space-y-3">
            {messages.map((m) => (
              <div key={m.id} className={m.role === "user" ? "text-right" : "text-left"}>
                <div
                  className={[
                    "inline-block max-w-[85%] rounded-2xl px-3 py-2 text-sm",
                    m.role === "user"
                      ? "bg-white/10 border border-white/10"
                      : "glass-panel border border-white/10",
                  ].join(" ")}
                >
                  {m.text.split("\n").map((line, i) => (
                    <p key={i} className="whitespace-pre-wrap">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
            {thinking && (
              <div className="text-left">
                <div className="inline-flex items-center gap-2 glass-panel border border-white/10 rounded-2xl px-3 py-2 text-sm">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-bounce [animation-delay:-.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-bounce [animation-delay:.2s]" />
                  </div>
                  En train d’écrire…
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <form
            className="mt-3 flex items-center gap-2"
            onSubmit={(e) => { e.preventDefault(); send(); }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pose une question sur ton budget…"
              className="
                flex-1 rounded-xl px-4 py-2.5 bg-white/5 border border-white/10 outline-none
                focus:border-white/20 focus:bg-white/10 transition
              "
            />
            <button
              type="submit"
              className="rounded-xl px-3 py-2 glass-panel border border-white/10 hover:bg-white/10 transition"
              aria-label="Envoyer"
            >
              <Send size={18} />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
