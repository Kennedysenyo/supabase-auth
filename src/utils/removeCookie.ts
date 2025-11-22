"use server";
import { cookies } from "next/headers";

export const removeCookie = async (cookie: string) => {
  const cookieStore = await cookies();
  if (cookieStore.has(cookie)) {
    cookieStore.delete(cookie);
  }
};
