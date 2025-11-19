import { SigninSignup } from "@/components/utility/login-signup/SigninSignup";

export default function SignUpPage() {
  return (
    <SigninSignup
      title="Welcome"
      subtitle="Let's get you started - enter your details"
      isLogin={false}
    />
  );
}
