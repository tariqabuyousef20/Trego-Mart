"use client"

import React from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { User, Mail, Shield, LogOut, ArrowLeft, Edit, Heart, Menu, X, Home, Package, ShoppingCart, Lock, ChevronDown, Key, Users, UserPen } from 'lucide-react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'motion/react'
import UpdateProfileForm from '@/components/updateProfileForm/page'
import { UserI } from '@/interfaces'
import { useUser } from '@/components/Context/UserContext'

export default function Profile() {
    const { data: session, status } = useSession()
    const { userData, updateUserData } = useUser()
    const router = useRouter()
    const [sidebarOpen, setSidebarOpen] = React.useState(false)
    const [editDropdownOpen, setEditDropdownOpen] = React.useState(false)
    const [updateFormOpen, setUpdateFormOpen] = React.useState(false)

    // User data is now managed by UserContext

    // Redirect to login if not authenticated
    React.useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login')
        }
    }, [status, router])

    // Close dropdown when clicking outside
    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Element
            if (editDropdownOpen && !target.closest('.dropdown-container')) {
                setEditDropdownOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [editDropdownOpen])

    if (status === 'loading') {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading profile...</p>
                </div>
            </div>
        )
    }

    if (status === 'unauthenticated') {
        return null // Will redirect
    }

    if (!session?.user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-red-600 mb-4">No user data available</p>
                    <Button onClick={() => router.push('/login')}>
                        Go to Login
                    </Button>
                </div>
            </div>
        )
    }

    const handleLogout = async () => {
        await signOut({ callbackUrl: '/' })
    }

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen)
    }

    const toggleEditDropdown = () => {
        setEditDropdownOpen(!editDropdownOpen)
    }

    const handleUpdateProfile = () => {
        setUpdateFormOpen(true)
        setEditDropdownOpen(false)
    }

    const handleProfileUpdate = (updatedData: UserI) => {
        updateUserData(updatedData)
    }

    const sidebarItems = [
        { icon: Home, label: 'Home', href: '/' },
        { icon: Package, label: 'All Orders', href: '/allorders' },
        { icon: ShoppingCart, label: 'Cart', href: '/cart' },
        { icon: Heart, label: 'Wishlist', href: '/wishlist' },
        { icon: Users, label: 'All Users', href: '/users' },
    ]

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Animated Sidebar with Overlay */}
            <AnimatePresence>
                {sidebarOpen && (
                    <>
                        {/* Overlay */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
                            onClick={toggleSidebar}
                        />

                        {/* Sidebar */}
                        <motion.div
                            initial={{ x: -300, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -300, opacity: 0 }}
                            transition={{
                                type: "spring",
                                damping: 25,
                                stiffness: 200,
                                duration: 0.3
                            }}
                            className="fixed inset-y-0 left-0 z-50 w-64 bg-white/95 backdrop-blur-sm shadow-2xl border-r border-gray-200/50"
                        >
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="flex items-center justify-between p-4 border-b border-gray-200/50"
                            >
                                <motion.h2
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-lg font-semibold text-gray-900"
                                >
                                    My Account
                                </motion.h2>
                                <motion.div
                                    whileHover={{ scale: 1.1, rotate: 90 }}
                                    whileTap={{ scale: 0.9 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                                >
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={toggleSidebar}
                                        className="p-2 hover:bg-gray-100 transition-colors duration-200"
                                    >
                                        <X className="w-5 h-5" />
                                    </Button>
                                </motion.div>
                            </motion.div>

                            <nav className="mt-4">
                                {sidebarItems.map((item, index) => {
                                    const Icon = item.icon
                                    return (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: -50 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.3 + index * 0.1 }}
                                        >
                                            <motion.div
                                                whileHover={{ scale: 1.02, x: 5 }}
                                                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                                            >
                                                <Link
                                                    href={item.href}
                                                    className="flex items-center px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 group"
                                                    onClick={() => setSidebarOpen(false)}
                                                >
                                                    <motion.div
                                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                                                    >
                                                        <Icon className="w-5 h-5 mr-3 group-hover:text-blue-600" />
                                                    </motion.div>
                                                    <span className="font-medium">{item.label}</span>
                                                </Link>
                                            </motion.div>
                                        </motion.div>
                                    )
                                })}
                            </nav>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7 }}
                                className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200/50"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                                >
                                    <Button
                                        onClick={handleLogout}
                                        variant="outline"
                                        className="w-full text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300 transition-all duration-200"
                                    >
                                        <motion.div
                                            whileHover={{ rotate: 10 }}
                                            transition={{ type: "spring", stiffness: 400, damping: 17 }}
                                        >
                                            <LogOut className="w-4 h-4 mr-2" />
                                        </motion.div>
                                        Sign Out
                                    </Button>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-6">
                        <Button
                            variant="outline"
                            onClick={toggleSidebar}
                            className="flex items-center text-blue-600 hover:text-blue-800 border-blue-200 hover:border-blue-300 shadow-sm"
                        >
                            <Menu className="w-4 h-4 mr-2" />
                            Menu
                        </Button>

                        <Link
                            href="/"
                            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-200"
                        >
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Home
                        </Link>
                    </div>
                </div>

                {/* Personal Information Card */}
                <div>
                    <Card className="p-6 hover:shadow-lg transition-shadow duration-300 bg-white border border-gray-200">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center">
                                <User className="w-6 h-6 text-blue-600 mr-3" />
                                <h2 className="text-xl font-semibold text-gray-900">Personal Information</h2>
                            </div>

                            {/* Edit Dropdown */}
                            <div className="relative dropdown-container">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={toggleEditDropdown}
                                    className="flex items-center shadow-sm"
                                >
                                    <Edit className="w-4 h-4 mr-2" />
                                    Edit
                                    <ChevronDown className="w-4 h-4 ml-2" />
                                </Button>

                                {editDropdownOpen && (
                                    <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                                        <div className="py-1">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    handleUpdateProfile()
                                                }}
                                                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                                            >
                                                <UserPen className="w-4 h-4 mr-3" />
                                                Edit Profile
                                            </button>
                                            <Link
                                                href="/reset-password"
                                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    setEditDropdownOpen(false)
                                                }}
                                            >
                                                <Lock className="w-4 h-4 mr-3" />
                                                Reset Password
                                            </Link>
                                            <Link
                                                href="/forget-password"
                                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    setEditDropdownOpen(false)
                                                }}
                                            >
                                                <Key className="w-4 h-4 mr-3" />
                                                Forgot Password
                                            </Link>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center p-4 bg-blue-50 rounded-lg hover:shadow-md transition-shadow duration-300">
                                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                                    <User className="w-6 h-6 text-blue-600" />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Full Name</label>
                                    <p className="text-lg text-gray-900 font-medium">{userData?.name || session.user.name}</p>
                                </div>
                            </div>

                            <div className="flex items-center p-4 bg-green-50 rounded-lg hover:shadow-md transition-shadow duration-300">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                                    <Mail className="w-6 h-6 text-green-600" />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Email Address</label>
                                    <p className="text-lg text-gray-900 font-medium">{userData?.email || session.user.email}</p>
                                </div>
                            </div>

                            {userData?.phone && (
                                <div className="flex items-center p-4 bg-yellow-50 rounded-lg hover:shadow-md transition-shadow duration-300">
                                    <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mr-4">
                                        <User className="w-6 h-6 text-yellow-600" />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-500">Phone Number</label>
                                        <p className="text-lg text-gray-900 font-medium">{userData.phone}</p>
                                    </div>
                                </div>
                            )}

                            <div className="flex items-center p-4 bg-purple-50 rounded-lg hover:shadow-md transition-shadow duration-300">
                                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                                    <Shield className="w-6 h-6 text-purple-600" />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Account Role</label>
                                    <div className="mt-1">
                                        <Badge
                                            variant={userData?.role === 'admin' || session.user.role === 'admin' ? 'default' : 'secondary'}
                                            className="text-sm px-3 py-1 bg-purple-600 text-white border-0"
                                        >
                                            {userData?.role === 'admin' || session.user.role === 'admin' ? '👑 Administrator' : '👤 Regular User'}
                                        </Badge>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>

            {/* Update Profile Form Modal */}
            <UpdateProfileForm
                isOpen={updateFormOpen}
                onClose={() => {
                    console.log('Closing modal')
                    setUpdateFormOpen(false)
                }}
                userData={userData || {
                    _id: (session?.user as { id?: string })?.id || 'temp-id',
                    name: session?.user?.name || '',
                    email: session?.user?.email || '',
                    phone: '',
                    id: (session?.user as { id?: string })?.id || 'temp-id'
                }}
                onUpdate={handleProfileUpdate}
            />

        </div>
    )
}