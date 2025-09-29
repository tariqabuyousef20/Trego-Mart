"use client"

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { signOut } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Lock, Eye, EyeOff, ArrowLeft, Mail } from 'lucide-react'
import Link from 'next/link'

export default function ResetPassword() {
    const router = useRouter()

    const [email, setEmail] = useState('')
    const [resetCode, setResetCode] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const [step, setStep] = useState(1) // 1: Send code, 2: Reset password

    const validatePassword = (password: string) => {
        const minLength = password.length >= 8
        const hasUpperCase = /[A-Z]/.test(password)
        const hasLowerCase = /[a-z]/.test(password)
        const hasNumbers = /\d/.test(password)
        const hasSpecialChar = /[@$!%*?&]/.test(password)

        return {
            isValid: minLength && hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar,
            errors: {
                minLength: !minLength,
                hasUpperCase: !hasUpperCase,
                hasLowerCase: !hasLowerCase,
                hasNumbers: !hasNumbers,
                hasSpecialChar: !hasSpecialChar
            }
        }
    }

    const handleSendCode = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!email) {
            setError('Email is required')
            return
        }

        setIsLoading(true)
        setError('')
        setMessage('')

        try {
            const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email
                })
            })

            const data = await response.json()

            if (response.ok) {
                setMessage('Reset code has been sent to your email')
                setStep(2)
            } else {
                setError(data.message || 'An error occurred, please try again')
            }
        } catch (error) {
            setError('Connection error occurred')
        } finally {
            setIsLoading(false)
        }
    }

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!resetCode) {
            setError('Reset code is required')
            return
        }

        if (!password) {
            setError('Password is required')
            return
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match')
            return
        }

        setIsLoading(true)
        setError('')
        setMessage('')

        try {
            const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    resetCode: resetCode
                })
            })

            const data = await response.json()

            if (response.ok) {
                // Now reset the password
                const resetResponse = await fetch('https://ecommerce.routemisr.com/api/v1/auth/resetPassword', {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        email: email,
                        newPassword: password
                    })
                })

                const resetData = await resetResponse.json()

                if (resetResponse.ok) {
                    setMessage('Password updated successfully! Redirecting to login page...')
                    // Clear form
                    setEmail('')
                    setResetCode('')
                    setPassword('')
                    setConfirmPassword('')
                    setStep(1)

                    // Sign out and redirect to login after 2 seconds
                    setTimeout(async () => {
                        await signOut({ redirect: false })
                        router.replace('/login')
                    }, 2000)
                } else {
                    setError(resetData.message || 'Error updating password')
                }
            } else {
                setError(data.message || 'Invalid reset code')
            }
        } catch (error) {
            setError('Connection error occurred')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
            <div className="max-w-md w-full mx-4">
                <Card className="p-6">
                    <div className="text-center mb-6">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Lock className="w-8 h-8 text-green-600" />
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900">Reset Password</h1>
                        <p className="text-gray-600 mt-2">
                            Enter your email and new password
                        </p>
                    </div>

                    {step === 1 ? (
                        // Step 1: Send Reset Code
                        <form onSubmit={handleSendCode} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Email Address
                                </label>
                                <div className="relative">
                                    <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                    <Input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter your email address"
                                        required
                                        disabled={isLoading}
                                        className="pr-10"
                                    />
                                </div>
                            </div>

                            {error && (
                                <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
                                    {error}
                                </div>
                            )}

                            {message && (
                                <div className="p-3 text-sm text-green-600 bg-green-50 border border-green-200 rounded-md">
                                    {message}
                                </div>
                            )}

                            <Button
                                type="submit"
                                className="w-full"
                                disabled={isLoading}
                            >
                                {isLoading ? 'Sending...' : 'Send Reset Code'}
                            </Button>
                        </form>
                    ) : (
                        // Step 2: Reset Password
                        <form onSubmit={handleResetPassword} className="space-y-4">
                            {/* Email (readonly) */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Email Address
                                </label>
                                <Input
                                    type="email"
                                    value={email}
                                    disabled
                                    className="bg-gray-100"
                                />
                            </div>

                            {/* Reset Code Input */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Reset Code
                                </label>
                                <Input
                                    type="text"
                                    value={resetCode}
                                    onChange={(e) => setResetCode(e.target.value)}
                                    placeholder="Enter reset code"
                                    required
                                    disabled={isLoading}
                                />
                            </div>

                            {/* New Password Input */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    New Password
                                </label>
                                <div className="relative">
                                    <Input
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter new password"
                                        required
                                        disabled={isLoading}
                                        className="pr-10"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    >
                                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>

                            {/* Confirm Password Input */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Confirm Password
                                </label>
                                <div className="relative">
                                    <Input
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="Confirm new password"
                                        required
                                        disabled={isLoading}
                                        className="pr-10"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    >
                                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>


                            {error && (
                                <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
                                    {error}
                                </div>
                            )}

                            {message && (
                                <div className="p-3 text-sm text-green-600 bg-green-50 border border-green-200 rounded-md">
                                    {message}
                                </div>
                            )}

                            <div className="flex gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setStep(1)}
                                    className="flex-1"
                                    disabled={isLoading}
                                >
                                    Back
                                </Button>
                                <Button
                                    type="submit"
                                    className="flex-1"
                                    disabled={isLoading}
                                >
                                    {isLoading ? 'Updating...' : 'Update Password'}
                                </Button>
                            </div>
                        </form>
                    )}

                </Card>
            </div>
        </div>
    )
}
