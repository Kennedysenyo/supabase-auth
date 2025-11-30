"use server";

import { createClient } from "@/lib/supabase/server";
import { ProviderType } from "@/types/auth-types";
import { handleError } from "@/utils/error-handler";
import { redirect } from "next/navigation";

const signInWith = (provider: ProviderType) => async () => {
  try {
    const { auth } = await createClient();
    const redirectURL = `${process.env.BASE_URL!}/api/auth/callback`;
    const { data, error } = await auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: redirectURL,
      },
    });

    if (error) {
      throw error;
    }

    if (data.url) {
      console.log("The redirect url is ", data.url);
      redirect(data.url);
    }
  } catch (error) {
    console.error(handleError(error));
  }
};

export const signInWithGoogle = signInWith("google");
