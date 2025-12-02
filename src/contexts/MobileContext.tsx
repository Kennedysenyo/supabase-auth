import { createContext } from "react";

export interface MobileType {
  isMobile: boolean;
}

export const MobileContext = createContext<MobileType | undefined>(undefined);
