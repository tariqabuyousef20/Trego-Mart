"use client"

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import Link from 'next/link'

export default function ForgetPassword() {
    const router = useRouter()

    const [email, setEmail] = useState('')
    const [resetCode, setResetCode] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const [step, setStep] = useState(1) // 1: Send code, 2: Verify code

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

    const handleVerifyCode = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!resetCode) {
            setError('Reset code is required')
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
                    email: email,
                    resetCode: resetCode
                })
            })

            const data = await response.json()

            if (response.ok) {
                setMessage('Code verified successfully! Redirecting to reset password...')
                setTimeout(() => {
                    router.push('/reset-password')
                }, 2000)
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
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Mail className="w-8 h-8 text-blue-600" />
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900">Forgot Password</h1>
                        <p className="text-gray-600 mt-2">
                            {step === 1
                                ? 'Enter your email to receive a reset code'
                                : 'Enter the reset code sent to your email'
                            }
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
                        // Step 2: Verify Reset Code
                        <form onSubmit={handleVerifyCode} className="space-y-4">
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
                                    {isLoading ? 'Verifying...' : 'Verify Code'}
                                </Button>
                            </div>
                        </form>
                    )}

                    {step === 1 && (
                        <div className="mt-6 text-center">
                            <Link
                                href="/login"
                                className="inline-flex items-center text-blue-600 hover:text-blue-800"
                            >
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Back to Login
                            </Link>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    )
}
