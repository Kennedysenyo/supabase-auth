import { Navbar } from "@/components/Home/Navbar/Navbar";
import { LogoutBtn } from "@/components/utility/LogoutBtn/LogoutBtn";
import { getUser } from "@/lib/supabase/server";

import Link from "next/link";

export default async function Home() {
  const user = await getUser();
  return (
    <>
      <Navbar />
      {!user ? <Link href="/login">Login</Link> : <LogoutBtn />}
    </>
  );
}
