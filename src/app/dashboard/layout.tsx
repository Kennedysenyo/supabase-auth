import { Sidebar } from "@/components/dashboard/sidebar/sidebar";
import { ChangeThemeBtn } from "@/components/utility/ChangeThemeBtn/ChangeThemeBtn";
import { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div
      style={{ height: "100vh", display: "flex", padding: "1rem", gap: "1rem" }}
    >
      <Sidebar />
      <div style={{ flex: "1" }}>{children}</div>
      <ChangeThemeBtn />
    </div>
  );
}
