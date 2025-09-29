'use client'
import { useContext, useEffect, useState } from 'react'
import { CartContext } from '@/components/Context/CartContext'
import { Button } from '@/components/ui/button'
import { Minus, Plus, Trash2 } from 'lucide-react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Checkout from '@/components/checkout/checkout'

export default function Cart() {
    const { cartData, removeFromCart, updateCartItemQuantity, clearCart, isLoading: cartLoading } = useContext(CartContext)
    const [isLoading, setIsLoading] = useState(false)
    const { data: session, status } = useSession()
    const router = useRouter()

    // Debug logging
    console.log('Cart Data:', cartData)
    console.log('Cart Data Structure:', cartData ? {
        status: cartData.status,
        numOfCartItems: cartData.numOfCartItems,
        cartId: cartData.cartId,
        hasData: !!cartData.data,
        dataStructure: cartData.data ? {
            hasProducts: !!cartData.data.products,
            productsLength: cartData.data.products?.length,
            firstProduct: cartData.data.products?.[0] ? {
                hasProduct: !!cartData.data.products[0].product,
                productStructure: cartData.data.products[0].product ? {
                    hasTitle: !!cartData.data.products[0].product.title,
                    hasImageCover: !!cartData.data.products[0].product.imageCover,
                    hasBrand: !!cartData.data.products[0].product.brand,
                    hasCategory: !!cartData.data.products[0].product.category
                } : null
            } : null
        } : null
    } : null)
    console.log('Cart Loading:', cartLoading)
    console.log('Session Status:', status)

    useEffect(() => {
        // Only redirect if we're sure the user is not authenticated and session loading is complete
        if (status === 'unauthenticated') {
            router.push('/login')
        }
    }, [status, router])

    // Show loading only while session is being loaded or initial cart loading
    if (status === 'loading' || (cartLoading && !cartData)) {
        return (
            <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
                <div className='text-center'>
                    <div className='rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4 animate-spin' />
                    <p className='text-gray-600'>Loading your cart...</p>
                </div>
            </div>
        )
    }

    const handleQuantityChange = async (productId: string, newQuantity: number) => {
        setIsLoading(true)
        try {
            if (newQuantity < 1) {
                await removeFromCart(productId)
            } else {
                await updateCartItemQuantity(productId, newQuantity)
            }
        } finally {
            setIsLoading(false)
        }
    }

    const handleRemoveItem = async (productId: string) => {
        setIsLoading(true)
        try {
            await removeFromCart(productId)
        } finally {
            setIsLoading(false)
        }
    }

    const handleClearCart = async () => {
        setIsLoading(true)
        try {
            await clearCart()
        } finally {
            setIsLoading(false)
        }
    }

    if (!cartData || !cartData.data || cartData.data.products.length === 0) {
        return (
            <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
                <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-8 max-w-md mx-4'>
                    <div className='text-center'>
                        <h2 className='text-2xl font-bold text-gray-900 mb-4'>Your cart is empty</h2>
                        <p className='text-gray-600 mb-6'>Looks like you haven't added any items to your cart yet.</p>
                        <Button asChild className='w-full'>
                            <Link href='/products'>Start Shopping</Link>
                        </Button>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className='min-h-screen bg-gray-50'>
            <div className='container mx-auto px-4 py-6'>
                <div className='mb-8'>
                    <h1 className='text-3xl font-bold text-gray-900 mb-2'>Shopping Cart</h1>
                    <p className='text-gray-600'>
                        {cartData?.numOfCartItems || 0} {(cartData?.numOfCartItems || 0) === 1 ? 'item' : 'items'} in your cart
                    </p>
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                    {/* Cart Items */}
                    <div className='lg:col-span-2 space-y-4'>
                        {cartData?.data?.products?.map((item, index) => {
                            console.log('Rendering cart item:', item);
                            return (
                                <div key={item._id} className='bg-white rounded-lg shadow-sm border border-gray-200 p-4'>
                                    <div className='flex gap-4'>
                                        {/* Product Image */}
                                        <div className="flex-shrink-0">
                                            <img
                                                src={item.product?.imageCover || '/placeholder.jpg'}
                                                alt={item.product?.title || 'Product'}
                                                className='w-20 h-20 rounded-lg object-cover'
                                                onError={(e) => {
                                                    console.log('Image load error for:', item.product?.imageCover);
                                                    e.currentTarget.src = '/placeholder.jpg';
                                                }}
                                            />
                                        </div>

                                        {/* Product Details */}
                                        <div className='flex-1 min-w-0'>
                                            {/* Product Name */}
                                            <h3 className='font-bold text-lg text-gray-900 mb-1'>
                                                {item.product?.title || 'Unknown Product'}
                                            </h3>

                                            {/* Brand and Category */}
                                            <p className='text-sm text-gray-600 mb-3'>
                                                {item.product?.brand?.name || 'Unknown Brand'}.{item.product?.category?.name || 'Unknown Category'}
                                            </p>

                                            {/* Quantity Controls */}
                                            <div className='flex items-center gap-3 mb-3'>
                                                <button
                                                    onClick={() => handleQuantityChange(item.product?._id || item.product?.id, item.count - 1)}
                                                    disabled={isLoading || item.count <= 1}
                                                    className={`w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center ${isLoading || item.count <= 1
                                                        ? 'opacity-50 cursor-not-allowed'
                                                        : 'hover:bg-gray-50 cursor-pointer'
                                                        }`}
                                                >
                                                    <Minus className="h-4 w-4" />
                                                </button>
                                                <span className='text-sm font-medium min-w-[2rem] text-center'>
                                                    {item.count}
                                                </span>
                                                <button
                                                    onClick={() => handleQuantityChange(item.product?._id || item.product?.id, item.count + 1)}
                                                    disabled={isLoading}
                                                    className={`w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center ${isLoading
                                                        ? 'opacity-50 cursor-not-allowed'
                                                        : 'hover:bg-gray-50 cursor-pointer'
                                                        }`}
                                                >
                                                    <Plus className="h-4 w-4" />
                                                </button>
                                            </div>

                                            {/* Price */}
                                            <div className='text-lg font-bold text-gray-900 mb-2'>
                                                EGP {item.price.toFixed(2)}
                                            </div>

                                            {/* Remove Link */}
                                            <button
                                                onClick={() => handleRemoveItem(item.product?._id || item.product?.id)}
                                                disabled={isLoading}
                                                className={`text-sm font-medium ${isLoading
                                                    ? 'text-gray-400 cursor-not-allowed'
                                                    : 'text-red-600 hover:text-red-700'
                                                    }`}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Order Summary */}
                    <div className='lg:col-span-1'>
                        <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-6'>
                            <h2 className='text-xl font-bold text-gray-900 mb-6'>Order Summary</h2>

                            <div className='space-y-4'>
                                {/* Subtotal */}
                                <div className='flex justify-between items-center'>
                                    <span className='text-gray-700'>Subtotal({cartData?.numOfCartItems || 0} items)</span>
                                    <span className='font-bold text-gray-900'>EGP {cartData?.data?.totalCartPrice?.toFixed(2) || '0.00'}</span>
                                </div>

                                {/* Shipping */}
                                <div className='flex justify-between items-center'>
                                    <span className='text-gray-700'>Shipping</span>
                                    <span className='text-green-600 font-medium'>Free</span>
                                </div>

                                {/* Total */}
                                <div className='flex justify-between items-center pt-4 border-t border-gray-200'>
                                    <span className='text-lg font-bold text-gray-900'>Total</span>
                                    <span className='text-lg font-bold text-gray-900'>EGP {cartData?.data?.totalCartPrice?.toFixed(2) || '0.00'}</span>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className='space-y-3 pt-6'>
                                {cartData?.cartId && (
                                    <Checkout cartId={cartData.cartId} />
                                )}

                                <div className='text-center'>
                                    <Link href='/products' className='text-blue-600 hover:text-blue-700 font-medium'>
                                        Continue Shopping
                                    </Link>
                                </div>

                                <Button
                                    variant="ghost"
                                    onClick={handleClearCart}
                                    disabled={isLoading}
                                    className='w-full h-10 text-red-600 hover:text-red-700 hover:bg-red-50'
                                >
                                    <Trash2 className="h-4 w-4 mr-2" />
                                    Clear Cart
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}