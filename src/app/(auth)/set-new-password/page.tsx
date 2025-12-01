import { logout } from "@/actions/auth/logout";
import { SetNewPassword } from "@/app/(main)/set-new-password/SetNewPassword";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export default async function SetNewPasswordPage() {
  const cookieStore = await cookies();
  const email = cookieStore.get("email")?.value;
  if (!email) {
    await logout();
    redirect("/login");
  }
  return <SetNewPassword email={email} />;
}
