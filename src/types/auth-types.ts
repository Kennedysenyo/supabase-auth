// Signin - Signup Form Types

export type SigninSignupFormErrors = {
  email?: string;
  password?: string;
  cnfrmPassword?: string;
};

export type SigninSignupReturnType = {
  errors: SigninSignupFormErrors;
  success: boolean;
  errorMessage: string | null;
};

// OTP Form Types

export type OTPFormErrors = {
  otp?: string;
};

export type OTPFormReturnType = {
  error: OTPFormErrors;
  success: boolean;
  errorMessage: string | null;
};

export type OTPType = "recovery" | "signup";
