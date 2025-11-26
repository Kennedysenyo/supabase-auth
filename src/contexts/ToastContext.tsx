import { createContext } from "react";

export type MessageType = {
  message: string;
  type: "error" | "info" | "success";
  active: boolean;
};
interface ToastType {
  toasts: MessageType[];
  updateToast: ({ message, type, active }: MessageType) => void;
}

export const ToastContext = createContext<ToastType | undefined>(undefined);
