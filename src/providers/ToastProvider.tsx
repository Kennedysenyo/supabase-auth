"use client";

import { MessageType, ToastContext } from "@/contexts/ToastContext";
import { ReactNode, useEffect, useRef, useState } from "react";

type TimeoutType = {
  id: number;
  timeoutId: NodeJS.Timeout;
};

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<MessageType[]>([]);
  const [_timeouts, setTimeouts] = useState<TimeoutType[]>([]);

  const toastIdRef = useRef(0);

  const updateToast = ({ message, type }: MessageType) => {
    const id = toastIdRef.current++;
    const currentToast = {
      id,
      message,
      type,
      active: true,
    };

    setToasts((prev) => [currentToast, ...prev]);
  };

  useEffect(() => {
    if (toasts.length !== 0) {
      const id = toasts[toasts.length - 1].id;
      if (id || id === 0) {
        const timeoutId = setTimeout(() => {
          makeToastInactive(id);
        }, 3000);

        setTimeouts((prev) => [...prev, { id, timeoutId }]);
      }
    } else {
      toastIdRef.current = 0;
    }
  }, [toasts]);

  const makeToastInactive = (id: number) => {
    setToasts((prev) =>
      prev.map((toast) =>
        toast.id === id ? { ...toast, active: false } : toast
      )
    );
    setTimeouts((prev) =>
      prev.filter((timeout) => {
        if (timeout.id === id) {
          clearTimeout(timeout.timeoutId);
          return false;
        } else {
          return true;
        }
      })
    );
    removeToast(id);
  };

  const removeToast = (id: number) => {
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 2000);
  };

  return (
    <ToastContext.Provider value={{ toasts, updateToast, makeToastInactive }}>
      {children}
    </ToastContext.Provider>
  );
};
