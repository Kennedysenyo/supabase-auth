"use client";

import { useActionState, useEffect, useState, useTransition } from "react";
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
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [resendOTPError, setResendOTPError] = useState<string>("");
  const [resendOTPResponse, setResendOTPResponse] = useState<string | null>(
    null
  );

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

  const handleResendOTP = async () => {
    try {
      setIsLoading(true);
      setResendOTPError("");
      const response = await fetch("/api/resend-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          type: verifiyType,
          email,
          password: pass ? pass : "",
        }),
      });

      const data = await response.json();
      if (response.status === 200) {
        setResendOTPResponse(data.message);
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      if (error instanceof Error) {
        setResendOTPError(error.message);
      } else {
        setResendOTPError(error as string);
      }
    } finally {
      setIsLoading(false);
    }
  };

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
        <p>
          {resendOTPError
            ? resendOTPError
            : resendOTPResponse
            ? resendOTPResponse
            : `Enter the OTP code sent to ${email}`}
        </p>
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
            <div
              className={styles.resendBtn}
              style={{
                pointerEvents: isLoading || isPending ? "none" : "unset",
                marginRight: isLoading ? "20px" : "",
              }}
              onClick={handleResendOTP}
            >
              {isLoading ? <Loader size={20} varient={true} /> : "Resend"}
            </div>
          </div>
          <button
            style={{ pointerEvents: isLoading || isPending ? "none" : "unset" }}
          >
            {isPending ? <Loader size={27} /> : "Verify"}
          </button>
        </form>
      </div>
    </div>
  );
}
