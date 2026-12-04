import { getSessionCookie } from "better-auth/cookies"
import { NextRequest, NextResponse } from "next/server"

export function proxy(request: NextRequest) {
    if (getSessionCookie(request)) return NextResponse.next()

    const url = new URL("/sign-in", request.url)
    url.searchParams.set("redirect", request.nextUrl.pathname + request.nextUrl.search)
    return NextResponse.redirect(url)
}

export const config = { matcher: ["/dashboard/:path*", "/payment/:path*"] }