import { Sidebar } from "@/components/dashboard/sidebar/sidebar";
import { ChangeThemeBtn } from "@/components/utility/ChangeThemeBtn/ChangeThemeBtn";
import { ReactNode } from "react";
import styles from "./layout.module.css";
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <div className={styles.content}>{children}</div>
      <ChangeThemeBtn />
    </div>
  );
}
