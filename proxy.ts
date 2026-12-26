import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { hasSupportedLocale, routing } from "./i18n/routing";
import { getLaunchRedirect } from "./config/launch";

const handleLocale = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!hasSupportedLocale("en") && (pathname === "/en" || pathname.startsWith("/en/"))) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url);
  }
  const destination = getLaunchRedirect(pathname);
  if (destination) {
    const url = request.nextUrl.clone();
    url.pathname = destination;
    const response = NextResponse.redirect(url, 307);
    response.headers.set("Cache-Control", "private, no-store, max-age=0");
    return response;
  }

  return handleLocale(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
