import { NextResponse } from "next/server";
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function POST(
    request: Request,
    { params }: { params: { cartId: string } }
) {
    try {
        const cookieStore = await cookies();
        const sessionToken = cookieStore.get('next-auth.session-token')?.value ||
            cookieStore.get('__Secure-next-auth.session-token')?.value;

        if (!sessionToken) {
            return NextResponse.json({
                statusMsg: 'fail',
                message: 'Invalid Token. please login again'
            }, { status: 401 });
        }

        const decoded = await decode({
            token: sessionToken,
            secret: process.env.NEXTAUTH_SECRET || 'fallback-secret'
        });

        console.log('Checkout session - decoded token:', decoded);

        if (!decoded) {
            return NextResponse.json({
                statusMsg: 'fail',
                message: 'Token decode failed'
            }, { status: 401 });
        }

        const body = await request.json();
        const { shippingAddress } = body;

        // Get the URL parameter from the request
        const url = new URL(request.url);
        const returnUrl = url.searchParams.get('url') || 'http://localhost:3000';

        // Use the session token directly since decoded.token might not be available
        const tokenToUse = decoded.token || sessionToken;
        console.log('Checkout session - token to use:', tokenToUse);

        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${params.cartId}?url=${returnUrl}`, {
            method: "POST",
            headers: {
                token: tokenToUse,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ shippingAddress })
        });

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Checkout session error:', error);
        return NextResponse.json({
            statusMsg: 'fail',
            message: 'Failed to create checkout session'
        }, { status: 500 });
    }
}
