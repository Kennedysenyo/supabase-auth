"use server";

import {
  ForgotPasswordErrors,
  ForgotPasswordFormResponseType,
  OTPFormErrors,
  OTPFormReturnType,
  SetNewPasswordErrors,
  SetNewPasswordFormReturnType,
  SigninSignupFormErrors,
  SigninSignupReturnType,
} from "@/types/auth-types";
import { isCorrectFormat } from "@/utils/isCorrectFormat";
import { generateOTPCode, OTPType, verifyOTP } from "./otp";
import { signIn } from "./signin";
import { cookies } from "next/headers";
import { caesarCrypt } from "@/utils/caesarCrypt";
import { resetPassword } from "./reset-password";
import { removeCookie } from "@/utils/removeCookie";

// validate login / signup
export const validateSigninSignupForm = async (
  isLogin: boolean,
  prevState: SigninSignupReturnType,
  formData: FormData
): Promise<SigninSignupReturnType> => {
  const email = (formData.get("email") as string).trim();
  const password = (formData.get("password") as string).trim();

  const cnfrmPassword = !isLogin
    ? (formData.get("cnfrmPassword") as string).trim()
    : undefined;

  const rememberMe: string | undefined = isLogin
    ? (formData.get("rememberMe") as string)
    : undefined;

  // console.log("Details recieved", email, password, rememberMe);

  // console.log("REMEMBER ME", !!rememberMe);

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
    return { errors, success: false, errorMessage: null };
  }

  // encrypt password
  const encryptedPassword = caesarCrypt("encrypt", password, password.length);

  const errorMessage = isLogin
    ? await signIn(email, password, !!rememberMe)
    : await generateOTPCode("signup", email, encryptedPassword);

  if (errorMessage) {
    return { errors: {}, success: false, errorMessage };
  }

  const cookieStore = await cookies();
  cookieStore.set("email", email, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/",
    maxAge: 15 * 60,
  });

  if (!isLogin) {
    cookieStore.set("pass", encryptedPassword, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      path: "/",
      maxAge: 15 * 60,
    });
  }

  return { errors: {}, success: true, errorMessage: null };
};

// Validate OTP Form
export const validateOTPForm = async (
  { email, type }: { email: string; type: OTPType },
  prevState: OTPFormReturnType,
  formData: FormData
): Promise<OTPFormReturnType> => {
  const otp = (formData.get("otp") as string).trim();

  const error: OTPFormErrors = {};

  if (!otp || isNaN(Number(otp))) {
    error.otp = "Invalid otp";
  }

  if (Object.keys(error).length > 0) {
    return { error, success: false, errorMessage: null };
  }

  const errorMessage = await verifyOTP(otp, email, type);
  if (errorMessage) {
    return { error: {}, success: false, errorMessage };
  }
  if (type === "signup") {
    await removeCookie("pass");
  }
  return { error: {}, success: true, errorMessage: null };
};

// Validate Forgot Password Form
export const validateForgotPasswordForm = async (
  prevState: ForgotPasswordFormResponseType,
  formData: FormData
): Promise<ForgotPasswordFormResponseType> => {
  const email = (formData.get("email") as string).trim();

  const error: ForgotPasswordErrors = {};

  if (!email || !isCorrectFormat("email", email)) {
    error.email = "Email is required";
  }

  if (Object.keys(error).length > 0) {
    return { error, success: false, errorMessage: null };
  }

  const errorMessage = await generateOTPCode("recovery", email);
  if (errorMessage) {
    return { error: {}, success: false, errorMessage };
  }

  const cookieStore = await cookies();
  cookieStore.set("email", email, {
    httpOnly: true,
    secure: true,
    path: "/",
    sameSite: "strict",
    maxAge: 60 * 15,
  });

  cookieStore.set("recovery-mode", "true", {
    httpOnly: true,
    sameSite: "strict",
    secure: true,
    path: "/",
    maxAge: 60 * 15,
  });
  return { error: {}, success: true, errorMessage: null };
};

// valiadate Set New Password Form
export const validateSetNewPasswordForm = async (
  email: string,
  prevState: SetNewPasswordFormReturnType,
  formData: FormData
): Promise<SetNewPasswordFormReturnType> => {
  const password = (formData.get("password") as string).trim();
  const cnfrmPassword = (formData.get("cnfrmPassword") as string).trim();

  const errors: SetNewPasswordErrors = {};

  if (!password) {
    errors.password = "Pasword cannot be empty";
  } else if (!isCorrectFormat("password", password)) {
    errors.password = "Enter a stronger password";
  }

  if (cnfrmPassword !== password) {
    errors.cnfrmPassword = "Passwords don't match";
  }

  if (Object.keys(errors).length > 0) {
    return { errors, success: false, errorMessage: null };
  }

  const errorMessage = await resetPassword(email, password);
  if (errorMessage) {
    return { errors: {}, success: false, errorMessage };
  }
  await removeCookie("recovery-mode");
  return { errors: {}, success: true, errorMessage: null };
};
