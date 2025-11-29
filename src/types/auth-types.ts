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

// Forgot Password Form

export type ForgotPasswordErrors = {
  email?: string;
};

export type ForgotPasswordFormResponseType = {
  error: ForgotPasswordErrors;
  success: boolean;
  errorMessage: string | null;
};

// Set New Password Types

export type SetNewPasswordErrors = {
  password?: string;
  cnfrmPassword?: string;
};

export type SetNewPasswordFormReturnType = {
  errors: SetNewPasswordErrors;
  success: boolean;
  errorMessage: string | null;
};

export type ProviderType = "google";
