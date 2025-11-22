"use client";

import { useActionState, useEffect, useTransition } from "react";
import styles from "./VerifyOTP.module.css";
import { OTPFormReturnType, OTPType } from "@/types/auth-types";
import { validateOTPForm } from "@/actions/auth/form-validations";
import { Loader } from "../utility/Loader";
import { useRouter } from "next/navigation";
import { removeCookie } from "@/utils/removeCookie";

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
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const handleResendOTP = () => {};

  useEffect(() => {
    if (state.success) {
      const nextRoute = pass ? "/" : "/set-new-password";
      startTransition(async () => {
        removeCookie("pass");
        // removeCookie("email");
      });
      if (!pending) {
        router.push(nextRoute);
      }
    }
  }, [state.success, router]);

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
              onClick={handleResendOTP}
            >
              Resend
            </span>
          </div>
          <button style={{ pointerEvents: isPending ? "none" : "unset" }}>
            {isPending ? <Loader size={27} /> : "Verify"}
          </button>
        </form>
      </div>
    </div>
  );
}
