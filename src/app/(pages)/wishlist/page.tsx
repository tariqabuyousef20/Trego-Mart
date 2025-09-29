"use client"
import React, { useContext } from 'react'
import { WishlistContext } from '@/components/Context/WishlistContext'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Heart, ShoppingCart, Loader2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { formatCurrency } from '@/Helpers/formatPrice'
import AddToCart from '@/components/addToCartBtn/page'

export default function WishlistPage() {
    const { wishlistData, isLoading, removeFromWishlist } = useContext(WishlistContext)

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-96">
                <Loader2 className="animate-spin w-8 h-8" />
            </div>
        )
    }

    if (!wishlistData || wishlistData.count === 0) {
        return (
            <div className="text-center py-12">
                <Heart className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <h2 className="text-2xl font-semibold text-gray-600 mb-2">Your Wishlist is Empty</h2>
                <p className="text-gray-500 mb-6">Start adding products you love to your wishlist!</p>
                <Link href="/products">
                    <Button>Browse Products</Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">My Wishlist</h1>
                <Badge variant="secondary" className="text-lg px-3 py-1">
                    {wishlistData.count} {wishlistData.count === 1 ? 'item' : 'items'}
                </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {(wishlistData?.data ?? []).map((product) => (
                    <Card key={product._id} className="group hover:shadow-lg transition-shadow duration-300">
                        <CardHeader className="p-0">
                            <Link href={`/products/${product._id}`}>
                                <div className="relative aspect-square overflow-hidden rounded-t-lg cursor-pointer">
                                    <Image
                                        src={product.imageCover}
                                        alt={product.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                            </Link>
                        </CardHeader>
                        <CardContent className="p-4">
                            <Link href={`/products/${product._id}`}>
                                <CardTitle className="text-lg font-semibold mb-2 line-clamp-2 hover:text-primary transition-colors cursor-pointer">
                                    {product.title}
                                </CardTitle>
                            </Link>

                            <div className="flex items-center gap-2 mb-3">
                                <Badge variant="outline" className="text-xs">
                                    {product.brand.name}
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                    {product.category.name}
                                </Badge>
                            </div>

                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <span className="text-2xl font-bold text-green-600">
                                        {formatCurrency(product.price)}
                                    </span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <span className="text-yellow-500">★</span>
                                    <span className="text-sm text-gray-600">
                                        {product.ratingsAverage.toFixed(1)} ({product.ratingsQuantity})
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center ">
                                <div className="flex-1">
                                    <AddToCart productId={product._id} product={product} hideWishlistIcon={true} />
                                </div>
                                <Button
                                    variant="destructive"
                                    size="sm"
                                    onClick={() => removeFromWishlist(product._id)}
                                >
                                    <Heart className="w-4 h-4 fill-current" />
                                    Remove
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
