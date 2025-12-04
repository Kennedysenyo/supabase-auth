"use client";

import { IsMobileContext } from "@/contexts/IsMobileContext";
import { ReactNode, useEffect, useState } from "react";

export const IsMobileProvider = ({ children }: { children: ReactNode }) => {
  const [isMobile, setIsMobile] = useState<boolean>(false);

  const updateWindowWidth = () => {
    const mobileWidth = 768;
    const windowWidth = window.innerWidth;
    setIsMobile(windowWidth <= mobileWidth);
  };

  useEffect(() => {
    updateWindowWidth();
    window.addEventListener("resize", updateWindowWidth);
    return () => window.removeEventListener("resize", updateWindowWidth);
  }, []);

  return (
    <IsMobileContext.Provider value={{ isMobile }}>
      {children}
    </IsMobileContext.Provider>
  );
};
