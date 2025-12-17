import { Banner } from "@/components/Home/Banner/Banner";
import { BestSeller } from "@/components/Home/BestSeller/BestSeller";
import { CategorySection } from "@/components/Home/Category/CategorySection";
import { Hero } from "@/components/Home/Hero/Hero";
import { Preview } from "@/components/Home/Preview/Preview";
import { Provisions } from "@/components/Home/Provisions/Provisions";
import { Brands } from "@/components/Home/Brands/Brands";
import { TopPicks } from "@/components/Home/TopPicks/TopPicks";
import { LogoutBtn } from "@/components/utility/LogoutBtn/LogoutBtn";
import { getUser } from "@/lib/supabase/server";

import Link from "next/link";
import { Testimonials } from "@/components/Home/Testimonials/Testimonials";

export default async function Home() {
  const user = await getUser();
  return (
    <>
      <Hero />
      <CategorySection />
      <TopPicks />
      <Banner />
      <Preview />
      <BestSeller />
      <Provisions />
      <Brands />
      <Testimonials />
      {!user ? <Link href="/login">Login</Link> : <LogoutBtn usage="main" />}
    </>
  );
}
