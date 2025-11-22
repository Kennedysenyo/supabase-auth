import { createClient } from "@/lib/supabase/server";
import { handleError } from "@/utils/error-handler";

export const signIn = async (
  email: string,
  password: string
): Promise<string | null> => {
  try {
    const { auth } = await createClient();
    const { data, error } = await auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data) {
      throw error;
    }
    return null;
  } catch (error) {
    return handleError(error);
  }
};
