import React from 'react'
import { ProductI } from '@/interfaces'
import Link from 'next/link'
import { formatCurrency } from '@/Helpers/formatPrice'

async function getProductsByCategory(categoryId: string): Promise<{ products: ProductI[], categoryName: string }> {
    try {
        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products?category=${categoryId}`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        })
        const data = await response.json()
        console.log('Products API Response:', data)

        let products: ProductI[] = []
        let categoryName = ''

        if (data.status === 'success' && data.data && data.data.data) {
            products = data.data.data
            if (products.length > 0) {
                categoryName = products[0].category.name
            }
            console.log('Products set successfully:', data.data.data)
        } else if (data.data && Array.isArray(data.data)) {
            products = data.data
            if (products.length > 0) {
                categoryName = products[0].category.name
            }
            console.log('Products set from direct array:', data.data)
        } else {
            console.log('No products found, data structure:', data)
        }

        return { products, categoryName }
    } catch (error) {
        console.error('Error fetching products:', error)
        return { products: [], categoryName: '' }
    }
}

interface CategoriesDetailsProps {
    params: Promise<{
        categoriesId: string
    }>
}

export default async function CategoriesDetails({ params }: CategoriesDetailsProps) {
    const { categoriesId } = await params
    const { products, categoryName } = await getProductsByCategory(categoriesId)

    return (
        <div className='min-h-screen'>
            <div className='container mx-auto px-4 py-6'>
                <div className='mb-6'>
                    <Link
                        href="/categories"
                        className='text-primary hover:text-primary/80 transition-colors duration-200 mb-4 inline-block'
                    >
                        ← Back to Categories
                    </Link>
                    <h1 className='text-3xl font-bold tracking-tight text-gray-800'>
                        {categoryName ? `${categoryName} Products` : 'Category Products'}
                    </h1>
                    <p className='text-muted-foreground mt-2'>
                        {products.length} product{products.length !== 1 ? 's' : ''} found
                    </p>
                </div>

                {products.length === 0 ? (
                    <div className='text-center py-12'>
                        <p className='text-muted-foreground text-lg'>No products found in this category</p>
                        <Link
                            href="/categories"
                            className='text-primary hover:text-primary/80 transition-colors duration-200 mt-4 inline-block'
                        >
                            Browse other categories
                        </Link>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                        {products.map((product) => (
                            <Link key={product._id} href={`/products/${product._id}`}>
                                <div className='bg-white rounded-xl border shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer group'>
                                    <div className='aspect-square p-4'>
                                        <img
                                            src={product.imageCover || '/placeholder.jpg'}
                                            alt={product.title}
                                            className='w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-200'
                                        />
                                    </div>
                                    <div className='p-4 pt-2'>
                                        <h3 className='font-medium text-sm text-gray-800 group-hover:text-primary transition-colors duration-200 line-clamp-2 mb-2'>
                                            {product.title}
                                        </h3>
                                        <div className='flex items-center justify-between'>
                                            <span className='text-lg font-bold text-primary'>
                                                {formatCurrency(product.price)}
                                            </span>
                                            <div className='flex items-center'>
                                                <span className='text-yellow-500 text-sm'>★</span>
                                                <span className='text-sm text-gray-600 ml-1'>
                                                    {product.ratingsAverage.toFixed(1)}
                                                </span>
                                            </div>
                                        </div>
                                        <p className='text-xs text-muted-foreground mt-1'>
                                            {product.quantity} in stock
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}