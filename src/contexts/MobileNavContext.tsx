"use client";

import { createContext } from "react";
interface MobileNavContextType {
  isOpen: boolean;
  toggleNav: () => void;
  closeNav: () => void;
  openNav: () => void;
}
export const MobileNavContext = createContext<MobileNavContextType | undefined>(
  undefined
);
