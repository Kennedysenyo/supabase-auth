import { Banner } from "@/components/Home/Banner/Banner";
import { CategorySection } from "@/components/Home/Category/CategorySection";
import { Hero } from "@/components/Home/Hero/Hero";
import { Preview } from "@/components/Home/Preview/Preview";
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
      <Products title={"Top Picks on Sale"} />
      <Banner />
      <Preview />
      <Products title={"Best Seller"} />
      {!user ? <Link href="/login">Login</Link> : <LogoutBtn />}
    </>
  );
}
