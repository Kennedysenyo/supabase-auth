"use client";

import Link from "next/link";
import styles from "./SigninSignup.module.css";
import { FcGoogle } from "react-icons/fc";
import { useActionState, useEffect } from "react";
import { validateSigninSignup } from "@/actions/auth/form-validations";
import { SigninSignupReturnType } from "@/types/auth-types";
import { Loader } from "../Loader";

interface Props {
  title: string;
  subtitle: string;
  isLogin: boolean;
}

export const SigninSignup = ({ title, subtitle, isLogin }: Props) => {
  const initialState: SigninSignupReturnType = {
    errors: {},
    success: false,
    errorMessage: null,
  };
  const [state, formAction, isPending] = useActionState(
    validateSigninSignup.bind(null, isLogin),
    initialState
  );

  useEffect(() => {
    console.log(state.errors);
  }, [state]);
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
              />
            </label>
            {!isLogin && (
              <label>
                Confirm Password
                <br />
                <input
                  type="password"
                  name="cnfrm-password"
                  placeholder="********"
                  className={
                    !!state.errors.cnfrmPassword ? styles.inputError : ""
                  }
                />
              </label>
            )}
            {isLogin && (
              <div>
                <label>
                  <input type="checkbox" />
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
          <button>
            <FcGoogle size={47} className={styles.googleIcon} />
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
    </div>
  );
};
