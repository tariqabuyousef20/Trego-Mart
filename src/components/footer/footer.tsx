import React from 'react'
import { MapPin, Phone, Mail } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
    return (
        <footer className=' border-t border-gray-200'>
            <div className='container mx-auto px-4 py-12'>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8'>

                    {/* Column 1 - ShopMart Information */}
                    <div className='lg:col-span-1'>
                        <div className='flex items-center mb-4'>
                            <div className='w-8 h-8 bg-black rounded flex items-center justify-center mr-3'>
                                <span className='text-white font-bold text-lg'>T</span>
                            </div>
                            <span className='text-black font-bold text-xl'>TREGO-MART</span>
                        </div>
                        <p className='text-gray-600 text-sm leading-relaxed mb-6'>
                            Your one-stop destination for the latest technology, fashion, and lifestyle products.
                            Quality guaranteed with fast shipping and excellent customer service.
                        </p>
                        <div className='space-y-3'>
                            <div className='flex items-center text-gray-600 text-sm'>
                                <MapPin className='w-4 h-4 mr-3 text-gray-500' />
                                <span>123 Shop Street, Octoper City, DC 12345</span>
                            </div>
                            <div className='flex items-center text-gray-600 text-sm'>
                                <Phone className='w-4 h-4 mr-3 text-gray-500' />
                                <span>(+20) 01093333333</span>
                            </div>
                            <div className='flex items-center text-gray-600 text-sm'>
                                <Mail className='w-4 h-4 mr-3 text-gray-500' />
                                <span>support@shopmart.com</span>
                            </div>
                        </div>
                    </div>

                    {/* Column 2 - SHOP */}
                    <div>
                        <h3 className='text-black font-bold text-sm mb-4'>SHOP</h3>
                        <ul className='space-y-3'>
                            <li><Link href='/categories/6439d2d167d9aa4ca970649f' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>Electronics</Link></li>
                            <li><Link href='/categories/6439d5b90049ad0b52b90048' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>Men Fashion</Link></li>
                            <li><Link href='/categories/6439d58a0049ad0b52b9003f' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>Women&apos;s Fashion</Link></li>
                            <li><Link href='/categories/6439d2f467d9aa4ca97064a8' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>Mobiles</Link></li>
                            <li><Link href='/categories/6439d3e067d9aa4ca97064c3' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>Home</Link></li>
                        </ul>
                    </div>

                    {/* Column 3 - CUSTOMER SERVICE */}
                    <div>
                        <h3 className='text-black font-bold text-sm mb-4'>CUSTOMER SERVICE</h3>
                        <ul className='space-y-3'>
                            <li><Link href='/products' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>Contact Us</Link></li>
                            <li><Link href='/products' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>Help Center</Link></li>
                            <li><Link href='/products' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>Track Your Order</Link></li>
                            <li><Link href='/products' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>Returns & Exchanges</Link></li>
                            <li><Link href='/products' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>Size Guide</Link></li>
                        </ul>
                    </div>

                    {/* Column 4 - ABOUT */}
                    <div>
                        <h3 className='text-black font-bold text-sm mb-4'>ABOUT</h3>
                        <ul className='space-y-3'>
                            <li><Link href='/products' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>About trego&apos;-mart</Link></li>
                            <li><Link href='/products' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>Careers</Link></li>
                            <li><Link href='/products' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>Press</Link></li>
                            <li><Link href='/products' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>Investor Relations</Link></li>
                            <li><Link href='/products' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>Sustainability</Link></li>
                        </ul>
                    </div>

                    {/* Column 5 - POLICIES */}
                    <div>
                        <h3 className='text-black font-bold text-sm mb-4'>POLICIES</h3>
                        <ul className='space-y-3'>
                            <li><Link href='/products' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>Privacy Policy</Link></li>
                            <li><Link href='/products' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>Terms of Service</Link></li>
                            <li><Link href='/products' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>Cookie Policy</Link></li>
                            <li><Link href='/products' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>Shipping Policy</Link></li>
                            <li><Link href='/products' className='text-gray-600 text-sm hover:text-black transition-colors duration-200'>Refund Policy</Link></li>
                        </ul>
                    </div>

                </div>
            </div>
        </footer>
    )
}
