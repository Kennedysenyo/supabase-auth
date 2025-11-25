import { createClient } from "@/lib/supabase/server";
import { handleError } from "@/utils/error-handler";

export const signIn = async (
  email: string,
  password: string,
  rememberMe: boolean
): Promise<string | null> => {
  try {
    const { auth } = await createClient();
    const { data, error } = await auth.signInWithPassword({
      email,
      password,
    });

    // TODO: Implement remember me functionality

    if (error || !data) {
      throw error;
    }
    return null;
  } catch (error) {
    return handleError(error);
  }
};
