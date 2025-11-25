"use server";
import { createServerClient } from "@supabase/ssr";
import { createClient as createNewClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value }) =>
              cookieStore.set(name, value)
            );
          } catch {}
        },
      },
    }
  );
}

export const getUser = async () => {
  try {
    const { auth } = await createClient();
    const { data, error } = await auth.getUser();
    if (error || !data) {
      throw error;
    }
    return data.user;
  } catch (error) {
    // if (error instanceof Error) {
    //   console.error(error.message);
    // } else {
    //   console.error(error as string);
    // }
    return null;
  }
};

export const createAdminClient = async () => {
  return createNewClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_SECRET_KEY!
  );
};
