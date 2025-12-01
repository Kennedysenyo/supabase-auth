import { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div>
      <h1>Header Here</h1>
      {children}
      <h2>Footer Here</h2>
    </div>
  );
}
