"use client";
import { TiTimes } from "react-icons/ti";
import styles from "./Toast.module.css";

import { useToast } from "@/hooks/useToast";

export const Toast = () => {
  const { toasts, makeToastInactive } = useToast();

  const toastElements = toasts.map((toast) => (
    <li
      key={toast.id}
      style={{ zIndex: toast.id }}
      className={`${styles.listItem} ${toast.active ? styles.active : ""} ${
        styles[toast.type]
      }`}
    >
      <button
        className={styles.closeBtn}
        onClick={() => makeToastInactive(toast.id!)}
      >
        <TiTimes size={20} />
      </button>
      {toast.message}
    </li>
  ));
  return <ul className={styles.toast}>{toastElements}</ul>;
};
