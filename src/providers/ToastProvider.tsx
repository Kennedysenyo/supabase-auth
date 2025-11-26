"use client";

import { MessageType, ToastContext } from "@/contexts/ToastContext";
import { ReactNode, useEffect, useState } from "react";

let TOAST_ID = 0;

type TimeoutType = {
  id: number;
  timeoutId: NodeJS.Timeout;
};

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<MessageType[]>([]);
  const [timeouts, setTimeouts] = useState<TimeoutType[]>([]);

  const updateToast = ({ message, type }: MessageType) => {
    setToasts((prev) => [
      { id: ++TOAST_ID, message, type, active: true },
      ...prev,
    ]);
  };

  useEffect(() => {
    if (toasts.length !== 0) {
      const id = toasts[0].id;
      const timeoutId = setTimeout(() => {
        makeInactive(id);
      }, 3000);
      setTimeouts((prev) => [...prev, { id, timeoutId }]);
    }
  }, [toasts]);

  const makeInactive = (id: number) => {
    setToasts((prev) =>
      prev.map((toast) =>
        toast.id === id ? { ...toast, active: !toast.active } : toast
      )
    );
    setTimeouts((prev) => prev.filter((timeout) => timeout.id !== id));
    removeToast();
  };

  const removeToast = () => {
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.active !== false));
    }, 3000);
  };

  return (
    <ToastContext.Provider
      value={{ toasts, updateToast, makeToastInactive: makeInactive }}
    >
      {children}
    </ToastContext.Provider>
  );
};
