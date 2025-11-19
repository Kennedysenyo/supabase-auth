"use client";

import { useTheme } from "@/hooks/useTheme";
import { BiMoon, BiSun } from "react-icons/bi";
import styles from "./styles/ChangeThemeBtn.module.css";

export const ChangeThemeBtn = () => {
  const { theme, themeToggle } = useTheme();
  return (
    <button onClick={themeToggle} className={`${styles.button} `}>
      {theme === "dark" ? (
        <BiSun className={styles.light} />
      ) : (
        <BiMoon className={styles.light} />
      )}
    </button>
  );
};
