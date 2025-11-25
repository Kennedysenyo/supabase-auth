import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value }) =>
            supabaseResponse.cookies.set(name, value)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const authRoute = ["/login", "/signup", "forgot-password"];
  const pathname = request.nextUrl.pathname;
  const cookieStore = await cookies();
  const isRecoveryMode: boolean =
    cookieStore.get("recovery-mode")?.value === "true";

  if (pathname === "/set-new-password" && (!user || !isRecoveryMode)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (user && isRecoveryMode) {
    if (pathname === "/verify-otp") {
      return NextResponse.redirect(new URL("/set-new-password", request.url));
    }

    if (pathname !== "/set-new-password") {
      return NextResponse.redirect(new URL("/set-new-password", request.url));
    }
    return supabaseResponse;
  }

  if (user && authRoute.includes(pathname)) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return supabaseResponse;
}
