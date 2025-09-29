"use client";

import React from 'react'
import LoginForm from './_components/loginForm/loginForm'

export default function Login() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
            <div className='min-h-screen flex flex-col justify-center items-center gap-8 relative z-10'>
                <h1 className='text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent'>
                    Welcome Back!
                </h1>

                <div>
                    <LoginForm />
                </div>

                <p className="text-sm text-gray-600">
                    Don&apos;t have an account?{' '}
                    <a
                        href="/register"
                        className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors duration-200"
                    >
                        Sign up here
                    </a>
                </p>
            </div>
        </div>
    )
}