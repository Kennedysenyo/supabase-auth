import { Hero } from "@/components/Home/Hero/Hero";
import { LogoutBtn } from "@/components/utility/LogoutBtn/LogoutBtn";
import { getUser } from "@/lib/supabase/server";

import Link from "next/link";

export default async function Home() {
  const user = await getUser();
  return (
    <>
      <Hero />
      {/* {!user ? <Link href="/login">Login</Link> : <LogoutBtn />} */}
    </>
  );
}
