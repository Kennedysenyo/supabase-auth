"use client";

import { createContext } from "react";

export type Theme = "dark" | "light";

interface ThemeType {
  theme: Theme;
  themeToggle: () => void;
}
export const ThemeContext = createContext<ThemeType | undefined>(undefined);
