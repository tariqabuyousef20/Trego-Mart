"use client"
import React, { useContext, useState } from 'react'
import { Button } from '../ui/button'
import { HeartIcon, Loader2, ShoppingCartIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import { CartContext } from '../Context/CartContext'
import { WishlistContext } from '../Context/WishlistContext'
import { ProductI } from '@/interfaces'
import { addToCartAction } from '@/app/(pages)/products/_action/addToCart.action'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function AddToCart({ productId, product, hideWishlistIcon = false }: { productId: string, product?: ProductI, hideWishlistIcon?: boolean }) {
    const [isLoading, setIsLoading] = useState(false)
    const { getCart, setCartData } = useContext(CartContext)
    const { wishlistData, addToWishlist, removeFromWishlist } = useContext(WishlistContext)
    const session = useSession()
    let router = useRouter();
    async function addProductToCart() {
        if (session.status == 'authenticated') {
            setIsLoading(true)
            const data = await addToCartAction(productId)
            if (data.status === "success") {
                await getCart() // Refresh cart data to get the correct structure
                toast.success(data.message)
            } else {
                toast.error(data.message || 'Failed to add to cart')
            }
            console.log(data);
            setIsLoading(false)

        } else {
            router.push('/login')
        }

    }
    return (
        <div className='flex items-center gap-3 w-full'>
            <Button
                disabled={isLoading}
                onClick={addProductToCart}
                className='flex-1 bg-gradient-to-l from-blue-300 to-blue-500 text-white hover:bg-gray-800 hover:shadow-lg hover:scale-105 transition-all duration-300 h-12 font-semibold text-base'
            >
                {isLoading ? <Loader2 className='animate-spin mr-2 h-5 w-5' /> : <ShoppingCartIcon className='mr-2 h-5 w-5' />}
                Add To Cart
            </Button>
            {product && !hideWishlistIcon && (
                <Button
                    variant="outline"
                    size="icon"
                    className={`h-12 w-12 border-2 hover:shadow-lg hover:scale-105 transition-all duration-300 ${(wishlistData?.data ?? []).some(item => item._id === product._id) ? 'text-red-500 border-red-200 hover:bg-red-50 hover:text-red-600' : 'text-gray-500 border-gray-200 hover:bg-red-50 hover:text-red-500 hover:border-red-200'}`}
                    onClick={() => {
                        if (session.status === 'authenticated') {
                            const isInWishlist = (wishlistData?.data ?? []).some(item => item._id === product._id)
                            if (isInWishlist) {
                                removeFromWishlist(product._id)
                            } else {
                                addToWishlist(product._id)
                            }
                        } else {
                            router.push('/login')
                        }
                    }}
                >
                    <HeartIcon className={`h-5 w-5 ${(wishlistData?.data ?? []).some(item => item._id === product._id) ? 'fill-current' : ''}`} />
                </Button>
            )}
            {!product && !hideWishlistIcon && <HeartIcon />}
        </div>
    )
}
