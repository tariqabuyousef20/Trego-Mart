'use client'
import React, { useEffect, useState } from 'react'
import { ProductI } from '@/interfaces'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { HeartIcon, ShoppingCartIcon } from 'lucide-react'
import Link from 'next/link'
import AddToCart from '@/components/addToCartBtn/page'

export default function Products() {
    const [products, setProducts] = useState<ProductI[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        async function fetchProducts() {
            try {
                console.log('Fetching products...')
                const response = await fetch('https://ecommerce.routemisr.com/api/v1/products')
                console.log('Response status:', response.status)
                const data = await response.json()
                console.log('Products data:', data)
                setProducts(data.data || [])
                setIsLoading(false)
            } catch (error) {
                console.error('Error fetching products:', error)
                setIsLoading(false)
            }
        }
        fetchProducts()
    }, [])

    if (isLoading) {
        return (
            <div className='min-h-screen flex items-center justify-center'>
                <div className='text-center'>
                    <div className='rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4 animate-spin' />
                    <p className='text-gray-600'>
                        Loading products...
                    </p>
                </div>
            </div>
        )
    }

    return (
        <div className='min-h-screen '>
            <div className='container mx-auto px-4 py-6'>
                <h1 className='text-3xl font-bold tracking-tight mb-8'>All Products</h1>

                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                    {products.map((product) => (
                        <div key={product.id} className='bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col'>
                            {/* Product Image */}
                            <Link href={'/products/' + product.id}>
                                <div className='aspect-square bg-gray-50 relative overflow-hidden'>
                                    <Image
                                        src={product.imageCover}
                                        alt={product.title}
                                        fill
                                        className='object-cover hover:scale-105 transition-transform duration-300'
                                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                    />
                                </div>
                            </Link>

                            {/* Product Info */}
                            <div className='p-4 flex flex-col flex-grow space-y-3'>
                                {/* Product Title */}
                                <h3 className='font-bold text-lg text-gray-900 leading-tight line-clamp-2'>
                                    {product.title}
                                </h3>

                                {/* Category and Brand */}
                                <div className='space-y-1'>
                                    <p className='text-sm text-blue-600 font-medium'>
                                        {product.category.name}
                                    </p>
                                    <p className='text-sm text-gray-600'>
                                        Brand: {product.brand.name}
                                    </p>
                                </div>

                                {/* Rating and Stock */}
                                <div className='flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg'>
                                    <div className='flex items-center gap-1'>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-yellow-500">
                                            <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                                        </svg>
                                        <span className='text-sm font-semibold text-gray-900'>
                                            {product.ratingsAverage.toFixed(1)}
                                        </span>
                                    </div>

                                    <div className='text-sm font-medium text-green-600'>
                                        {product.quantity} in stock
                                    </div>
                                </div>

                                {/* Price */}
                                <div className='pt-2 border-t border-gray-100'>
                                    <span className='text-2xl font-bold text-gray-900'>
                                        {product.price} EGP
                                    </span>
                                </div>

                                {/* Add to Cart Button - Push to bottom */}
                                <div className='pt-4 mt-auto'>
                                    <AddToCart productId={product.id} product={product} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}