"use client";

type ThemeType = "dark" | "light";

let theme: ThemeType = "dark";

const listeners = new Set<() => void>();

export const toggleTheme = () => {
  if (typeof window !== "undefined") {
    theme = theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    listeners.forEach((l) => l());
  }
};

export const subscribe = (listener: () => void) => {
  listeners.add(listener);

  return () => listeners.delete(listener);
};

export const getSnapshot = () => {
  return theme;
};
const SERVER_THEME: ThemeType = "dark";
export const getServerSnapshot = () => {
  return SERVER_THEME;
};

const isValidTheme = (theme: string | null): boolean => {
  const value = theme === "dark" || theme === "light";

  return theme === "dark" || theme === "light";
};

if (typeof window !== "undefined") {
  const savedTheme = localStorage.getItem("theme");
  if (isValidTheme(savedTheme)) {
    theme = savedTheme as ThemeType;
  }
}
