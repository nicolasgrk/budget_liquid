// types/ui.ts
// types/ui.ts
export const THEMES = ["light", "dark", "dim"] as const;
export type Theme = typeof THEMES[number];
export const isTheme = (v: string): v is Theme => (THEMES as readonly string[]).includes(v);
