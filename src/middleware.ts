import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

const protectedPages = ['/cart', '/profile', '/wishlist'];
const authPages = ['/login', '/register'];


export default async function middleware(req: NextRequest) {
    const token = await getToken({ req });

    if (protectedPages.includes(req.nextUrl.pathname)) {
        if (token) {
            return NextResponse.next()
        } else {
            const redirectURL = new URL('/login', process.env.NEXTAUTH_URL || req.nextUrl.origin)
            redirectURL.searchParams.set('callback-url', req.nextUrl.pathname)
            return NextResponse.redirect(redirectURL)
        }
    }
    if (authPages.includes(req.nextUrl.pathname)) {
        if (!token) {
            return NextResponse.next()
        } else {
            // Get callback URL from query params or default to home
            const callbackUrl = req.nextUrl.searchParams.get('callback-url') || '/';
            const redirectURL = new URL(callbackUrl, process.env.NEXTAUTH_URL || req.nextUrl.origin)
            return NextResponse.redirect(redirectURL)
        }
    }
    return NextResponse.next()

}