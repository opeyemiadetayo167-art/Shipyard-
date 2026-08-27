import { NextResponse, type NextRequest } from "next/server";

import { createRouteHandlerClient } from "@/lib/supabase/route-handler";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const flowId = requestUrl.searchParams.get("sb_flow_id");
  const next = requestUrl.searchParams.get("next") ?? "/reset-password";

  if (!code) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const redirectResponse = NextResponse.redirect(new URL(next, request.url));
  const supabase = createRouteHandlerClient(request, redirectResponse);
  const { error } = await supabase.auth.exchangeCodeForSession(code, {
    flowId: flowId ?? undefined,
  });

  if (error) {
    const redirectUrl = new URL("/login", request.url);
    redirectUrl.searchParams.set("error", "auth");
    return NextResponse.redirect(redirectUrl);
  }

  return redirectResponse;
}
