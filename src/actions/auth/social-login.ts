"use server";

import { createClient } from "@/lib/supabase/server";
import { ProviderType } from "@/types/auth-types";
import { handleError } from "@/utils/error-handler";
import { redirect } from "next/navigation";

const signInWith = (provider: ProviderType) => async () => {
  // TODO: Tidy up this file
  try {
    const { auth } = await createClient();
    const baseUrl = process.env.BASE_URL!;

    if (!baseUrl) {
      throw new Error(
        "BASE_URL environment variable url is required for OAuth."
      );
    }

    const redirectURL = `${baseUrl}/api/auth/callback`;
    const { data, error } = await auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: redirectURL,
        queryParams: {
          prompt: "select_account",
          access_type: "offline",
        },
      },
    });

    if (error) {
      throw error;
    }

    if (data.url) {
      return data.url;
    }

    return null;
  } catch (error) {
    console.error(handleError(error));

    return null;
  }
};

export const signInWithGoogle = signInWith("google");
