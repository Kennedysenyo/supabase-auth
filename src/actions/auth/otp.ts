"use server";
import { handleError } from "@/utils/error-handler";
import { createAdminClient } from "@/utils/supabase/server";

export const generateOTPCode = async (
  email: string,
  password: string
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
