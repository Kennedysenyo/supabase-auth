import { MainHeader } from "@/components/utility/MainHeader/MainHeader";
import { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <MainHeader />
      <div style={{ height: "100%" }}>{children}</div>
      <h2>Footer Here</h2>
    </>
  );
}
