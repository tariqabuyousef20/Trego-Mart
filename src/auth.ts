import CredentialsProvider from "next-auth/providers/credentials"
import { FailedLoginResponse, SuccessLoginResponse } from "@/interfaces"
import { AuthOptions } from "next-auth"


export const authOptions: AuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'Tariq',
            credentials: {
                email: {},
                password: {},
            },
            authorize: async (credentials) => {
                try {
                    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`, {
                        method: 'POST',
                        body: JSON.stringify({
                            email: credentials?.email,
                            password: credentials?.password
                        }),
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    })

                    if (!response.ok) {
                        const errorData: FailedLoginResponse = await response.json()
                        console.error('Authentication failed:', errorData)
                        // Return null to trigger NextAuth error
                        return null
                    }

                    const data: SuccessLoginResponse | FailedLoginResponse = await response.json()

                    if ("token" in data) {
                        return {
                            id: data.user.email, // NextAuth requires a string id; API user has no id
                            user: data.user,
                            token: data.token
                        }
                    } else {
                        console.error('Authentication failed:', data.message)
                        return null
                    }
                } catch (error) {
                    console.error('Authentication error:', error)
                    return null
                }
            }

        })
    ],
    callbacks: {
        jwt: ({ token, user }) => {
            if (user) {
                token.id = user.id;
                token.user = user.user;
                token.token = user.token
            }
            return token;
        },
        session: ({ session, token }) => {
            // Keep user object clean per our declared typing and expose API token separately
            session.user = token.user as { id: string; name: string; email: string; role: string }
                ; (session as { token?: string }).token = (token as { token?: string }).token

            return session;
        }
    },
    pages: {
        signIn: '/login',
        error: '/login',
    },
    secret: process.env.NEXTAUTH_SECRET

}