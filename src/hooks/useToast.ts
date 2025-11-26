"use client";
import { ToastContext } from "@/contexts/ToastContext";
import { useContext } from "react";

export const useToast = () => {
  const toast = useContext(ToastContext);
  if (!toast) {
    throw new Error("Toast context must be used in a provider");
  }
  return toast;
};
