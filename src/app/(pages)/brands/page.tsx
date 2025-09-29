import React from 'react'
import { CategoryI } from '@/interfaces'
import Link from 'next/link'

async function getBrands(): Promise<CategoryI[]> {
    try {
        const response = await fetch('https://ecommerce.routemisr.com/api/v1/brands', {
            next: { revalidate: 3600 } // Cache for 1 hour
        })
        const data = await response.json()
        console.log('Brands API Response:', data)

        if (data.status === 'success' && data.data) {
            console.log('Brands set successfully:', data.data)
            return data.data
        } else if (data.data) {
            console.log('Brands set from data:', data.data)
            return data.data
        } else {
            console.log('No brands found, returning empty array')
            return []
        }
    } catch (error) {
        console.error('Error fetching brands:', error)
        return []
    }
}

export default async function Brands() {
    const brands = await getBrands()

    console.log('Current brands:', brands)
    console.log('Brands length:', brands.length)

    return (
        <div className='min-h-screen bg-gray-50'>
            <div className='container mx-auto px-4 py-6'>
                <h1 className='text-3xl font-bold tracking-tight mb-8 text-gray-800'>Brands</h1>

                {brands.length === 0 ? (
                    <div className='text-center py-8'>
                        <p className='text-muted-foreground'>No brands found</p>
                    </div>
                ) : (
                    <>
                        <div className='mb-4 p-4 bg-green-100 rounded-lg'>
                            <p className='text-green-800 text-sm'>Found {brands.length} brands!</p>
                        </div>
                        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6'>
                            {brands.map((brand, index) => (
                                <Link key={brand._id || index} href={`/brands/${brand._id}`}>
                                    <div className='bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer group'>
                                        <div className='aspect-square p-6 flex items-center justify-center'>
                                            <img
                                                src={brand.image || '/placeholder.jpg'}
                                                alt={brand.name || 'Brand'}
                                                className='max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-200'
                                            />
                                        </div>
                                        <div className='p-4 pt-2 text-center'>
                                            <h3 className='font-medium text-sm text-gray-800 group-hover:text-primary transition-colors duration-200'>
                                                {brand.name || 'Unknown Brand'}
                                            </h3>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}
