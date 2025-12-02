"use client";

import { MobileContext } from "@/contexts/MobileContext";
import { ReactNode, useEffect, useState } from "react";

export const MobileProvider = ({ children }: { children: ReactNode }) => {
  const [isMobile, setIsMobile] = useState<boolean>(false);

  const updateWindowWidth = () => {
    const mobileWidth = 768;
    const windowWidth = window.innerWidth;
    setIsMobile(windowWidth > mobileWidth ? false : true);
  };

  useEffect(() => {
    updateWindowWidth();
    window.addEventListener("resize", updateWindowWidth);
    return () => window.removeEventListener("resize", updateWindowWidth);
  }, []);

  return (
    <MobileContext.Provider value={{ isMobile }}>
      {children}
    </MobileContext.Provider>
  );
};
