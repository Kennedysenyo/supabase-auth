"use client";

import { IsMobileContext } from "@/contexts/IsMobileContext";
import { useContext } from "react";

export const useIsMobile = () => {
  const isMobile = useContext(IsMobileContext);
  if (isMobile === undefined) {
    throw new Error("Mobile context must be used in a mobile provider");
  }
  return isMobile;
};
