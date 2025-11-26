"use client";

import { MessageType, ToastContext } from "@/contexts/ToastContext";
import { ReactNode, useEffect, useRef, useState } from "react";

type TimeoutType = {
  id: number;
  timeoutId: NodeJS.Timeout;
};

// let TOAST_ID = 0;
export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<MessageType[]>([]);
  const [_timeouts, setTimeouts] = useState<TimeoutType[]>([]);
  const [currentId, setCurrentId] = useState(0);

  const updateToast = ({ message, type }: MessageType) => {
    setToasts((prev) => [
      {
        id: currentId,
        message,
        type,
        active: true,
      },
      ...prev,
    ]);
    setCurrentId((prev) => prev + 1);
  };

  useEffect(() => {
    if (toasts.length !== 0) {
      const id = toasts[toasts.length - 1].id;
      const timeoutId = setTimeout(() => {
        makeInactive(id!);
      }, 3000);

      if (id) {
        setTimeouts((prev) => [...prev, { id, timeoutId }]);
      }
    } else {
      // TOAST_ID = 0;
      setCurrentId(0);
    }
  }, [toasts.length]);

  const makeInactive = (id: number) => {
    setToasts((prev) =>
      prev.map((toast) =>
        toast.id === id ? { ...toast, active: !toast.active } : toast
      )
    );
    setTimeouts((prev) =>
      prev.filter((timeout) => {
        if (timeout.id === id) {
          clearTimeout(timeout.timeoutId);
        } else {
          return timeout;
        }
      })
    );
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
