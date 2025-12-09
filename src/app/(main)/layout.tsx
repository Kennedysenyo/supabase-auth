import { Footer } from "@/components/utility/Footer/Footer";
import { MainHeader } from "@/components/utility/MainHeader/MainHeader";
import { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <MainHeader />
      <div style={{ flex: "1 1 0" }}>{children}</div>
      <Footer />
    </>
  );
}
