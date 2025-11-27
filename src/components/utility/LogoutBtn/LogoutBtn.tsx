"use client";

import { logout } from "@/actions/auth/logout";
import { useTransition } from "react";
import { Loader } from "../Loader/Loader";
import styles from "./LogoutBtn.module.css";
import { useToast } from "@/hooks/useToast";

export const LogoutBtn = () => {
  const [isPending, startTransition] = useTransition();
  const { updateToast } = useToast();

  const handleLogout = () => {
    startTransition(async () => {
      const errorMessage = await logout();
      updateToast({
        message: errorMessage ? errorMessage : "Log out successfully",
        type: errorMessage ? "error" : "success",
      });
    });
  };
  return (
    <button className={styles.logoutBtn} onClick={handleLogout}>
      {isPending ? <Loader size={27} /> : "Log out"}
    </button>
  );
};
