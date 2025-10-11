import React, { useRef, useState, useContext } from 'react'
import { Button } from '../ui/button'
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { CartContext } from '../Context/CartContext'

export default function Checkout({ cartId }: { cartId: string }) {
    const detailsInput = useRef<HTMLInputElement | null>(null)
    const cityInput = useRef<HTMLInputElement | null>(null)
    const phoneInput = useRef<HTMLInputElement | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [isVisaLoading, setIsVisaLoading] = useState(false)
    const router = useRouter()
    const { getCart } = useContext(CartContext)

    console.log('Checkout component received cartId:', cartId)


    async function checkOutSession() {
        if (!cartId) {
            toast.error('No cart found. Please add items to cart first.')
            return
        }

        const shippingAddress = {
            details: detailsInput.current?.value,
            city: cityInput.current?.value,
            phone: phoneInput.current?.value,
        }

        // Validate required fields
        if (!shippingAddress.details || !shippingAddress.city || !shippingAddress.phone) {
            toast.error('Please fill in all shipping address fields.')
            return
        }

        setIsVisaLoading(true)

        try {
            const response = await fetch(`/api/orders/checkout-session/${cartId}?url=${window.location.origin}`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ shippingAddress })
            })

            const data = await response.json();
            console.log('Visa checkout response:', data);

            if (data.status === 'success') {
                location.href = data.session.url
            } else {
                toast.error(data.message || 'Failed to process Visa payment')
            }
        } catch (error) {
            console.error('Error processing Visa payment:', error)
            toast.error('Failed to process Visa payment. Please try again.')
        } finally {
            setIsVisaLoading(false)
        }
    }

    async function checkOutCash() {
        if (!cartId) {
            toast.error('No cart found. Please add items to cart first.')
            return
        }

        const shippingAddress = {
            details: detailsInput.current?.value,
            city: cityInput.current?.value,
            phone: phoneInput.current?.value,
        }

        // Validate required fields
        if (!shippingAddress.details || !shippingAddress.city || !shippingAddress.phone) {
            toast.error('Please fill in all shipping address fields.')
            return
        }

        setIsLoading(true)

        try {
            const response = await fetch(`/api/orders/${cartId}`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ shippingAddress })
            })

            const data = await response.json();
            console.log(data);

            if (data.status === 'success') {
                toast.success('Order placed successfully! You will be contacted for payment.')
                // Clear the cart after successful order
                getCart()
                router.push('/allorders')
            } else {
                toast.error(data.message || 'Failed to place order')
            }
        } catch (error) {
            console.error('Error placing order:', error)
            toast.error('Failed to place order. Please try again.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <>


            <Dialog>
                <form>
                    <DialogTrigger asChild>
                        <Button className='w-full'>
                            Proceed to Checkout
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Add Shopping Address</DialogTitle>
                            <DialogDescription>
                                Please Add Shopping Address
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4">
                            <div className="grid gap-3">
                                <Label htmlFor="city">City</Label>
                                <Input ref={cityInput} id="city" />
                            </div>
                            <div className="grid gap-3">
                                <Label htmlFor="details">Details</Label>
                                <Input ref={detailsInput} id="details" />
                            </div>
                            <div className="grid gap-3">
                                <Label htmlFor="phone">Phone</Label>
                                <Input ref={phoneInput} id="phone" />
                            </div>

                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline">Cancel</Button>
                            </DialogClose>
                            <Button
                                onClick={checkOutCash}
                                disabled={isLoading}
                                className='cursor-pointer'
                                type="button"
                            >
                                {isLoading ? 'Processing...' : 'Cash'}
                            </Button>
                            <Button
                                onClick={checkOutSession}
                                disabled={isVisaLoading}
                                className='cursor-pointer'
                                type="button"
                            >
                                {isVisaLoading ? 'Processing...' : 'Visa'}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </form>
            </Dialog>

        </>
    )
}
