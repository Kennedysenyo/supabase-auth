"use client";

import { MobileNavContext } from "@/contexts/MobileNavContext";
import { useContext } from "react";

export const useOpenNav = () => {
  const context = useContext(MobileNavContext);
  if (context === undefined) {
    throw new Error("MobileNavContext must be used in a provider");
  }

  return context;
};
