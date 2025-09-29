import { CartResponse } from "@/interfaces";
import { NextResponse } from "next/server";
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function DELETE(
    request: Request,
    { params }: { params: { productId: string } }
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

        if (!decoded?.token) {
            return NextResponse.json({
                statusMsg: 'fail',
                message: 'Invalid Token. please login again'
            }, { status: 401 });
        }

        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${params.productId}`, {
            method: "DELETE",
            headers: {
                token: decoded.token as string,
                'Content-Type': 'application/json'
            }
        });

        const data: CartResponse = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Remove from cart error:', error);
        return NextResponse.json({
            statusMsg: 'fail',
            message: 'Failed to remove item from cart'
        }, { status: 500 });
    }
}

export async function PUT(
    request: Request,
    { params }: { params: { productId: string } }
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

        if (!decoded?.token) {
            return NextResponse.json({
                statusMsg: 'fail',
                message: 'Invalid Token. please login again'
            }, { status: 401 });
        }

        const body = await request.json();
        const { count } = body;

        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${params.productId}`, {
            method: "PUT",
            headers: {
                token: decoded.token as string,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ count })
        });

        const data: CartResponse = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Update cart error:', error);
        return NextResponse.json({
            statusMsg: 'fail',
            message: 'Failed to update cart item'
        }, { status: 500 });
    }
}
