import { NextResponse, type NextRequest } from "next/server";
import {
  browserFacingRequestURL,
  canonicalRedirectURL,
  configuredCanonicalAppOrigin,
} from "./lib/canonical-app-origin.mjs";

const runtimeEnvironment =
  process.env.APP_ENV ?? process.env.NEXT_PUBLIC_APP_ENV ?? process.env.NODE_ENV;
const canonicalAppOrigin = configuredCanonicalAppOrigin(
  runtimeEnvironment,
  process.env.PUBLIC_APP_URL,
);

export async function middleware(request: NextRequest) {
  const browserRequestURL = browserFacingRequestURL(
    request.nextUrl.toString(),
    request.headers.get("x-forwarded-host") ?? request.headers.get("host"),
    request.headers.get("x-forwarded-proto"),
  );
  const redirect = canonicalRedirectURL(browserRequestURL, canonicalAppOrigin);
  if (redirect) return NextResponse.redirect(redirect, 307);
  if (request.nextUrl.pathname === "/start") {
    const url = request.nextUrl.clone();
    url.pathname = "/register";
    return NextResponse.redirect(url, 308);
  }
  const protectedPage = request.nextUrl.pathname === "/product" ||
    request.nextUrl.pathname.startsWith("/product/") ||
    request.nextUrl.pathname === "/admin" ||
    request.nextUrl.pathname.startsWith("/admin/");
  if (protectedPage && process.env.NEXT_PUBLIC_PASSAGE_MODE !== "local") {
    const target = `${request.nextUrl.pathname}${request.nextUrl.search}`;
    const login = new URL("/login", request.url);
    login.searchParams.set("next", target);
    try {
      const session = await fetch(`${process.env.API_INTERNAL_BASE_URL ?? "http://api:8080"}/api/v1/session`, {
        headers: { Cookie: request.headers.get("cookie") ?? "" },
        cache: "no-store",
      });
      if (session.status === 401) return NextResponse.redirect(login, 307);
      if (!session.ok) return new NextResponse("Session verification is temporarily unavailable.", { status: 503 });
    } catch {
      return new NextResponse("Session verification is temporarily unavailable.", { status: 503 });
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
