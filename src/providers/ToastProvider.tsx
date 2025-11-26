"use client";

import { MessageType, ToastContext } from "@/contexts/ToastContext";
import { ReactNode, useState } from "react";

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<MessageType[]>([]);

  const updateToast = ({ message, type, active }: MessageType) => {
    setToasts((prev) => [...prev, { message, type, active }]);
  };
  return (
    <ToastContext.Provider value={{ toasts, updateToast }}>
      {children}
    </ToastContext.Provider>
  );
};
