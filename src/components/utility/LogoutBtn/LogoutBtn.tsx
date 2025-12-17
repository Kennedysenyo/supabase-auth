"use client";

import { logout } from "@/actions/auth/logout";
import { useTransition } from "react";
import { Loader } from "../Loader/Loader";
import styles from "./LogoutBtn.module.css";
import { useToast } from "@/hooks/useToast";
import { RiShutDownLine } from "react-icons/ri";

export const LogoutBtn = ({ usage }: { usage: "main" | "dashboard" }) => {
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
    <button
      className={`${styles.logoutBtn} ${usage === "dashboard" ? styles.dashboard : ""}`}
      onClick={handleLogout}
      aria-disabled={isPending}
    >
      {isPending ? (
        <span className={styles.icon}>
          <Loader size={28} />
        </span>
      ) : (
        <>
          <RiShutDownLine className={styles.icon} />
          <span>Sign Out</span>
        </>
      )}
    </button>
  );
};
