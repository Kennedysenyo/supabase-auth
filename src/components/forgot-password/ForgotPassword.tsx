"use client";

import { ChangeEvent, useActionState, useEffect, useState } from "react";
import styles from "./ForgetPassword.module.css";

import Link from "next/link";
import { ForgotPasswordFormResponseType } from "@/types/auth-types";
import { validateForgotPasswordForm } from "@/actions/auth/form-validations";
import { Loader } from "../utility/Loader/Loader";
import { useRouter } from "next/navigation";
import { ChangeThemeBtn } from "../utility/ChangeThemeBtn/ChangeThemeBtn";

export const ForgotPassword = () => {
  const [input, setInput] = useState("");
  const router = useRouter();

  const initialState: ForgotPasswordFormResponseType = {
    error: {},
    success: false,
    errorMessage: null,
  };
  const [state, formAction, isPending] = useActionState(
    validateForgotPasswordForm,
    initialState
  );

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  useEffect(() => {
    if (state.success) {
      setInput("");
      router.push("/verify-otp");
    }
  }, [state.success, router]);

  return (
    <div className={styles.page}>
      <div className={styles.formDiv}>
        <h1>Enter Your Email</h1>
        <p>Enter your email to request reset password token</p>
        <div>
          {state.errorMessage && (
            <p className={styles.errorMessage}>{state.errorMessage}</p>
          )}
        </div>
        <form action={formAction}>
          <label>
            Email <br />
            <input
              type="email"
              name="email"
              placeholder="e.g., johndoe@gmail.com"
              value={input}
              onChange={handleChange}
              className={!!state.error.email ? styles.inputError : ""}
            />
          </label>
          <button>{isPending ? <Loader size={27} /> : "Submit"}</button>
          <div>
            <Link
              style={{
                pointerEvents: isPending ? "none" : "unset",
              }}
              href="/login"
            >
              Back to login
            </Link>
          </div>
        </form>
      </div>
      <ChangeThemeBtn />
    </div>
  );
};
