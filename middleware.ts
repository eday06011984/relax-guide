import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SITE_ORIGIN = "https://kaohsiung-massage.tw";

export function middleware(req: NextRequest) {
  const host = req.headers.get("host") ?? "";
  if (host.endsWith(".workers.dev")) {
    const target = new URL(
      req.nextUrl.pathname + req.nextUrl.search,
      SITE_ORIGIN,
    );
    return NextResponse.redirect(target, 301);
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
