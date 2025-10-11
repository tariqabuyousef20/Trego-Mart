import { NextResponse } from "next/server";
// 🧩 استيراد NextResponse لإنشاء استجابة من Next.js API Routes

import { decode } from "next-auth/jwt";
// 🧩 استيراد دالة decode من next-auth لفك تشفير الـ JWT (الرمز المميز)

import { cookies } from "next/headers";
// 🧩 استيراد cookies من next/headers للوصول إلى الكوكيز في الطلب

// 🎯 دالة POST لمعالجة طلبات الدفع (Checkout)
export async function POST(
    request: Request,
    { params }: { params: { cartId: string } }
) {
    try {
        // 🔐 جلب الكوكيز الخاصة بالطلب
        const cookieStore = await cookies();

        // 🧩 محاولة استخراج رمز الجلسة (session token) من الكوكيز
        const sessionToken = cookieStore.get('next-auth.session-token')?.value ||
            cookieStore.get('__Secure-next-auth.session-token')?.value;

        // ⚠️ في حال لم يكن هناك رمز جلسة صالح
        if (!sessionToken) {
            // 🚫 الرد برسالة فشل 401 (غير مصرح)
            return NextResponse.json({
                statusMsg: 'fail',
                message: 'Invalid Token. please login again'
            }, { status: 401 });
        }

        // 🎯 فك تشفير الرمز باستخدام دالة decode للتحقق من صحته
        const decoded = await decode({
            token: sessionToken,
            secret: process.env.NEXTAUTH_SECRET || 'fallback-secret'
        });

        console.log('Checkout session - decoded token:', decoded);

        // ⚠️ في حال فشل فك التشفير أو لم يتم فك تشفيره بنجاح
        if (!decoded) {
            return NextResponse.json({
                statusMsg: 'fail',
                message: 'Token decode failed'
            }, { status: 401 });
        }

        // 🧩 استخراج بيانات الشحن من الجسم المرسل في الطلب
        const body = await request.json();
        const { shippingAddress } = body;

        // 🧩 استخراج الـ URL من معلمات الطلب (تحديد مكان العودة بعد الدفع)
        const url = new URL(request.url);
        const returnUrl = url.searchParams.get('url') || process.env.NEXTAUTH_URL || 'http://localhost:3000';

        // 🧩 استخدام الرمز المميز مباشرة لأن decoded.token قد لا يكون متاحًا
        const tokenToUse = decoded.token || sessionToken;
        console.log('Checkout session - token to use:', tokenToUse);

        // 🛒 إرسال طلب إلى API لإنشاء جلسة الدفع مع بيانات الشحن
        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${params.cartId}?url=${returnUrl}`, {
            method: "POST",
            headers: {
                token: tokenToUse,  // تمرير الرمز المميز في رأس الطلب
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ shippingAddress })  // إرسال بيانات الشحن
        });

        // 🧩 تحويل استجابة الـ API إلى JSON
        const data = await response.json();

        // ✅ إرجاع استجابة الـ API بعد إنشاء جلسة الدفع
        return NextResponse.json(data);
    } catch (error) {
        // 🧯 في حالة حدوث خطأ أثناء التنفيذ
        console.error('Checkout session error:', error);

        // 🚫 الرد برسالة فشل 500 في حالة حدوث خطأ أثناء إنشاء الجلسة
        return NextResponse.json({
            statusMsg: 'fail',
            message: 'Failed to create checkout session'
        }, { status: 500 });
    }
}
