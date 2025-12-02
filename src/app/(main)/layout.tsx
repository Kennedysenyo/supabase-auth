import { MainHeader } from "@/components/utility/MainHeader/MainHeader";
import { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <MainHeader />
      {children}
      <h2>Footer Here</h2>
    </>
  );
}
