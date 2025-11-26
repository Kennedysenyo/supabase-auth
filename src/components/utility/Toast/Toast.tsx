"use client";
import styles from "./Toast.module.css";

import { useToast } from "@/hooks/useToast";

// const TaostMessage = ({id, }) => {
//   return (

//   )
// }

export const Toast = () => {
  const { toasts } = useToast();

  const toastElements = toasts.map((toast) => (
    <li
      key={toast.id}
      className={`${styles.listItem} ${toast.active ? styles.active : ""}`}
    >
      {toast.message}
    </li>
  ));
  return <ul className={styles.toast}>{toastElements}</ul>;
};
