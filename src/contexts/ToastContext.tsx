"use client";

import { createContext } from "react";

export type MessageType = {
  id?: number;
  message: string;
  type: "error" | "info" | "success";
  active?: boolean;
};
interface ToastType {
  toasts: MessageType[];
  updateToast: ({ message, type, active }: MessageType) => void;
  makeToastInactive: (id: number) => void;
}

export const ToastContext = createContext<ToastType | undefined>(undefined);
