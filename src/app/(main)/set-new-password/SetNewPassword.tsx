"use client";

import { ChangeEvent, useActionState, useEffect, useState } from "react";
import styles from "./SetNewPassword.module.css";
import { SetNewPasswordFormReturnType } from "@/types/auth-types";
import { validateSetNewPasswordForm } from "@/actions/auth/form-validations";
import { Loader } from "../../../components/utility/Loader/Loader";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/useToast";

type Prop = {
  email: string;
};
type PasswordInputs = {
  password: string;
  cnfrmPassword: string;
};

export const SetNewPassword = ({ email }: Prop) => {
  const router = useRouter();

  const [passwordInputs, setPasswordInputs] = useState<PasswordInputs>({
    password: "",
    cnfrmPassword: "",
  });

  const { updateToast } = useToast();

  const initialState: SetNewPasswordFormReturnType = {
    errors: {},
    success: false,
    errorMessage: null,
  };
  const [state, formAction, isPending] = useActionState(
    validateSetNewPasswordForm.bind(null, email),
    initialState
  );

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordInputs((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    if (state.success) {
      setPasswordInputs({
        password: "",
        cnfrmPassword: "",
      });
      updateToast({
        message: "New password set successfully",
        type: "success",
      });
      router.replace("/login");
    }
  }, [state.success, router]);
  return (
    <div className={styles.page}>
      <div className={styles.formDiv}>
        <h1>Set New Password</h1>
        <p>Enter a new password to and click save to save it</p>
        <div>
          {state.errorMessage && (
            <p className={styles.errorMessage}>{state.errorMessage}</p>
          )}
        </div>
        <form action={formAction}>
          <label>
            Password <br />
            <input
              type="password"
              name="password"
              placeholder="*********"
              value={passwordInputs.password}
              onChange={handleChange}
              className={!!state.errors.password ? styles.inputError : ""}
            />
          </label>
          <label>
            Confirm Password <br />
            <input
              type="password"
              name="cnfrmPassword"
              placeholder="*********"
              value={passwordInputs.cnfrmPassword}
              onChange={handleChange}
              className={!!state.errors.cnfrmPassword ? styles.inputError : ""}
            />
          </label>
          <button>{isPending ? <Loader size={27} /> : "Save"}</button>
        </form>
      </div>
    </div>
  );
};
