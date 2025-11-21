"use server";

import {
  SigninSignupFormErrors,
  SigninSignupReturnType,
} from "@/types/auth-types";
import { isCorrectFormat } from "@/utils/isCorrectFormat";
import { generateOTPCode } from "./otp";
import { signIn } from "./signin";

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
    if (password !== cnfrmPassword) {
      errors.cnfrmPassword = "Passwords don't match!";
    }
  }

  if (Object.keys(errors).length > 0) {
    console.log("Triggerd");
    console.log(Object.entries(errors));
    return { errors, success: false, errorMessage: null };
  }

  if (!isLogin) {
    console.log(email);
    console.log(password);
    console.log(cnfrmPassword);
  }

  console.log("This is working---");
  console.log(errors);

  const errorMessage = isLogin
    ? await signIn(email, password)
    : await generateOTPCode(email, password);

  if (errorMessage) {
    return { errors: {}, success: false, errorMessage };
  }

  console.log("Succesfull");

  return { errors: {}, success: true, errorMessage: null };
};
