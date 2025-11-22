"use server";

import { OTPType } from "@/types/auth-types";
import { handleError } from "@/utils/error-handler";
import { createAdminClient, createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";

export const generateOTPCode = async (
  email: string,
  password: string,
  type: OTPType
): Promise<string | null> => {
  try {
    const supabaseAdmin = await createAdminClient();
    const { data, error } = await supabaseAdmin.auth.admin.generateLink({
      type: "signup",
      email,
      password,
    });

    console.log("This generated the code");

    if (error || !data) {
      throw error;
    }

    // Send OTP to email
    console.log("Signup OTP", data.properties?.email_otp);

    return null;
  } catch (error) {
    console.log("Error Occured");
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
    console.log("This is the email recieved", email);
    const { error } = await auth.verifyOtp({
      email,
      token,
      type,
    });

    if (error) {
      throw error;
    }

    const cookieStore = await cookies();
    if (cookieStore.has("email")) cookieStore.delete("email");

    return null;
  } catch (error) {
    return handleError(error);
  }
};
