"use client";

import { useActionState } from "react";
import styles from "./VerifyOTP.module.css";
import { OTPFormReturnType, OTPType } from "@/types/auth-types";
import { validateOTPForm } from "@/actions/auth/form-validations";
import { Loader } from "../utility/Loader";

interface Props {
  email: string;
  pass?: string;
}

export default function VerifyOTP({ email, pass }: Props) {
  const isSignup: boolean = pass ? true : false;

  const initialState: OTPFormReturnType = {
    error: {},
    success: false,
    errorMessage: null,
  };

  const verifiyType: OTPType = isSignup ? "signup" : "recovery";
  const [state, formAction, isPending] = useActionState(
    validateOTPForm.bind(null, { email, type: verifiyType }),
    initialState
  );

  return (
    <div className={styles.page}>
      <div className={styles.formDiv}>
        <h1>Verify Your Email</h1>
        <p>Please enter the verification code sent to your email</p>
        <div>
          {state.errorMessage && (
            <p className={styles.errorMessage}>{state.errorMessage}</p>
          )}
        </div>

        <form action={formAction}>
          <input
            type="text"
            name="otp"
            inputMode="numeric"
            pattern="[0-9]*"
            placeholder="Enter 6-digit code"
            title="(six digits)"
            maxLength={6}
            minLength={6}
            autoComplete="one-time-code"
            className={!!state.error.otp ? styles.inputError : ""}
          />
          <div>
            <span>Didn't get code?</span>
            <span
              className={`${styles.resendBtn} ${
                isPending ? styles.isPending : ""
              }`}
            >
              Resend
            </span>
          </div>
          <button>{isPending ? <Loader size={27} /> : "Verify"}</button>
        </form>
      </div>
    </div>
  );
}
