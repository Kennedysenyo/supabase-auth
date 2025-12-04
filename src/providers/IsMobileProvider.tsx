"use client";

import { IsMobileContext } from "@/contexts/IsMobileContext";
import {
  getServerSnapshot,
  getSnapshot,
  subscribe,
} from "@/store/isMobile-store";
import { ReactNode, useSyncExternalStore } from "react";

export const IsMobileProvider = ({ children }: { children: ReactNode }) => {
  const windowWidth = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const isMobile = windowWidth <= 768;

  return (
    <IsMobileContext.Provider value={{ isMobile }}>
      {children}
    </IsMobileContext.Provider>
  );
};
