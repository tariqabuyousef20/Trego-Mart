"use client"
import { ProductI } from '@/interfaces/product';
import { Params } from 'next/dist/server/request/params'
import React, { useEffect, useState, use } from 'react'
import Image from 'next/image';
import ProductSlider from '@/components/productSlider/page';
import AddToCart from '@/components/addToCartBtn/page';

export default function ProductDetails({ params }: { params: Promise<{ productId: string }> }) {
    const [product, setProduct] = useState<ProductI | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const { productId } = use(params)

    useEffect(() => {
        async function fetchProduct() {
            try {
                const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${productId}`)
                const { data }: { data: ProductI } = await response.json()
                setProduct(data)
            } catch (error) {
                console.error('Error fetching product:', error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchProduct()
    }, [productId])

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        )
    }

    if (!product) {
        return (
            <div className="text-center py-12">
                <h2 className="text-2xl font-semibold text-gray-600">Product not found</h2>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-8">
                <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                    <div className="grid lg:grid-cols-2 gap-12 p-8">
                        {/* Product Images */}
                        <div className="flex items-center justify-center">
                            <div className="w-full max-w-md">
                                <ProductSlider images={product.images} altContent={product.title} />
                            </div>
                        </div>

                        {/* Product Details */}
                        <div className="space-y-6">
                            {/* Product Title */}
                            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                                {product.title}
                            </h1>

                            {/* Category and Brand */}
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <span className="text-base text-gray-600">Category:</span>
                                    <span className="text-base font-medium text-blue-600">{product.category.name}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-base text-gray-600">Brand:</span>
                                    <span className="text-base font-medium text-gray-900">{product.brand.name}</span>
                                </div>
                            </div>

                            {/* Rating and Stock */}
                            <div className='flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg'>
                                <div className='flex items-center gap-2'>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-yellow-500">
                                        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                                    </svg>
                                    <span className='text-lg font-semibold text-gray-900'>
                                        {product.ratingsAverage.toFixed(1)}
                                    </span>
                                </div>

                                <div className='text-lg font-medium text-green-600'>
                                    {product.quantity} in stock
                                </div>
                            </div>

                            {/* Price */}
                            <div className='py-4 border-t border-b border-gray-200'>
                                <span className='text-3xl font-bold text-gray-900'>
                                    {product.price} EGP
                                </span>
                            </div>

                            {/* Add to Cart Button */}
                            <div className='py-4'>
                                <AddToCart productId={product.id} product={product} />
                            </div>

                            {/* Description */}
                            <div className="py-4">
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">Description</h3>
                                <p className="text-base text-gray-700 leading-relaxed">{product.description}</p>
                            </div>


                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}