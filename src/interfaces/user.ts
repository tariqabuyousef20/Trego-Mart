export interface UserI {
    _id: string
    name: string
    email: string
    phone?: string
    profileImg?: string
    role?: string
    active?: boolean
    createdAt?: string
    updatedAt?: string
    id: string
}

export interface UsersResponse {
    totalUsers: number
    users: UserI[]
    metadata: {
        currentPage: number
        numberOfPages: number
        limit: number
        nextPage: number
    }
}
