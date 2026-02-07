"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, ShoppingBag, Truck } from "lucide-react"

export default function OrderLandingPage() {
    return (
        <div className="min-h-screen bg-background pt-24 pb-12 flex flex-col items-center justify-center">
            <div className="container mx-auto px-4 text-center max-w-2xl">
                <h1 className="text-4xl md:text-5xl font-bold mb-6">Order Your Favorites</h1>
                <p className="text-xl text-muted-foreground mb-12">
                    Skip the line. Order ahead for pickup or dine-in directly from your phone.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                    <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-lg hover:scale-105 transition-transform" asChild>
                        <Link href="/menu">
                            <ShoppingBag className="mr-2 h-5 w-5" /> Start New Order
                        </Link>
                    </Button>
                    <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full" asChild>
                        <Link href="/checkout">
                            View Cart
                        </Link>
                    </Button>
                </div>

                <div className="bg-card border p-8 rounded-2xl shadow-sm max-w-md mx-auto">
                    <h2 className="text-xl font-bold mb-4 flex items-center justify-center gap-2">
                        <Truck className="h-5 w-5 text-primary" /> Track Your Order
                    </h2>
                    <div className="flex gap-2">
                        <Input placeholder="Enter Order ID (e.g. 10234)" />
                        <Button>
                            <Search className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
