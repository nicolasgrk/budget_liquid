// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aura Finance",
  description: "Financial dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        {/* Fond global */}
        <div
          id="background-container"
          className="fixed inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/bg.jpeg')" }}
        />
        {/* Filtre SVG global */}
        <svg style={{ display: "none" }}>
          <filter id="liquid-distortion">
            <feTurbulence type="fractalNoise" baseFrequency="0.01 0.04" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="25" />
          </filter>
        </svg>

        {/* Contenu des pages au-dessus du fond */}
        <div className="relative z-10 min-h-screen w-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
