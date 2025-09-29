"use client"

import React, { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { X, Save, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { UserI } from '@/interfaces'
import { useUser } from '../Context/UserContext'

interface UpdateProfileFormProps {
    isOpen: boolean
    onClose: () => void
    userData: UserI
    onUpdate: (updatedData: UserI) => void
}

export default function UpdateProfileForm({ isOpen, onClose, userData, onUpdate }: UpdateProfileFormProps) {
    const { data: session } = useSession()
    const { updateUserData } = useUser()
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: ''
    })
    const [isLoading, setIsLoading] = useState(false)

    // console.log('UpdateProfileForm - isOpen:', isOpen, 'userData:', userData)

    // Initialize form data when component mounts or userData changes
    useEffect(() => {
        if (userData) {
            setFormData({
                name: userData.name || '',
                email: userData.email || '',
                phone: userData.phone || ''
            })
        } else {
            // Fallback to empty form if no userData
            setFormData({
                name: '',
                email: '',
                phone: ''
            })
        }
    }, [userData])

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        try {
            // Try different ways to get the token
            const token = (session as any)?.token || session?.accessToken || session?.user?.accessToken


            if (!token) {
                toast.error('Authentication token not found')
                console.error('No token found in session')
                setIsLoading(false)
                return
            }

            // Check if at least one field has been changed
            const hasChanges =
                (formData.name.trim() !== (userData.name || '')) ||
                (formData.email.trim() !== (userData.email || '')) ||
                (formData.phone.trim() !== (userData.phone || ''))

            if (!hasChanges) {
                toast.error('No changes detected. Please modify at least one field.')
                setIsLoading(false)
                return
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            if (!emailRegex.test(formData.email.trim())) {
                toast.error('Please enter a valid email address')
                setIsLoading(false)
                return
            }

            // Phone validation (if provided) - More flexible validation
            if (formData.phone.trim()) {
                const cleanedPhone = formData.phone.trim().replace(/[\s\-\(\)]/g, '')
                console.log('Original phone:', formData.phone.trim())
                console.log('Cleaned phone:', cleanedPhone)

                // More flexible phone validation - accepts various formats
                // Egyptian numbers: 01xxxxxxxxx, +201xxxxxxxxx, 201xxxxxxxxx
                // International numbers: +country_code + number
                const phoneRegex = /^(\+?2?0?1[0-9]{9}|\+[1-9]\d{1,14}|[1-9]\d{9,14})$/
                console.log('Phone regex test result:', phoneRegex.test(cleanedPhone))

                if (!phoneRegex.test(cleanedPhone)) {
                    toast.error('Please enter a valid phone number (e.g., 01123456789, +201123456789, or international format)')
                    setIsLoading(false)
                    return
                }
            }

            // Only send fields that have been changed
            const updateData: any = {}

            // Check name change
            if (formData.name.trim() !== (userData.name || '')) {
                updateData.name = formData.name.trim()
            }

            // Check email change
            if (formData.email.trim() !== (userData.email || '')) {
                updateData.email = formData.email.trim()
            }

            // Check phone change
            if (formData.phone.trim() !== (userData.phone || '')) {
                if (formData.phone.trim()) {
                    // Clean phone number (remove spaces, dashes, parentheses)
                    updateData.phone = formData.phone.trim().replace(/[\s\-\(\)]/g, '')
                } else {
                    // Send empty string to clear phone if it was cleared
                    updateData.phone = ''
                }
            }


            const response = await fetch('https://ecommerce.routemisr.com/api/v1/users/updateMe/', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'token': token.toString(),
                    'Accept': 'application/json'
                },
                body: JSON.stringify(updateData)
            })

            const data = await response.json()

            // Check if response is successful
            if (response.ok && (data.status === 'success' || data.message === 'success')) {
                toast.success('Profile updated successfully!')
                console.log('API Response:', data)

                // Handle different response structures
                let updatedUserData = null
                if (data.data && data.data.user) {
                    updatedUserData = data.data.user
                } else if (data.user) {
                    updatedUserData = data.user
                } else if (data.data) {
                    // Sometimes the API returns data directly
                    updatedUserData = data.data
                } else {
                    // If no user data in response, create updated data from form
                    updatedUserData = {
                        ...userData,
                        name: formData.name.trim(),
                        email: formData.email.trim(),
                        phone: formData.phone.trim() ? formData.phone.trim().replace(/[\s\-\(\)]/g, '') : ''
                    }
                }

                console.log('📝 Updated user data to save:', updatedUserData)

                if (updatedUserData) {
                    console.log('🔄 Calling onUpdate callback...')
                    onUpdate(updatedUserData)
                    console.log('🔄 Calling updateUserData...')
                    updateUserData(updatedUserData)
                }
                onClose()
            } else {
                console.error('API Error:', data)

                // Handle specific validation errors
                if (data.errors && typeof data.errors === 'object') {
                    const errorMessages = Object.values(data.errors).flat()
                    toast.error(`Validation errors: ${errorMessages.join(', ')}`)
                } else {
                    toast.error(data.message || `Failed to update profile (${response.status})`)
                }
            }
        } catch (error) {
            console.error('Error updating profile:', error)
            toast.error('An error occurred while updating your profile')
        } finally {
            setIsLoading(false)
        }
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-md bg-white shadow-2xl border-0">
                <CardHeader className="flex flex-row items-center justify-between pb-4">
                    <CardTitle className="text-xl font-semibold text-gray-900">
                        Update Profile
                    </CardTitle>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={onClose}
                        className="h-8 w-8 p-0 hover:bg-gray-100"
                    >
                        <X className="h-4 w-4" />
                    </Button>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                                Full Name
                            </Label>
                            <Input
                                id="name"
                                name="name"
                                type="text"
                                value={formData.name}
                                onChange={handleInputChange}
                                placeholder="Enter your full name"
                                required
                                className="w-full"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                                Email Address
                            </Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder="Enter your email"
                                required
                                className="w-full"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                                Phone Number
                            </Label>
                            <Input
                                id="phone"
                                name="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={handleInputChange}
                                placeholder="Enter your phone number"
                                className="w-full"
                            />
                        </div>

                        <div className="flex gap-3 pt-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={onClose}
                                className="flex-1"
                                disabled={isLoading}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Updating...
                                    </>
                                ) : (
                                    <>
                                        <Save className="mr-2 h-4 w-4" />
                                        Save Changes
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
