import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { isGuestOnlyRoute, isProtectedRoute } from "@/lib/auth/routes";
import { getSupabaseEnv } from "@/lib/supabase/env";

const PKCE_FLOW_ID_PARAM = "sb_flow_id";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });
  const { url, anonKey } = getSupabaseEnv();
  const pathname = request.nextUrl.pathname;
  const code = request.nextUrl.searchParams.get("code");
  const flowId = request.nextUrl.searchParams.get(PKCE_FLOW_ID_PARAM);

  if (pathname === "/reset-password" && code) {
    const cleanUrl = request.nextUrl.clone();
    cleanUrl.searchParams.delete("code");
    cleanUrl.searchParams.delete(PKCE_FLOW_ID_PARAM);

    const redirectResponse = NextResponse.redirect(cleanUrl);

    const exchangeClient = createServerClient(url, anonKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value, options }) =>
            redirectResponse.cookies.set(name, value, options),
          );

          Object.entries(headers).forEach(([key, value]) =>
            redirectResponse.headers.set(key, value),
          );
        },
      },
    });

    const { error } = await exchangeClient.auth.exchangeCodeForSession(code, {
      flowId: flowId ?? undefined,
    });

    if (!error) {
      return redirectResponse;
    }
  }

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );

        supabaseResponse = NextResponse.next({ request });

        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options),
        );

        Object.entries(headers).forEach(([key, value]) =>
          supabaseResponse.headers.set(key, value),
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && isProtectedRoute(pathname)) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/login";
    redirectUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(redirectUrl);
  }

  if (user && isGuestOnlyRoute(pathname)) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/dashboard";
    redirectUrl.search = "";
    return NextResponse.redirect(redirectUrl);
  }

  return supabaseResponse;
}
