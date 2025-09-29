'use client'
import React, { useEffect, useState } from 'react'
import { UserI } from '@/interfaces'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, User, Mail, Calendar } from 'lucide-react'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from '@/components/ui/pagination'

export default function Users() {
    const [allUsers, setAllUsers] = useState<UserI[]>([])
    const [filteredUsers, setFilteredUsers] = useState<UserI[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [searchKeyword, setSearchKeyword] = useState('')
    const [limit, setLimit] = useState(20)
    const [currentPage, setCurrentPage] = useState(1)
    const [totalResults, setTotalResults] = useState(0)

    const fetchAllUsers = async () => {
        try {
            setIsLoading(true)
            console.log('Fetching all users for client-side filtering...')

            // Fetch a large number of users for client-side filtering
            const url = `https://ecommerce.routemisr.com/api/v1/users?limit=2000`
            console.log('API URL:', url)

            const response = await fetch(url)
            console.log('Response status:', response.status)

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`)
            }

            const data = await response.json()
            console.log('Users data:', data)

            setAllUsers(data.users || [])
            setFilteredUsers(data.users || [])
            setTotalResults(data.totalUsers || 0)
            setIsLoading(false)
        } catch (error) {
            console.error('Error fetching users:', error)
            setIsLoading(false)
        }
    }

    // Initial load
    useEffect(() => {
        fetchAllUsers()
    }, [])

    // Real-time filtering effect - no debouncing needed for client-side
    useEffect(() => {
        if (searchKeyword.trim() === '') {
            setFilteredUsers(allUsers)
        } else {
            const filtered = allUsers.filter(user =>
                user.email?.toLowerCase().includes(searchKeyword.toLowerCase())
            )
            setFilteredUsers(filtered)
        }
        setCurrentPage(1) // Reset to first page when filtering
    }, [searchKeyword, allUsers])

    // Pagination logic for filtered results
    const paginatedUsers = filteredUsers.slice(
        (currentPage - 1) * limit,
        currentPage * limit
    )

    const totalPages = Math.ceil(filteredUsers.length / limit)

    const handlePageChange = (page: number) => {
        setCurrentPage(page)
    }

    const handleLimitChange = (newLimit: number) => {
        setLimit(newLimit)
        setCurrentPage(1)
    }

    // Generate page numbers for pagination
    const generatePageNumbers = () => {
        const pages = []
        const maxVisiblePages = 5

        if (totalPages <= maxVisiblePages) {
            // Show all pages if total pages is less than or equal to maxVisiblePages
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i)
            }
        } else {
            // Show first page
            pages.push(1)

            // Calculate start and end of middle range
            let start = Math.max(2, currentPage - 1)
            let end = Math.min(totalPages - 1, currentPage + 1)

            // Add ellipsis if there's a gap
            if (start > 2) {
                pages.push('ellipsis-start')
            }

            // Add middle pages
            for (let i = start; i <= end; i++) {
                pages.push(i)
            }

            // Add ellipsis if there's a gap
            if (end < totalPages - 1) {
                pages.push('ellipsis-end')
            }

            // Show last page (if not already shown)
            if (totalPages > 1) {
                pages.push(totalPages)
            }
        }

        return pages
    }

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        })
    }

    if (isLoading) {
        return (
            <div className='min-h-screen flex items-center justify-center bg-gray-50'>
                <div className='text-center'>
                    <div className='rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4 animate-spin' />
                    <p className='text-gray-600'>
                        Loading users...
                    </p>
                </div>
            </div>
        )
    }

    return (
        <div className='min-h-screen bg-gray-50'>
            <div className='container mx-auto px-4 py-6'>
                {/* Header */}
                <div className='mb-8'>
                    <h1 className='text-3xl font-bold tracking-tight mb-2'>All Users</h1>
                    <p className='text-gray-600'>
                        Browse and search through all registered users ({allUsers.length} loaded)
                        {searchKeyword && ` • ${filteredUsers.length} matching "${searchKeyword}"`}
                    </p>
                </div>

                {/* Search and Filter Controls */}
                <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6'>
                    <div className='flex flex-col sm:flex-row gap-4 items-end'>
                        {/* Search Input */}
                        <div className='flex-1'>
                            <label htmlFor='search' className='block text-sm font-medium text-gray-700 mb-2'>
                                Search Users by Email
                            </label>
                            <div className='relative'>
                                <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4' />
                                <Input
                                    id='search'
                                    type='text'
                                    placeholder='Type to search by email...'
                                    value={searchKeyword}
                                    onChange={(e) => setSearchKeyword(e.target.value)}
                                    className='pl-10'
                                />
                            </div>
                            {searchKeyword && (
                                <p className='text-xs text-gray-500 mt-1'>
                                    Showing {filteredUsers.length} users with emails containing "{searchKeyword}"
                                </p>
                            )}
                        </div>

                        {/* Limit Selector */}
                        <div className='sm:w-48'>
                            <label htmlFor='limit' className='block text-sm font-medium text-gray-700 mb-2'>
                                Results per page
                            </label>
                            <select
                                id='limit'
                                value={limit}
                                onChange={(e) => handleLimitChange(Number(e.target.value))}
                                className='w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                            >
                                <option value={10}>10 users</option>
                                <option value={20}>20 users</option>
                                <option value={50}>50 users</option>
                                <option value={100}>100 users</option>
                            </select>
                        </div>

                    </div>
                </div>

                {/* Data Table */}
                <div className='bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden'>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className='font-semibold'>User</TableHead>
                                <TableHead className='font-semibold'>Email</TableHead>
                                <TableHead className='font-semibold'>Join Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {paginatedUsers.map((user, index) => (
                                <TableRow key={user.id || user._id || index} className='hover:bg-gray-50'>
                                    <TableCell>
                                        <div className='flex items-center space-x-3'>
                                            <div className='w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center'>
                                                <User className='h-5 w-5 text-gray-500' />
                                            </div>
                                            <div>
                                                <div className='font-medium text-gray-900'>
                                                    {user.name || 'Unknown User'}
                                                </div>

                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className='flex items-center space-x-2'>
                                            <Mail className='h-4 w-4 text-gray-400' />
                                            <span className='text-gray-900'>{user.email || 'No email'}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        {user.createdAt ? (
                                            <div className='flex items-center space-x-2'>
                                                <Calendar className='h-4 w-4 text-gray-400' />
                                                <span className='text-gray-900'>{formatDate(user.createdAt)}</span>
                                            </div>
                                        ) : (
                                            <span className='text-gray-500'>No date</span>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    {/* No Results */}
                    {filteredUsers.length === 0 && !isLoading && (
                        <div className='text-center py-12'>
                            <User className='mx-auto h-12 w-12 text-gray-400 mb-4' />
                            <h3 className='text-lg font-medium text-gray-900 mb-2'>No users found</h3>
                            <p className='text-gray-600'>
                                {searchKeyword ?
                                    `No users match your search for "${searchKeyword}". Try a different email address.` :
                                    'No users are available at the moment.'
                                }
                            </p>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {filteredUsers.length > 0 && totalPages > 1 && (
                    <div className='flex items-center justify-between mt-6'>
                        <div className='text-sm text-gray-700'>
                            Showing {paginatedUsers.length} of {filteredUsers.length} users
                            {searchKeyword && ` matching "${searchKeyword}"`}
                        </div>

                        <Pagination>
                            <PaginationContent>
                                <PaginationItem>
                                    <PaginationPrevious
                                        href="#"
                                        onClick={(e) => {
                                            e.preventDefault()
                                            if (currentPage > 1) {
                                                handlePageChange(currentPage - 1)
                                            }
                                        }}
                                        className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                                    />
                                </PaginationItem>

                                {generatePageNumbers().map((page, index) => (
                                    <PaginationItem key={index}>
                                        {page === 'ellipsis-start' || page === 'ellipsis-end' ? (
                                            <PaginationEllipsis />
                                        ) : (
                                            <PaginationLink
                                                href="#"
                                                onClick={(e) => {
                                                    e.preventDefault()
                                                    handlePageChange(page as number)
                                                }}
                                                isActive={currentPage === page}
                                                className="cursor-pointer"
                                            >
                                                {page}
                                            </PaginationLink>
                                        )}
                                    </PaginationItem>
                                ))}

                                <PaginationItem>
                                    <PaginationNext
                                        href="#"
                                        onClick={(e) => {
                                            e.preventDefault()
                                            if (currentPage < totalPages) {
                                                handlePageChange(currentPage + 1)
                                            }
                                        }}
                                        className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                                    />
                                </PaginationItem>
                            </PaginationContent>
                        </Pagination>
                    </div>
                )}
            </div>
        </div>
    )
}
