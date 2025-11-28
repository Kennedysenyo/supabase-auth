"use server";

import { createClient } from "@/lib/supabase/server";
import { handleError } from "@/utils/error-handler";
import { logout } from "./logout";
import { sendResetPasswordEmailAction } from "../emails/send-email";

export const resetPassword = async (
  email: string,
  password: string
): Promise<string | null> => {
  try {
    const { auth } = await createClient();
    const { data, error } = await auth.updateUser({ email, password });
    if (error || !data) {
      throw error;
    }

    // TODO: Decide on whether you want to collect the
    // from logout or not.
    const logoutError = await logout();
    if (logoutError) {
      throw new Error(logoutError);
    }
    await sendResetPasswordEmailAction(email, process.env.BASE_URL!);
    return null;
  } catch (error) {
    return handleError(error);
  }
};
