"use client";

import { ChangeEvent, useActionState, useEffect, useState } from "react";
import styles from "./VerifyOTP.module.css";
import { OTPFormReturnType } from "@/types/auth-types";
import { validateOTPForm } from "@/actions/auth/form-validations";
import { Loader } from "../utility/Loader/Loader";
import { useRouter } from "next/navigation";
import { OTPType } from "@/actions/auth/otp";
import { ChangeThemeBtn } from "../utility/ChangeThemeBtn/ChangeThemeBtn";

interface Props {
  email: string;
  pass?: string;
  isRecoveryMode: boolean;
}

export default function VerifyOTP({ email, pass, isRecoveryMode }: Props) {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isFeedbackError, setIsFeedbackError] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<string>("");
  const [otpInput, setOtpInput] = useState<string>("");

  const initialState: OTPFormReturnType = {
    error: {},
    success: false,
    errorMessage: null,
  };

  const verifiyType: OTPType = isRecoveryMode ? "recovery" : "signup";

  const router = useRouter();

  const [state, formAction, isPending] = useActionState(
    validateOTPForm.bind(null, { email, type: verifiyType }),
    initialState
  );

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setOtpInput(e.target.value);
  };

  const handleResendOTP = async () => {
    try {
      setIsLoading(true);

      const response = await fetch("/api/auth/resend-otp", {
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
        setIsFeedbackError(false);
        setFeedback(data.message);
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      if (error instanceof Error) {
        setIsFeedbackError(true);
        setFeedback(error.message);
      } else {
        setIsFeedbackError(true);
        setFeedback(error as string);
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (state.errorMessage) {
      setIsFeedbackError(true);
      setFeedback(state.errorMessage);
    }
  }, [state, state.errorMessage]);

  useEffect(() => {
    if (state.success) {
      const nextRoute = isRecoveryMode ? "/set-new-password" : "/";

      router.replace(nextRoute);
    }
  }, [state.success, router]);

  return (
    <div className={styles.page}>
      <div className={styles.formDiv}>
        <h1>Verify Your Email</h1>
        <p>Please enter the verification code sent to your email</p>
        <div>
          <p className={isFeedbackError ? styles.errorMessage : ""}>
            {feedback ? feedback : `We've sent OTP code to (${email})`}
          </p>
        </div>

        <form action={formAction}>
          <label>
            Token <br />
            <input
              type="text"
              name="otp"
              inputMode="numeric"
              pattern="[0-9]*"
              placeholder="######"
              title="(six digits)"
              maxLength={6}
              minLength={6}
              autoComplete="off"
              value={otpInput}
              onChange={handleChange}
              className={!!state.error.otp ? styles.inputError : ""}
            />
          </label>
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
      <ChangeThemeBtn />
    </div>
  );
}
