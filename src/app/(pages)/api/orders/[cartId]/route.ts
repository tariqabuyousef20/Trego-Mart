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

        console.log('Order creation - decoded token:', decoded);

        if (!decoded) {
            return NextResponse.json({
                statusMsg: 'fail',
                message: 'Token decode failed'
            }, { status: 401 });
        }

        const body = await request.json();
        const { shippingAddress } = body;

        // Use the session token directly since decoded.token might not be available
        const tokenToUse = decoded.token || sessionToken;
        console.log('Order creation - token to use:', tokenToUse);

        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${params.cartId}`, {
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
        console.error('Create order error:', error);
        return NextResponse.json({
            statusMsg: 'fail',
            message: 'Failed to create order'
        }, { status: 500 });
    }
}
