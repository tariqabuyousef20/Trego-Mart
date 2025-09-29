"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { signIn } from "next-auth/react"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import toast from "react-hot-toast"

const formSchema = z.object({
    email: z.string().email({
        message: "Please enter a valid email address.",
    }),
    password: z.string().min(6, {
        message: "Password must be at least 6 characters.",
    }),
})

export default function LoginForm() {
    const searchParams = useSearchParams()
    const router = useRouter()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        try {
            const response = await signIn("credentials", {
                email: values.email,
                password: values.password,
                redirect: false,
            });

            console.log('Login response:', response);

            if (response?.error) {
                toast.error('Invalid email or password. Please try again.');
            } else if (response?.ok) {
                toast.success('Login successful! Redirecting...');

                // Get callback URL or default to home
                const callbackUrl = searchParams.get('callback-url') || '/';

                // Redirect after a short delay to show success message
                setTimeout(() => {
                    router.push(callbackUrl);
                    router.refresh(); // Refresh to update session
                }, 1000);
            }
        } catch (error) {
            console.error('Login error:', error);
            toast.error('An error occurred. Please try again.');
        }
    }

    return (
        <div>
            <Card className="p-6 w-sm bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-xl">
                <Form {...form}>
                    {searchParams.get('error') && (
                        <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md mb-4">
                            {searchParams.get('error') === 'CredentialsSignin'
                                ? 'Invalid email or password. Please check your credentials and try again.'
                                : searchParams.get('error')
                            }
                        </div>
                    )}
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Enter your email" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                        <Input type="password" placeholder="Enter your password" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full">
                            Sign In
                        </Button>
                    </form>

                    <div className="mt-4 text-center">
                        <Link
                            href="/forget-password"
                            className="text-sm text-blue-600 hover:text-blue-500 transition-colors duration-200"
                        >
                            Forgot Password?
                        </Link>
                    </div>
                </Form>
            </Card>
        </div>
    )
}