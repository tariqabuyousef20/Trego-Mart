"use client"

import React, { useEffect, useState } from 'react'
import { CategoryI } from '@/interfaces'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface CategorySliderProps {
    className?: string
}

export default function CategorySlider({ className }: CategorySliderProps) {
    const [categories, setCategories] = useState<CategoryI[]>([])
    const [isLoading, setIsLoading] = useState(true)

    async function getCategories() {
        try {
            const response = await fetch('https://ecommerce.routemisr.com/api/v1/categories')
            const data = await response.json()
            setCategories(data.data || [])
        } catch (error) {
            console.error('Error fetching categories:', error)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        getCategories()
    }, [])

    if (isLoading) {
        return (
            <div className="w-full h-48 bg-gray-100 animate-pulse rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Loading categories...</p>
            </div>
        )
    }

    if (categories.length === 0) {
        return (
            <div className="w-full h-48 bg-gray-50 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">No categories available</p>
            </div>
        )
    }

    return (
        <div className={cn("w-full overflow-hidden", className)}>
            <div className="relative">
                {/* Animated sliding container */}
                <div className="flex animate-scroll">
                    {/* First set of categories */}
                    {categories.map((category, index) => (
                        <div key={`first-${category._id || index}`} className="flex-shrink-0 mx-4">
                            <Link href={`/categories/${category._id}`}>
                                <Card className="w-44 h-48 hover:shadow-2xl transition-all duration-300 cursor-pointer group bg-white border border-gray-100 hover:border-blue-200 hover:scale-105">
                                    <CardContent className="p-4 h-full flex flex-col items-center justify-between">
                                        <div className="relative w-32 h-32 mb-4 bg-gray-50 rounded-2xl overflow-hidden shadow-sm">
                                            <Image
                                                src={category.image || '/placeholder-category.jpg'}
                                                alt={category.name || 'Category'}
                                                fill
                                                className="object-cover group-hover:scale-110 transition-transform duration-300"
                                                sizes="128px"
                                                priority={index < 4}
                                            />
                                        </div>
                                        <div className="text-center">
                                            <p className="text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 leading-tight">
                                                {category.name || 'Unknown Category'}
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        </div>
                    ))}

                    {/* Duplicate set for seamless loop */}
                    {categories.map((category, index) => (
                        <div key={`second-${category._id || index}`} className="flex-shrink-0 mx-4">
                            <Link href={`/categories/${category._id}`}>
                                <Card className="w-44 h-48 hover:shadow-2xl transition-all duration-300 cursor-pointer group bg-white border border-gray-100 hover:border-blue-200 hover:scale-105">
                                    <CardContent className="p-4 h-full flex flex-col items-center justify-between">
                                        <div className="relative w-32 h-32 mb-4 bg-gray-50 rounded-2xl overflow-hidden shadow-sm">
                                            <Image
                                                src={category.image || '/placeholder-category.jpg'}
                                                alt={category.name || 'Category'}
                                                fill
                                                className="object-cover group-hover:scale-110 transition-transform duration-300"
                                                sizes="128px"
                                            />
                                        </div>
                                        <div className="text-center">
                                            <p className="text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 leading-tight">
                                                {category.name || 'Unknown Category'}
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
