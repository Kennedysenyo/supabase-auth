import { getUser } from "@/lib/supabase/server";
import { Header } from "../Header/Header";
import { Navbar } from "../Navbar/Navbar";

export const MainHeader = async () => {
  const user = await getUser();
  return (
    <>
      <Header user={user} />
      <Navbar />
    </>
  );
};
