import { SigninSignup } from "@/components/login-signup/SigninSignup";

export default function Page() {
  return (
    <SigninSignup
      title="Welcome Back"
      subtitle="Welcome back! Please enter your details"
      isLogin={true}
    />
  );
}
