import { LogoutBtn } from "@/components/utility/LogoutBtn/LogoutBtn";
import { getUser } from "@/lib/supabase/server";

import Link from "next/link";

export default async function Home() {
  const user = await getUser();
  return <>{!user ? <Link href="/login">Login</Link> : <LogoutBtn />}</>;
}
