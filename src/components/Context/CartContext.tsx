"use client"
import { CartResponse } from "@/interfaces";
import { createContext, ReactNode, useEffect, useState } from "react";
import { useSession } from "next-auth/react";

export const CartContext = createContext<{
    cartData: CartResponse | null,
    setCartData: (value: CartResponse | null) => void,
    isLoading: boolean,
    setIsLoading: (value: boolean) => void,
    getCart: () => void,
    removeFromCart: (productId: string) => Promise<void>,
    updateCartItemQuantity: (productId: string, quantity: number) => Promise<void>,
    clearCart: () => Promise<void>,
}>({
    cartData: null,
    setCartData: () => { },
    isLoading: false,
    setIsLoading: () => { },
    getCart: () => { },
    removeFromCart: async () => { },
    updateCartItemQuantity: async () => { },
    clearCart: async () => { },
});

export default function CartContextProvider({ children }: { children: ReactNode }) {
    const [cartData, setCartData] = useState<CartResponse | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [userId, setUserId] = useState<string>('')
    const { data: session, status } = useSession()




    async function getCart() {
        // Only fetch cart if user is authenticated
        if (status !== 'authenticated') {
            setCartData(null);
            // Only set loading to false if we're sure the user is not authenticated
            if (status === 'unauthenticated') {
                setIsLoading(false);
            }
            return;
        }

        try {
            const response = await fetch(`/api/get-cart`);
            const data: CartResponse = await response.json();

            console.log('Cart API Response:', data);
            console.log('Response Status:', response.ok);

            if (response.ok && data.status !== 'fail') {
                setCartData(data);
                if (data?.data?.cartOwner && typeof window !== 'undefined') {
                    localStorage.setItem('userId', data?.data.cartOwner)
                }
            } else {
                // Handle authentication errors
                setCartData(null);
                console.log('Cart fetch failed:', data.message);
            }
        } catch (error) {
            console.error('Cart fetch error:', error);
            setCartData(null);
        } finally {
            setIsLoading(false);
        }
    }
    const removeFromCart = async (productId: string) => {
        // Don't set global loading for item removal
        try {
            const response = await fetch(`/api/cart/${productId}`, {
                method: 'DELETE',
            });
            if (response.ok) {
                const data = await response.json();
                setCartData(data);
            }
        } catch (error) {
            console.error('Error removing item from cart:', error);
        }
    };

    const updateCartItemQuantity = async (productId: string, quantity: number) => {
        // Don't set global loading for quantity updates
        try {
            const response = await fetch(`/api/cart/${productId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ count: quantity }),
            });
            if (response.ok) {
                const data = await response.json();
                setCartData(data);
            }
        } catch (error) {
            console.error('Error updating cart item quantity:', error);
        }
    };

    const clearCart = async () => {
        // Don't set global loading for cart clearing
        try {
            const response = await fetch('/api/cart', {
                method: 'DELETE',
            });
            if (response.ok) {
                const data = await response.json();
                setCartData(data);
            }
        } catch (error) {
            console.error('Error clearing cart:', error);
        }
    };

    useEffect(() => {
        getCart();
    }, [status]) // Re-run when authentication status changes

    return <>
        <CartContext.Provider value={{
            cartData,
            setCartData,
            isLoading,
            setIsLoading,
            getCart,
            removeFromCart,
            updateCartItemQuantity,
            clearCart
        }}>
            {children}
        </CartContext.Provider>
    </>
}