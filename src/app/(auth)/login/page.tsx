import { SigninSignup } from "@/components/utility/login-signup/SigninSignup";

export default function Page() {
  return (
    <SigninSignup
      title="Welcome Back"
      subtitle="Welcome back! Please enter your details"
      isLogin={true}
    />
  );
}
