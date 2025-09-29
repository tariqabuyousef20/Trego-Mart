"use client"
import React, { useEffect, useState } from 'react'
import { CategoryI } from '@/interfaces'
import Loading from '@/app/loading'
import Link from 'next/link'

export default function Categories() {
    const [categories, setCategories] = useState<CategoryI[]>([])
    const [isLoading, setIsLoading] = useState(true)

    async function getCategories() {
        try {
            const response = await fetch('https://ecommerce.routemisr.com/api/v1/categories')
            const data = await response.json()
            setCategories(data.data)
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
        return <Loading />
    }

    console.log('Categories length:', categories.length)

    return (
        <div className='min-h-screen bg-gray-50'>
            <div className='container mx-auto px-4 py-6'>
                <h1 className='text-3xl font-bold tracking-tight mb-8'>Categories</h1>

                {categories.length === 0 ? (
                    <div className='text-center py-8'>
                        <p className='text-muted-foreground'>No categories found</p>
                        <p className='text-sm text-muted-foreground mt-2'>Categories length: {categories.length}</p>
                    </div>
                ) : (
                    <>
                        <div className='mb-4 p-4 bg-green-100 rounded-lg'>
                            <p className='text-green-800 text-sm'>
                                Found {categories.length} categories!
                            </p>
                        </div>

                        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6'>
                            {categories.map((category, index) => (
                                <div key={category._id || index}>
                                    <Link href={`/categories/${category._id}`}>
                                        <div className='bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden'>
                                            <div className='aspect-square p-4'>
                                                <img
                                                    src={category.image || '/placeholder.jpg'}
                                                    alt={category.name || 'Category'}
                                                    className='w-full h-full object-cover rounded-lg'
                                                />
                                            </div>
                                            <div className='p-4 pt-2'>
                                                <h3 className='text-center font-medium text-sm text-gray-800'>
                                                    {category.name || 'Unknown Category'}
                                                </h3>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}