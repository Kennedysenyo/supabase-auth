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
