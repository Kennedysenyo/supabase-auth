"use client";

import { BiMoon, BiSun } from "react-icons/bi";
import styles from "./ChangeThemeBtn.module.css";
import { useSyncExternalStore } from "react";
import {
  getServerSnapshot,
  getSnapshot,
  subscribe,
  toggleTheme,
} from "@/store/theme-store";

export const ChangeThemeBtn = () => {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <button onClick={toggleTheme} className={`${styles.button} `}>
      {theme === "dark" ? (
        <BiSun className={styles.dark} />
      ) : (
        <BiMoon className={styles.dark} />
      )}
    </button>
  );
};
