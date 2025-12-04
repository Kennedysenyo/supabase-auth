"use client";

import { createContext } from "react";

export interface MobileType {
  isMobile: boolean;
}

export const IsMobileContext = createContext<MobileType | undefined>(undefined);
