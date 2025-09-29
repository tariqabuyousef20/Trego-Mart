export interface OrderItem {
    _id: string
    count: number
    price: number
    product: {
        _id: string
        title: string
        imageCover: string
        brand: {
            name: string
        }
        category: {
            name: string
        }
    }
}

export interface ShippingAddress {
    details: string
    city: string
    phone: string
}

export interface User {
    _id: string
    name: string
    email: string
}

export interface Order {
    _id: string
    user: User
    cartItems: OrderItem[]
    shippingAddress: ShippingAddress
    paymentMethodType: string
    isPaid: boolean
    isDelivered: boolean
    isProcessing: boolean
    isCanceled: boolean
    isRefunded: boolean
    totalOrderPrice: number
    count: number
    createdAt: string
    updatedAt: string
}

export interface OrdersResponse {
    status: string
    count: number
    data: Order[]
}