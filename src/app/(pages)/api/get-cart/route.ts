import { CartResponse } from "@/interfaces";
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

        const decoded = await decode({
            token: sessionToken,
            secret: process.env.NEXTAUTH_SECRET || 'fallback-secret'
        });

        if (!decoded?.token) {
            return NextResponse.json({
                statusMsg: 'fail',
                message: 'Invalid Token. please login again'
            }, { status: 401 });
        }

        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
            method: "GET",
            headers: {
                token: decoded.token as string,
                'Content-Type': 'application/json'
            }
        });

        const rawData = await response.json();
        console.log('Raw Cart API Response:', JSON.stringify(rawData, null, 2));

        // Check if the response has the expected structure
        if (rawData.data && rawData.data.products) {
            console.log('Cart has products:', rawData.data.products.length);
            console.log('First product structure:', rawData.data.products[0]);
        }

        return NextResponse.json(rawData);
    } catch (error) {
        console.error('Cart API Error:', error);
        return NextResponse.json({
            statusMsg: 'fail',
            message: 'Invalid Token. please login again'
        }, { status: 401 });
    }
}