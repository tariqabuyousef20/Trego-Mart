
"use server"

import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function addToCartAction(productId: string) {
    try {
        const cookieStore = await cookies();
        const sessionToken = cookieStore.get('next-auth.session-token')?.value ||
            cookieStore.get('__Secure-next-auth.session-token')?.value;

        if (!sessionToken) {
            return {
                status: 'fail',
                message: 'Invalid Token. please login again'
            };
        }

        const decoded = await decode({
            token: sessionToken,
            secret: process.env.NEXTAUTH_SECRET || 'fallback-secret'
        });

        if (!decoded?.token) {
            return {
                status: 'fail',
                message: 'Invalid Token. please login again'
            };
        }

        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
            method: 'POST',
            body: JSON.stringify({ productId }),
            headers: {
                token: decoded.token as string,
                'Content-Type': 'application/json'
            }
        });

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Add to Cart Error:', error);
        return {
            status: 'fail',
            message: 'An error occurred while adding to cart'
        };
    }
}