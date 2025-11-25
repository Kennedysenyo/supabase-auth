import VerifyOTP from "@/components/otp/VerifyOTP";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function VerifyOTPPage() {
  const cookieStore = await cookies();
  const email = cookieStore.get("email")?.value;
  const pass = cookieStore.get("pass")?.value;
  const isRecoveryMode = cookieStore.get("recovery-mode")?.value === "true";

  if (!email) {
    redirect("/signup");
  }
  return (
    <VerifyOTP email={email} pass={pass} isRecoveryMode={isRecoveryMode} />
  );
}
