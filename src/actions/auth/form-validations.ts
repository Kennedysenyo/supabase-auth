"use server";

import {
  SigninSignupFormErrors,
  SigninSignupReturnType,
} from "@/types/auth-types";
import { isCorrectFormat } from "@/utils/isCorrectFormat";

export const validateSigninSignup = async (
  isLogin: boolean,
  prevState: SigninSignupReturnType,
  formData: FormData
): Promise<SigninSignupReturnType> => {
  const email = (formData.get("email") as string).trim();
  const password = (formData.get("password") as string).trim();

  const cnfrmPassword = !isLogin
    ? (formData.get("cnfrm-password") as string).trim()
    : undefined;

  const errors: SigninSignupFormErrors = {};

  if (!email) {
    errors.email = "Email field can't be empty";
  } else if (!isLogin && !isCorrectFormat("email", email)) {
    errors.email = "Enter a valid email";
  }

  if (!password) {
    errors.password = "Password field can't be empty";
  } else if (!isLogin && !isCorrectFormat("password", password)) {
    errors.password = "Enter a stronger password";
  }

  if (!isLogin) {
    errors.cnfrmPassword =
      password === cnfrmPassword ? undefined : "Passwords don't match!";
  }

  if (Object.keys(errors).length > 0) {
    return { errors, success: false, errorMessage: null };
  }

  // const errorMessage = sendOTPCode(email, "signup");

  return { errors: {}, success: true, errorMessage: null };
};
