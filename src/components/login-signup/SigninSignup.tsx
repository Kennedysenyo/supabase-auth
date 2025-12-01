"use client";

import Link from "next/link";
import styles from "./SigninSignup.module.css";
import { FcGoogle } from "react-icons/fc";
import { ChangeEvent, useActionState, useEffect, useState } from "react";
import { validateSigninSignupForm } from "@/actions/auth/form-validations";
import { SigninSignupReturnType } from "@/types/auth-types";
import { Loader } from "../utility/Loader/Loader";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/useToast";
import { signInWithGoogle } from "@/actions/auth/social-login";
import { ChangeThemeBtn } from "../utility/ChangeThemeBtn/ChangeThemeBtn";

interface Props {
  title: string;
  subtitle: string;
  isLogin: boolean;
}

interface FormFieldsType {
  email: string;
  password: string;
  cnfrmPassword: string;
  rememberMe: boolean;
}

export const SigninSignup = ({ title, subtitle, isLogin }: Props) => {
  const [formFields, setFormFields] = useState<FormFieldsType>({
    email: "",
    password: "",
    cnfrmPassword: "",
    rememberMe: false,
  });

  const { updateToast } = useToast();

  const router = useRouter();

  const initialState: SigninSignupReturnType = {
    errors: {},
    success: false,
    errorMessage: null,
  };

  const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.currentTarget;
    // console.log("The checkbox is ", checked);
    setFormFields((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleOauthSignup = async () => {
    const url = await signInWithGoogle();
    if (!url) {
      updateToast({
        message: isLogin ? "Failed Oauth login" : "Failed signup Oauth",
        type: "error",
      });
    } else {
      window.location.href = url;
    }
  };

  const [state, formAction, isPending] = useActionState(
    validateSigninSignupForm.bind(null, isLogin),
    initialState
  );

  useEffect(() => {
    if (state.success) {
      const nextRoute = isLogin ? "/" : "/verify-otp";
      setFormFields({
        email: "",
        password: "",
        cnfrmPassword: "",
        rememberMe: false,
      });
      if (isLogin) {
        updateToast({ message: "Login Successfull", type: "success" });
      }
      router.push(nextRoute);
    }
  }, [state.success, router]);

  return (
    <div className={styles.page}>
      {!isLogin && (
        <div className={styles.imgDiv}>
          <img src="/img/signup.webp" alt="Signup image" />
        </div>
      )}
      <div className={styles.formDiv}>
        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>

          <div className={styles.errorMessage}>
            {!!state.errorMessage && `${state.errorMessage}`}
          </div>

          <form action={formAction}>
            <label>
              Email
              <br />
              <input
                type="email"
                name="email"
                title="Please enter a valid email address"
                autoComplete="off"
                placeholder="Enter your email"
                className={!!state.errors.email ? styles.inputError : ""}
                value={formFields.email}
                onChange={onChangeHandler}
              />
            </label>
            <label>
              Password
              <br />
              <input
                type="password"
                name="password"
                placeholder="********"
                className={!!state.errors.password ? styles.inputError : ""}
                value={formFields.password}
                onChange={onChangeHandler}
              />
            </label>
            {!isLogin && (
              <label>
                Confirm Password
                <br />
                <input
                  type="password"
                  name="cnfrmPassword"
                  placeholder="********"
                  className={
                    !!state.errors.cnfrmPassword ? styles.inputError : ""
                  }
                  value={formFields.cnfrmPassword}
                  onChange={onChangeHandler}
                />
              </label>
            )}
            {isLogin && (
              <div>
                <label>
                  <input
                    type="checkbox"
                    name="rememberMe"
                    onChange={onChangeHandler}
                    checked={formFields.rememberMe}
                  />
                  Remember me
                </label>
                <Link href="/forgot-password">Forgot password</Link>
              </div>
            )}
            <button>
              {isPending ? (
                <Loader size={27} />
              ) : isLogin ? (
                "Sign in"
              ) : (
                "Sign up"
              )}
            </button>
          </form>

          <button onClick={handleOauthSignup}>
            <FcGoogle size={40} className={styles.googleIcon} />
            {isLogin ? "Sign in with Google" : "Sign up with Google"}
          </button>

          <small>
            {isLogin
              ? "Don't have an account yet?"
              : "Already have and account?"}{" "}
            {isLogin ? (
              <Link href="/signup">Sign up for free!</Link>
            ) : (
              <Link href="/login">Sign in to your account!</Link>
            )}
          </small>
        </div>
      </div>
      {isLogin && (
        <div className={styles.imgDiv}>
          <img src="/img/signin.webp" alt="Signup image" />
        </div>
      )}
      <ChangeThemeBtn />
    </div>
  );
};
