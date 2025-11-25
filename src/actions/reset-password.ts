"use server";

import { createClient } from "@/lib/supabase/server";
import { handleError } from "@/utils/error-handler";
import { logout } from "./auth/logout";
import { removeCookie } from "@/utils/removeCookie";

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

    await removeCookie("recovery-mode");

    // TODO: Decide on whether you want to collect the
    // from logout or not.
    const logoutError = await logout();
    if (logoutError) {
      throw new Error(logoutError);
    }
    return null;
  } catch (error) {
    return handleError(error);
  }
};
