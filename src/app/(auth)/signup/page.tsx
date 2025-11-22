import { SigninSignup } from "@/components/login-signup/SigninSignup";

export default function SignUpPage() {
  return (
    <SigninSignup
      title="Welcome"
      subtitle="Let's get you started - enter your details"
      isLogin={false}
    />
  );
}
