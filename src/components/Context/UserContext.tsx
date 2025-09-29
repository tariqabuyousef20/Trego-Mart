"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useSession } from 'next-auth/react'
import { UserI } from '@/interfaces'
import { getSessionUpdate, updateSessionData } from '@/lib/sessionUpdate'

interface UserContextType {
    userData: UserI | null
    setUserData: (userData: UserI | null) => void
    updateUserData: (updatedData: UserI) => void
    isLoading: boolean
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: ReactNode }) {
    const { data: session, status } = useSession()
    const [userData, setUserData] = useState<UserI | null>(null)
    const [isLoading, setIsLoading] = useState(true)


    // Fetch user data when session changes
    useEffect(() => {
        const fetchUserData = async () => {
            setIsLoading(true)

            // Clear any previous user data first to prevent cross-contamination
            setUserData(null)

            // Only run client-side code after component mounts
            if (typeof window !== 'undefined') {
                // Clear any old session update data that doesn't belong to current user
                const currentSessionUpdate = getSessionUpdate()
                if (currentSessionUpdate && currentSessionUpdate.email !== session?.user?.email) {
                    localStorage.removeItem('sessionUpdate')
                }
            }

            let hasCachedData = false

            // Only access localStorage on client-side
            if (typeof window !== 'undefined') {
                // Use user-specific key - this ensures complete isolation between users
                const userStorageKey = `userData_${session?.user?.email || (session?.user as { id?: string })?.id || 'default'}`
                const cachedUserData = localStorage.getItem(userStorageKey)
                console.log('=== UserContext Debug ===')
                console.log('Checking cached data for key:', userStorageKey)
                console.log('Cached data exists:', !!cachedUserData)
                if (cachedUserData) {
                    try {
                        const parsed = JSON.parse(cachedUserData)
                        console.log('Cached data content:', parsed)
                        console.log('Cached data timestamp:', parsed._lastUpdated)
                        console.log('Cached data age (minutes):', parsed._lastUpdated ? Math.round((Date.now() - parsed._lastUpdated) / 60000) : 'N/A')
                    } catch (e) {
                        console.log('Failed to parse cached data:', e)
                    }
                }

                // PRIORITY 1: Check for session updates first (but only for current user)
                const sessionUpdate = getSessionUpdate()
                if (sessionUpdate && sessionUpdate.email === session?.user?.email) {
                    const { _lastSessionUpdate: _, ...cleanSessionUpdate } = sessionUpdate
                    setUserData(cleanSessionUpdate)
                    hasCachedData = true
                } else if (cachedUserData && session?.user) {
                    // PRIORITY 2: Use cached localStorage data (only for exact user match)
                    try {
                        const parsedData = JSON.parse(cachedUserData)
                        // Verify this cached data belongs to the current user
                        if (parsedData.email === session.user.email) {
                            // Check if cached data is recent (within 1 hour)
                            const isRecent = parsedData._lastUpdated && (Date.now() - parsedData._lastUpdated) < 60 * 60 * 1000

                            if (isRecent) {
                                // Clean the data by removing metadata before setting
                                const { _lastUpdated: _, _source: __, ...cleanData } = parsedData
                                setUserData(cleanData)
                                hasCachedData = true
                                console.log('✅ Using cached user data:', cleanData)
                            } else {
                                console.log('❌ Cached data is too old, will fetch from API')
                            }
                        }
                    } catch (error) {
                        console.warn('Failed to parse cached user data:', error)
                    }
                }
            }

            const token = (session as { token?: string })?.token
            if (token) {
                try {
                    const response = await fetch('https://ecommerce.routemisr.com/api/v1/users/getMe', {
                        headers: {
                            'token': token
                        }
                    })
                    const data = await response.json()
                    if (response.ok && data.status === 'success') {
                        // Only use API data if we don't have cached data OR if cached data is older than 5 minutes
                        const shouldUseApiData = !hasCachedData

                        if (shouldUseApiData) {
                            console.log('🔄 Fetching fresh data from API:', data.data)
                            setUserData(data.data)
                            if (typeof window !== 'undefined') {
                                const userStorageKey = `userData_${session?.user?.email || (session?.user as { id?: string })?.id || 'default'}`
                                const dataWithTimestamp = {
                                    ...data.data,
                                    _lastUpdated: Date.now(),
                                    _source: 'api_fetch'
                                }
                                localStorage.setItem(userStorageKey, JSON.stringify(dataWithTimestamp))
                                console.log('💾 Saved API data to localStorage:', dataWithTimestamp)
                            }
                        } else {
                            console.log('⏭️ Skipping API fetch - using cached data')
                        }
                    } else {
                        if (session?.user) {
                            const fallbackData = {
                                _id: session.user.email || (session.user as { id?: string }).id || 'temp-id',
                                name: session.user.name || '',
                                email: session.user.email || '',
                                phone: '',
                                id: session.user.email || (session.user as { id?: string }).id || 'temp-id',
                                role: session.user.role || 'user'
                            }

                            if (!hasCachedData) {
                                setUserData(fallbackData)
                                if (typeof window !== 'undefined') {
                                    const userStorageKey = `userData_${session?.user?.email || (session?.user as { id?: string })?.id || 'default'}`
                                    localStorage.setItem(userStorageKey, JSON.stringify(fallbackData))
                                }
                            }
                        }
                    }
                } catch {
                    if (session?.user) {
                        const fallbackData = {
                            _id: session.user.email || (session.user as { id?: string }).id || 'temp-id',
                            name: session.user.name || '',
                            email: session.user.email || '',
                            phone: '',
                            id: session.user.email || (session.user as { id?: string }).id || 'temp-id',
                            role: session.user.role || 'user'
                        }

                        if (!hasCachedData) {
                            setUserData(fallbackData)
                            if (typeof window !== 'undefined') {
                                const userStorageKey = `userData_${session?.user?.email || (session?.user as { id?: string })?.id || 'default'}`
                                localStorage.setItem(userStorageKey, JSON.stringify(fallbackData))
                            }
                        }
                    }
                }
            } else if (session?.user) {
                const fallbackData = {
                    _id: session.user.email || (session.user as { id?: string }).id || 'temp-id',
                    name: session.user.name || '',
                    email: session.user.email || '',
                    phone: '',
                    id: session.user.email || (session.user as { id?: string }).id || 'temp-id',
                    role: session.user.role || 'user'
                }

                if (!hasCachedData) {
                    setUserData(fallbackData)
                    if (typeof window !== 'undefined') {
                        const userStorageKey = `userData_${session?.user?.email || (session?.user as { id?: string })?.id || 'default'}`
                        localStorage.setItem(userStorageKey, JSON.stringify(fallbackData))
                    }
                }
            }

            setIsLoading(false)
        }

        if (status === 'authenticated') {
            fetchUserData()
        } else if (status === 'unauthenticated') {
            setUserData(null)
            // Clear all user-specific data when logging out (only on client-side)
            if (typeof window !== 'undefined') {
                const userStorageKey = `userData_default`
                localStorage.removeItem(userStorageKey)
                localStorage.removeItem('sessionUpdate') // Clear session update data
            }
            setIsLoading(false)
        }
    }, [session, status])

    const updateUserData = async (updatedData: UserI) => {
        setUserData(updatedData)

        // Only access localStorage on client-side
        if (typeof window !== 'undefined') {
            // Cache the updated data in localStorage with user-specific key and timestamp
            const userStorageKey = `userData_${session?.user?.email || (session?.user as { id?: string })?.id || 'default'}`
            const dataWithTimestamp = {
                ...updatedData,
                _lastUpdated: Date.now(),
                _source: 'user_update'
            }
            localStorage.setItem(userStorageKey, JSON.stringify(dataWithTimestamp))
            console.log('💾 Updated user data cached:', dataWithTimestamp)

            // Also update session data for cross-component consistency
            updateSessionData(updatedData as unknown as Record<string, unknown>)
        }
    }

    return (
        <UserContext.Provider value={{ userData, setUserData, updateUserData, isLoading }}>
            {children}
        </UserContext.Provider>
    )
}

export function useUser() {
    const context = useContext(UserContext)
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider')
    }
    return context
}
