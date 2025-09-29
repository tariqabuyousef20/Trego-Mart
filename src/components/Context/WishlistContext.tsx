"use client"
import { WishlistResponse } from "@/interfaces";
import { createContext, ReactNode, useEffect, useState, useCallback } from "react";
import { useSession } from "next-auth/react";

export const WishlistContext = createContext<{
    wishlistData: WishlistResponse | null,
    setWishlistData: (value: WishlistResponse | null) => void,
    isLoading: boolean,
    setIsLoading: (value: boolean) => void,
    getWishlist: () => void,
    addToWishlist: (productId: string) => Promise<void>,
    removeFromWishlist: (productId: string) => Promise<void>,
}>({
    wishlistData: null,
    setWishlistData: () => { },
    isLoading: false,
    setIsLoading: () => { },
    getWishlist: () => { },
    addToWishlist: async () => { },
    removeFromWishlist: async () => { },
});

export default function WishlistContextProvider({ children }: { children: ReactNode }) {
    const [wishlistData, setWishlistData] = useState<WishlistResponse | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const { data: session, status } = useSession()

    const getWishlist = useCallback(async () => {
        // Only fetch wishlist if user is authenticated
        const authToken = (session as { token?: string })?.token || (session as { user?: { token?: string } })?.user?.token || ''
        if (status !== 'authenticated' || !authToken) {
            setWishlistData(null);
            setIsLoading(false);
            return;
        }

        console.log('Session data:', session);
        console.log('User data:', session?.user);

        try {
            setIsLoading(true);
            const response = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist`, {
                method: "GET",
                headers: {
                    "token": authToken,
                    "Content-Type": "application/json"
                }
            });
            const data: WishlistResponse & { statusMsg?: string; message?: string } = await response.json();

            if (response.ok && !(data as { statusMsg?: string }).statusMsg) {
                setWishlistData(data);
            } else {
                setWishlistData(null);
                console.log('Wishlist fetch failed:', (data as { message?: string }).message);
            }
        } catch (error) {
            console.error('Error fetching wishlist:', error);
            setWishlistData(null);
        } finally {
            setIsLoading(false);
        }
    }, [session, status])

    async function addToWishlist(productId: string) {
        const authToken = (session as { token?: string })?.token || (session as { user?: { token?: string } })?.user?.token || ''
        if (status !== 'authenticated' || !authToken) {
            console.log('User not authenticated, cannot add to wishlist');
            return;
        }

        console.log('Adding to wishlist - Session:', session);
        console.log('Adding to wishlist - token:', authToken);

        try {
            const response = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist`, {
                method: "POST",
                headers: {
                    "token": authToken,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ productId })
            });

            if (response.ok) {
                // Refresh wishlist data after adding
                await getWishlist();
            }
        } catch (error) {
            console.error('Error adding to wishlist:', error);
        }
    }

    async function removeFromWishlist(productId: string) {
        const authToken = (session as { token?: string })?.token || (session as { user?: { token?: string } })?.user?.token || ''
        if (status !== 'authenticated' || !authToken) {
            console.log('User not authenticated, cannot remove from wishlist');
            return;
        }

        try {
            const response = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, {
                method: "DELETE",
                headers: {
                    "token": authToken,
                    "Content-Type": "application/json"
                }
            });

            if (response.ok) {
                // Refresh wishlist data after removing
                await getWishlist();
            }
        } catch (error) {
            console.error('Error removing from wishlist:', error);
        }
    }

    useEffect(() => {
        getWishlist();
    }, [status, getWishlist]) // Re-run when authentication status changes

    return <>
        <WishlistContext.Provider value={{ wishlistData, setWishlistData, isLoading, setIsLoading, getWishlist, addToWishlist, removeFromWishlist }}>
            {children}
        </WishlistContext.Provider>
    </>
}

