"use client"
import React, { useEffect, useState } from 'react'
import { formatCurrency } from '@/Helpers/formatPrice'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, Package, MapPin, CreditCard, User, Mail, Phone, Truck, CheckCircle, Clock, XCircle, RefreshCw } from 'lucide-react'
import Loading from '@/app/loading'
import Link from 'next/link'

interface OrderItem {
    _id: string
    product?: {
        _id: string
        title: string
        imageCover: string
        brand?: { name: string }
        category?: { name: string }
    }
    count: number
    price: number
}

interface Order {
    _id: string
    createdAt: string
    totalOrderPrice: number
    count: number
    isDelivered: boolean
    isProcessing: boolean
    isCanceled: boolean
    isRefunded: boolean
    user?: {
        name: string
        email: string
    }
    shippingAddress?: {
        details: string
        city: string
        phone: string
    }
    paymentMethodType: string
    cartItems?: OrderItem[]
    items?: OrderItem[]
    products?: OrderItem[]
}

export default function AllOrders() {
    const [orders, setOrders] = useState<Order[]>([])
    const [isLoading, setIsLoading] = useState(true)

    async function getUserOrders() {
        try {
            const response = await fetch('/api/orders/user')
            const data = await response.json()
            console.log('Full API Response:', data)

            if (data.status === 'success') {
                setOrders(data.data)
                console.log('Orders set successfully:', data.data)
            } else if (data.data) {
                // Try to set orders even if status is not 'success'
                setOrders(data.data)
                console.log('Orders set from data (status not success):', data.data)
            } else if (Array.isArray(data)) {
                // If data is directly an array
                setOrders(data)
                console.log('Orders set directly from array:', data)
            } else {
                console.log('API response status is not success and no data found:', data.status)
                console.log('Full response structure:', JSON.stringify(data, null, 2))
            }
        } catch (error) {
            console.error('Error fetching orders:', error)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        getUserOrders()
    }, [])

    const getOrderStatusBadge = (order: Order) => {
        if (order.isDelivered) {
            return <Badge variant="default" className="bg-green-100 text-green-800 border-green-200"><CheckCircle className="w-3 h-3 mr-1" />Delivered</Badge>
        } else if (order.isProcessing) {
            return <Badge variant="default" className="bg-blue-100 text-blue-800 border-blue-200"><Clock className="w-3 h-3 mr-1" />Processing</Badge>
        } else if (order.isCanceled) {
            return <Badge variant="destructive"><XCircle className="w-3 h-3 mr-1" />Canceled</Badge>
        } else if (order.isRefunded) {
            return <Badge variant="default" className="bg-orange-100 text-orange-800 border-orange-200"><RefreshCw className="w-3 h-3 mr-1" />Refunded</Badge>
        } else {
            return <Badge variant="outline"><Clock className="w-3 h-3 mr-1" />Pending</Badge>
        }
    }

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    if (isLoading) {
        return <Loading />
    }

    console.log('Current orders state:', orders)
    console.log('Orders length:', orders.length)
    if (orders.length > 0) {
        console.log('First order:', orders[0])
        console.log('First order keys:', Object.keys(orders[0]))
        console.log('First order cartItems:', orders[0]?.cartItems)
        console.log('First order items:', orders[0]?.items)
        console.log('First order products:', orders[0]?.products)
    }

    if (orders.length === 0) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="text-center">
                    <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                    <h2 className="text-2xl font-bold mb-2">No Orders Found</h2>
                    <p className="text-muted-foreground mb-6">You haven&apos;t placed any orders yet.</p>
                    <Link href="/products">
                        <Button>Start Shopping</Button>
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className='container mx-auto px-4 py-6'>
            <h1 className='text-3xl font-bold tracking-tight'>My Orders</h1>
            <p className='text-muted-foreground mt-1'>{orders.length} order{orders.length !== 1 ? 's' : ''} found</p>

            <div className='space-y-4 mt-6'>
                {orders.map((order) => (
                    <div key={order._id} className='rounded-xl border p-4 shadow-sm bg-card'>
                        <div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4'>
                            <div>
                                <h3 className='font-semibold text-lg'>Order #{order._id?.slice(-8)?.toUpperCase() || 'Unknown'}</h3>
                                <div className='flex items-center gap-2 mt-1'>
                                    <Calendar className='w-4 h-4 text-muted-foreground' />
                                    <span className='text-sm text-muted-foreground'>
                                        {order.createdAt ? formatDate(order.createdAt) : 'Unknown Date'}
                                    </span>
                                </div>
                            </div>
                            <div className='flex flex-col sm:items-end gap-2'>
                                {getOrderStatusBadge(order)}
                                <div className='text-right'>
                                    <div className='text-xl font-bold text-primary'>
                                        {formatCurrency(order.totalOrderPrice || 0)}
                                    </div>
                                    <div className='text-sm text-muted-foreground'>
                                        {order.count || 0} item{(order.count || 0) !== 1 ? 's' : ''}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-4'>
                            {/* Customer Info */}
                            <div className='space-y-2'>
                                <h4 className='font-medium text-sm text-muted-foreground'>Customer Info</h4>
                                <div className='space-y-1'>
                                    <div className='flex items-center gap-2'>
                                        <User className='w-4 h-4 text-muted-foreground' />
                                        <span className='text-sm'>{order.user?.name || 'Unknown'}</span>
                                    </div>
                                    <div className='flex items-center gap-2'>
                                        <Mail className='w-4 h-4 text-muted-foreground' />
                                        <span className='text-sm'>{order.user?.email || 'Unknown'}</span>
                                    </div>
                                    <div className='flex items-center gap-2'>
                                        <Phone className='w-4 h-4 text-muted-foreground' />
                                        <span className='text-sm'>{order.shippingAddress?.phone || 'Unknown'}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Shipping Address */}
                            <div className='space-y-2'>
                                <h4 className='font-medium text-sm text-muted-foreground'>Shipping Address</h4>
                                <div className='flex items-start gap-2'>
                                    <MapPin className='w-4 h-4 text-muted-foreground mt-0.5' />
                                    <div className='text-sm'>
                                        <div>{order.shippingAddress?.details || 'No address'}</div>
                                        <div className='text-muted-foreground'>{order.shippingAddress?.city || 'No city'}</div>
                                    </div>
                                </div>
                            </div>

                            {/* Payment & Delivery */}
                            <div className='space-y-2'>
                                <h4 className='font-medium text-sm text-muted-foreground'>Payment & Delivery</h4>
                                <div className='space-y-1'>
                                    <div className='flex items-center gap-2'>
                                        <CreditCard className='w-4 h-4 text-muted-foreground' />
                                        <span className='text-sm capitalize'>{order.paymentMethodType || 'Unknown'}</span>
                                    </div>
                                    <div className='flex items-center gap-2'>
                                        <Truck className='w-4 h-4 text-muted-foreground' />
                                        <span className='text-sm'>
                                            {order.isDelivered ? 'Delivered' : order.isProcessing ? 'In Transit' : 'Preparing'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Order Items */}
                        <div className='pt-4 border-t'>
                            <h4 className='font-medium text-sm text-muted-foreground mb-3'>Order Items</h4>
                            <div className='space-y-2'>
                                {(order.cartItems || order.items || order.products) && Array.isArray(order.cartItems || order.items || order.products) ? (
                                    (order.cartItems || order.items || order.products)!.map((item: OrderItem, index: number) => (
                                        <div key={item._id || index} className='flex items-center gap-3 p-2 rounded-lg border bg-muted/30'>
                                            <img
                                                src={item.product?.imageCover || '/placeholder.jpg'}
                                                alt={item.product?.title || 'Product'}
                                                className='w-10 h-10 rounded-lg object-cover'
                                            />
                                            <div className='flex-1 min-w-0'>
                                                <h5 className='font-medium text-sm line-clamp-1'>{item.product?.title || 'Unknown Product'}</h5>
                                                <p className='text-xs text-muted-foreground'>
                                                    {item.product?.brand?.name || 'Unknown Brand'} • {item.product?.category?.name || 'Unknown Category'}
                                                </p>
                                            </div>
                                            <div className='text-right'>
                                                <div className='text-sm font-medium'>Qty: {item.count || 0}</div>
                                                <div className='text-sm text-muted-foreground'>{formatCurrency(item.price || 0)}</div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className='text-sm text-muted-foreground p-2'>No items found</div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Home Button */}
            <div className='mt-8 text-center'>
                <Link href='/'>
                    <Button variant='outline' className='px-8'>
                        Back to Home
                    </Button>
                </Link>
            </div>
        </div>
    )
}
