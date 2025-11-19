"use client";

import { ThemeContext } from "@/contexts/ThemeContext";
import { useContext } from "react";

export const useTheme = () => {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error("theme should be used in a theme provider");
  return theme;
};
