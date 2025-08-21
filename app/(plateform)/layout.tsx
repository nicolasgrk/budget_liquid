// app/(platform)/layout.tsx
import type { ReactNode } from "react";
import Sidebar from "@/composants/ui/Sidebar";
import ChatbotWidget from "@/composants/ChatbotWidget";

export const metadata = {
  title: "Aura Finance",
};

export default function PlatformLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-screen w-screen">
      {/* Fond */}
      <div
        id="background-container"
        className="fixed inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/bg.jpeg')" }}
      />
      {/* Filtre SVG (une fois globalement) */}
      <svg style={{ display: "none" }}>
        <filter id="liquid-distortion">
          <feTurbulence type="fractalNoise" baseFrequency="0.01 0.04" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="25" />
        </filter>
      </svg>

      <div className="relative z-10 h-full w-full flex">
        <Sidebar />
        <main className="flex-1 h-full overflow-y-auto">
          {/* shell de contenu centrée */}
          <div className="mx-auto w-full max-w-[1600px] px-3 sm:px-4 lg:px-6 xl:px-6 py-6">
            {children}
          </div>
        </main>
        <ChatbotWidget />
      </div>
    </div>
  );
}
