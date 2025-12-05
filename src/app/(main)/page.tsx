import { CategorySection } from "@/components/Home/Category/CategorySection";
import { Hero } from "@/components/Home/Hero/Hero";
import { Products } from "@/components/Home/Products/Products";
import { LogoutBtn } from "@/components/utility/LogoutBtn/LogoutBtn";
import { getUser } from "@/lib/supabase/server";

import Link from "next/link";

export default async function Home() {
  const user = await getUser();
  return (
    <>
      <Hero />
      <CategorySection />
      <Products />
      {!user ? <Link href="/login">Login</Link> : <LogoutBtn />}
    </>
  );
}
