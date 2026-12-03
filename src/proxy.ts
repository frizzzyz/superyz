import { NextResponse, type NextRequest } from "next/server";

// Vercel does not always 308 plain HTTP to HTTPS on preview/custom domains.
// HSTS only applies after a secure visit, so the first hop must be redirected here.
export function proxy(request: NextRequest) {
  // Only enforce on Vercel; locally there is no TLS terminator to redirect to.
  const onVercel = process.env.VERCEL === "1" || Boolean(process.env.VERCEL_ENV);
  const proto = request.headers.get("x-forwarded-proto");

  if (onVercel && proto === "http") {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
};

