"use client"

import Link from "next/link"
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Heart, ShoppingCart, User, Menu, X, LogOut, Settings, UserCircle, ShoppingBag, Star, Users } from "lucide-react"
import { Badge } from '../ui/badge'
import React, { useContext, useState } from "react"
import { CartContext } from "../Context/CartContext"
import { WishlistContext } from "../Context/WishlistContext"
import { useUser } from "../Context/UserContext"
import { signOut, useSession } from "next-auth/react"

export default function Navbar() {
    const { cartData, isLoading } = useContext(CartContext)
    const { wishlistData, isLoading: wishlistLoading } = useContext(WishlistContext)
    const { userData } = useUser()
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
    const { data: session } = useSession()

    // Listen for session updates
    React.useEffect(() => {
        const handleSessionUpdate = (event: any) => {
            // Force re-render by updating a dummy state
            // The UserContext will handle the actual data update
        }

        window.addEventListener('sessionUpdated', handleSessionUpdate)
        return () => {
            window.removeEventListener('sessionUpdated', handleSessionUpdate)
        }
    }, [])

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen)
    }

    const toggleUserMenu = () => {
        setIsUserMenuOpen(!isUserMenuOpen)
    }

    return (
        <nav className='bg-white shadow-lg sticky top-0 z-50'>
            <div className="flex container py-4 mx-auto items-center justify-between px-4">
                {/* Logo */}
                <h1 className="text-xl md:text-2xl">
                    <Link href='/' className=" bg-clip-text text-black font-bold">
                        Trego Market
                    </Link>
                </h1>

                {/* Desktop Navigation */}
                <div className="hidden md:block">
                    <NavigationMenu>
                        <NavigationMenuList>
                            <NavigationMenuItem>
                                <NavigationMenuLink asChild>
                                    <Link href="/products" className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-white focus:bg-accent focus:text-white focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                                        Products
                                    </Link>
                                </NavigationMenuLink>
                            </NavigationMenuItem>
                            <NavigationMenuItem>
                                <NavigationMenuLink asChild>
                                    <Link href="/categories" className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-white focus:bg-accent focus:text-white focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                                        Categories
                                    </Link>
                                </NavigationMenuLink>
                            </NavigationMenuItem>
                            <NavigationMenuItem>
                                <NavigationMenuLink asChild>
                                    <Link href="/brands" className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-white focus:bg-accent focus:text-white focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                                        Brands
                                    </Link>
                                </NavigationMenuLink>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>

                {/* Right Side Actions */}
                <div className="flex items-center space-x-4">
                    {session ? (
                        <>
                            {/* User Dropdown */}
                            <DropdownMenu open={isUserMenuOpen} onOpenChange={setIsUserMenuOpen}>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="sm" className="relative">
                                        <User className="h-5 w-5" />
                                        <span className="ml-2 hidden sm:inline">{userData?.name || session.user?.name}</span>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-56">
                                    <DropdownMenuItem asChild>
                                        <Link href="/profile" className="flex items-center">
                                            <UserCircle className="mr-2 h-4 w-4" />
                                            Profile
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => signOut({ callbackUrl: '/' })}>
                                        <LogOut className="mr-2 h-4 w-4" />
                                        Sign Out
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>

                            {/* Wishlist Icon */}
                            <div className="relative">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => {
                                        if (session) {
                                            window.location.href = '/wishlist'
                                        } else {
                                            window.location.href = '/login'
                                        }
                                    }}
                                >
                                    <Heart className="h-5 w-5" />
                                    {!wishlistLoading && wishlistData?.data && (
                                        <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                                            {wishlistData.data.length}
                                        </Badge>
                                    )}
                                </Button>
                            </div>

                            {/* Cart Icon */}
                            <Link href="/cart" className="relative">
                                <Button variant="ghost" size="sm">
                                    <ShoppingCart className="h-5 w-5" />
                                    {!isLoading && cartData?.numOfCartItems && (
                                        <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                                            {cartData.numOfCartItems}
                                        </Badge>
                                    )}
                                </Button>
                            </Link>
                        </>
                    ) : (
                        <div className="flex items-center space-x-2">
                            <Button asChild variant="ghost" size="sm">
                                <Link href="/login">Sign In</Link>
                            </Button>
                            <Button asChild size="sm">
                                <Link href="/register">Sign Up</Link>
                            </Button>
                        </div>
                    )}

                    {/* Mobile Menu Button */}
                    <Button
                        variant="ghost"
                        size="sm"
                        className="md:hidden"
                        onClick={toggleMobileMenu}
                    >
                        {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </Button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
                    <div className="container mx-auto px-4 py-4">
                        <div className="flex flex-col space-y-4">
                            <Link href="/products" className="text-gray-700 hover:text-blue-600 font-medium">
                                Products
                            </Link>
                            <Link href="/categories" className="text-gray-700 hover:text-blue-600 font-medium">
                                Categories
                            </Link>
                            <Link href="/brands" className="text-gray-700 hover:text-blue-600 font-medium">
                                Brands
                            </Link>

                            {session ? (
                                <div className="pt-4 border-t border-gray-200">
                                    <p className="text-sm text-gray-500 mb-2">Logged in as:</p>
                                    <p className="font-medium text-gray-900">{session.user?.name}</p>
                                    <div className="mt-3 space-y-2">
                                        <Link href="/profile" className="block text-gray-700 hover:text-blue-600">
                                            Profile
                                        </Link>
                                        <button
                                            onClick={() => {
                                                if (session) {
                                                    window.location.href = '/wishlist'
                                                } else {
                                                    window.location.href = '/login'
                                                }
                                            }}
                                            className="block text-gray-700 hover:text-blue-600 w-full text-left"
                                        >
                                            Wishlist
                                        </button>
                                        <Link href="/cart" className="block text-gray-700 hover:text-blue-600">
                                            Cart
                                        </Link>
                                        <button
                                            onClick={() => signOut({ callbackUrl: '/' })}
                                            className="block text-red-600 hover:text-red-700 font-medium"
                                        >
                                            Sign Out
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="pt-4 border-t border-gray-200 space-y-2">
                                    <Button asChild variant="outline" className="w-full">
                                        <Link href="/login">Sign In</Link>
                                    </Button>
                                    <Button asChild className="w-full">
                                        <Link href="/register">Sign Up</Link>
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    )
}