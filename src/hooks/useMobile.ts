"use client";

import { MobileContext } from "@/contexts/MobileContext";
import { useContext } from "react";

export const useMobile = () => {
  const isMobile = useContext(MobileContext);
  if (isMobile === undefined) {
    throw new Error("Mobile context must be used in a mobile provider");
  }
  return isMobile;
};
