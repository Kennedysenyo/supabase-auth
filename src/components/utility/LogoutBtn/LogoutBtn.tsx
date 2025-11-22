"use client";

import { logout } from "@/actions/auth/logout";
import { useTransition } from "react";
import { Loader } from "../Loader/Loader";
import styles from "./LogoutBtn.module.css";

export const LogoutBtn = () => {
  const [isPending, startTransition] = useTransition();

  const handleLogout = () => {
    startTransition(async () => {
      const errorMessage = await logout();
      console.log(errorMessage);
    });
  };
  return (
    <button className={styles.logoutBtn} onClick={handleLogout}>
      {isPending ? <Loader size={27} /> : "Log out"}
    </button>
  );
};
