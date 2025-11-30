"use server";

import { caesarCrypt } from "@/utils/caesarCrypt";
import { handleError } from "@/utils/error-handler";
import { createAdminClient, createClient } from "@/lib/supabase/server";
import {
  sendOTPEmailAction,
  sendWelcomeEmailAction,
} from "../emails/send-email";

export type OTPType = "recovery" | "signup";

export const generateOTPCode = async (
  type: OTPType,
  email: string,
  password?: string
): Promise<string | null> => {
  try {
    const supabaseAdmin = await createAdminClient();

    if (type === "signup") {
      const decipheredPassword = caesarCrypt(
        "decrypt",
        password!,
        password!.length
      );

      const { data, error } = await supabaseAdmin.auth.admin.generateLink({
        type,
        email,
        password: decipheredPassword,
      });

      if (error || !data) {
        throw error;
      }

      // TODO: Send OTP to email
      const otp = data.properties?.email_otp;
      if (otp) {
        await sendOTPEmailAction(email, otp, "signup");
      }
      console.log("Signup OTP", data.properties?.email_otp);

      return null;
    } else {
      const { data, error } = await supabaseAdmin.auth.admin.generateLink({
        type,
        email,
      });

      if (error || !data) {
        throw error;
      }

      // TODO: Send Recover Password OTP
      const otp = data.properties?.email_otp;
      if (otp) {
        await sendOTPEmailAction(email, otp, "recovery");
      }
      console.log("Recovery OTP", data.properties.email_otp);
      return null;
    }
  } catch (error) {
    return handleError(error);
  }
};

/** verifyOTP */
export const verifyOTP = async (
  token: string,
  email: string,
  type: OTPType
): Promise<string | null> => {
  try {
    const { auth } = await createClient();
    const { error } = await auth.verifyOtp({
      email,
      token,
      type,
    });

    if (error) {
      throw error;
    }

    if (type === "signup") {
      await sendWelcomeEmailAction(email);
    }

    return null;
  } catch (error) {
    return handleError(error);
  }
};
