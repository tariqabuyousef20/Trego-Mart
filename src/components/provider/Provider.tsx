"use client"
import { SessionProvider } from 'next-auth/react'
import React, { ReactNode } from 'react'
import CartContextProvider from '../Context/CartContext'
import WishlistContextProvider from '../Context/WishlistContext'
import { UserProvider } from '../Context/UserContext'
import Navbar from '../Navbar/page'
import Footer from '../footer/footer'

export default function Provider({ children }: { children: ReactNode }) {
    return (
        <>
            <SessionProvider>
                <UserProvider>
                    <CartContextProvider>
                        <WishlistContextProvider>
                            <Navbar />
                            <div className="container mx-auto py-4">
                                {children}
                                <Footer />
                            </div>
                        </WishlistContextProvider>
                    </CartContextProvider>
                </UserProvider>
            </SessionProvider>
        </>
    )
}
