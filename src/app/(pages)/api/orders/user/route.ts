import { NextResponse } from "next/server";
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function GET() {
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

        // Try to decode the token
        let decoded;
        try {
            decoded = await decode({
                token: sessionToken,
                secret: process.env.NEXTAUTH_SECRET || 'fallback-secret'
            });
        } catch (error) {
            console.error('Token decode error:', error);
            return NextResponse.json({
                statusMsg: 'fail',
                message: 'Invalid Token. please login again'
            }, { status: 401 });
        }

        if (!decoded) {
            return NextResponse.json({
                statusMsg: 'fail',
                message: 'Token decode failed'
            }, { status: 401 });
        }

        // Get user info from the decoded token
        console.log('Full decoded token structure:', JSON.stringify(decoded, null, 2));
        console.log('Decoded token keys:', Object.keys(decoded || {}));

        // Extract the ecommerce API token from our NextAuth JWT
        const ecommerceToken = (decoded as { token?: string })?.token as string | undefined;

        // Decode the ecommerce JWT payload (no secret required to read payload)
        let userId: string | undefined = undefined;
        try {
            if (ecommerceToken) {
                const base64 = ecommerceToken.split('.')[1];
                const payloadJson = Buffer.from(base64, 'base64').toString('utf8');
                const payload = JSON.parse(payloadJson);
                userId = payload.id as string | undefined;
            }
        } catch (e) {
            console.error('Failed to decode ecommerce token payload:', e);
        }

        console.log('User ID from token:', userId);
        console.log('decoded.id:', decoded.id);
        console.log('decoded.sub:', decoded.sub);
        console.log('decoded.user_id:', decoded.user_id);
        console.log('decoded.userId:', decoded.userId);

        if (!userId || !ecommerceToken) {
            return NextResponse.json({
                statusMsg: 'fail',
                message: 'User ID not found in token'
            }, { status: 401 });
        }

        const tokenToUse = ecommerceToken;

        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`, {
            method: "GET",
            headers: {
                token: tokenToUse,
                'Content-Type': 'application/json'
            }
        });

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Get user orders error:', error);
        return NextResponse.json({
            statusMsg: 'fail',
            message: 'Failed to fetch orders'
        }, { status: 500 });
    }
}
