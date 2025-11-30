"use server";

import { createClient } from "@/lib/supabase/server";
import { ProviderType } from "@/types/auth-types";
import { handleError } from "@/utils/error-handler";

const signInWith = (provider: ProviderType) => async () => {
  // TODO: Tidy up this file
  try {
    const { auth } = await createClient();
    const baseUrl = process.env.BASE_URL!;
    console.log("The base url is: ", baseUrl);
    const redirectURL = `${baseUrl}/api/auth/callback`;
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
      // console.log("The redirect url is ", data.url);
      // redirect(data.url);
      return data.url;
    }
    return null;
  } catch (error) {
    console.error(handleError(error));
    // return handleError(error);
    return null;
  }
};

export const signInWithGoogle = signInWith("google");
