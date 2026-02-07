"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useCartStore } from "@/lib/store/cart-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Check, ArrowRight, ArrowLeft, Loader2 } from "lucide-react"
import Link from "next/link"

const STEPS = ["Review", "Details", "Payment"]

// Mock types
type OrderType = "pickup" | "dine_in"

export default function CheckoutPage() {
    const { items, updateQuantity, removeItem, clearCart } = useCartStore()
    const [currentStep, setCurrentStep] = useState(0)
    const [loading, setLoading] = useState(false)
    const [orderComplete, setOrderComplete] = useState(false)

    // Form State
    const [orderType, setOrderType] = useState<OrderType>("pickup")
    const [formData, setFormData] = useState({ name: "", phone: "", table: "" })

    const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)
    const tax = subtotal * 0.05 // 5% tax mock
    const total = subtotal + tax

    const handleNext = async () => {
        if (currentStep < STEPS.length - 1) {
            setCurrentStep(prev => prev + 1)
        } else {
            // Submit Order
            setLoading(true)

            try {
                // Import dynamically to avoid top-level issues if any
                const { createOrder } = await import('@/lib/api/orders')

                const result = await createOrder({
                    items,
                    total_amount: total,
                    order_type: orderType,
                    guest_info: formData
                })

                if (result.success) {
                    setOrderComplete(true)
                    clearCart()
                } else {
                    console.error("Order failed", result.error)
                    // Show error toast ideally
                }
            } catch (e) {
                console.error("Submission error", e)
            } finally {
                setLoading(false)
            }
        }
    }

    const handleBack = () => {
        setCurrentStep(prev => prev - 1)
    }

    if (items.length === 0 && !orderComplete) {
        return (
            <div className="min-h-screen pt-24 pb-12 container mx-auto px-4 flex flex-col items-center justify-center text-center">
                <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
                <p className="text-muted-foreground mb-8">Add some delicious items from our menu first.</p>
                <Button asChild>
                    <Link href="/menu">Go to Menu</Link>
                </Button>
            </div>
        )
    }

    if (orderComplete) {
        return (
            <div className="min-h-screen pt-24 pb-12 container mx-auto px-4 flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-500">
                <div className="bg-green-100 p-6 rounded-full text-green-600 mb-6">
                    <Check className="h-12 w-12" />
                </div>
                <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
                <p className="text-muted-foreground mb-8 text-lg">Order #10234 has been sent to the kitchen.</p>
                <div className="bg-card border p-6 rounded-xl w-full max-w-md mb-8 text-left shadow-sm">
                    <h3 className="font-bold mb-4 border-b pb-2">Order Summary</h3>
                    <div className="flex justify-between py-2">
                        <span>Estimated Time:</span>
                        <span className="font-medium">15 mins</span>
                    </div>
                    <div className="flex justify-between py-2">
                        <span>To Pay:</span>
                        <span className="font-medium text-primary">₹{total.toFixed(2)}</span>
                    </div>
                </div>
                <div className="flex gap-4">
                    <Button variant="outline" asChild>
                        <Link href="/">Back Home</Link>
                    </Button>
                    <Button asChild>
                        <Link href="/order/track/10234">Track Order</Link>
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-background pt-24 pb-12">
            <div className="container mx-auto px-4 max-w-4xl">
                <h1 className="text-3xl font-bold mb-8 text-center hidden md:block">Checkout</h1>

                {/* Stepper */}
                <div className="flex justify-center mb-12">
                    {STEPS.map((step, index) => (
                        <div key={step} className="flex items-center">
                            <div className={`
                        flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold border-2 
                        ${index <= currentStep ? "bg-primary border-primary text-white" : "border-muted-foreground text-muted-foreground"}
                    `}>
                                {index < currentStep ? <Check className="h-4 w-4" /> : index + 1}
                            </div>
                            <span className={`ml-2 text-sm font-medium ${index <= currentStep ? "text-foreground" : "text-muted-foreground"}`}>
                                {step}
                            </span>
                            {index < STEPS.length - 1 && (
                                <div className={`w-12 h-0.5 mx-4 ${index < currentStep ? "bg-primary" : "bg-muted"}`} />
                            )}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Form Area */}
                    <div className="lg:col-span-2">
                        <AnimatePresence mode="wait">
                            {currentStep === 0 && (
                                <motion.div
                                    key="step1"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="space-y-6"
                                >
                                    <h2 className="text-xl font-bold">Review Your Cart</h2>
                                    <div className="bg-card border rounded-xl overflow-hidden">
                                        {items.map((item) => (
                                            <div key={item.id} className="p-4 flex items-center gap-4 border-b last:border-0 hover:bg-muted/5 transition-colors">
                                                <div className="h-16 w-16 bg-muted rounded-md overflow-hidden shrink-0">
                                                    {item.image && <img src={item.image} alt={item.name} className="h-full w-full object-cover" />}
                                                </div>
                                                <div className="flex-1">
                                                    <h3 className="font-medium">{item.name}</h3>
                                                    <p className="text-sm text-muted-foreground">₹{item.price}</p>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <Button variant="outline" size="sm" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</Button>
                                                    <span className="w-4 text-center">{item.quantity}</span>
                                                    <Button variant="outline" size="sm" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {currentStep === 1 && (
                                <motion.div
                                    key="step2"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="space-y-6"
                                >
                                    <h2 className="text-xl font-bold">Order Details</h2>

                                    <div className="bg-card border rounded-xl p-6 space-y-6">
                                        <div className="space-y-3">
                                            <Label>Order Type</Label>
                                            <div className="flex gap-4">
                                                <button
                                                    onClick={() => setOrderType("pickup")}
                                                    className={`flex-1 p-4 border-2 rounded-lg text-center font-medium transition-all ${orderType === "pickup" ? "border-primary bg-primary/5 text-primary" : "border-border hover:border-primary/50"}`}
                                                >
                                                    Pickup
                                                </button>
                                                <button
                                                    onClick={() => setOrderType("dine_in")}
                                                    className={`flex-1 p-4 border-2 rounded-lg text-center font-medium transition-all ${orderType === "dine_in" ? "border-primary bg-primary/5 text-primary" : "border-border hover:border-primary/50"}`}
                                                >
                                                    Dine-In
                                                </button>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label htmlFor="name">Full Name</Label>
                                                    <Input
                                                        id="name"
                                                        placeholder="John Doe"
                                                        value={formData.name}
                                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label htmlFor="phone">Phone Number</Label>
                                                    <Input
                                                        id="phone"
                                                        placeholder="+91 98765 43210"
                                                        value={formData.phone}
                                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                    />
                                                </div>
                                            </div>

                                            {orderType === "dine_in" && (
                                                <div className="space-y-2 animate-in slide-in-from-top-2">
                                                    <Label htmlFor="table">Table Number (Optional)</Label>
                                                    <Input
                                                        id="table"
                                                        placeholder="e.g. 5"
                                                        value={formData.table}
                                                        onChange={(e) => setFormData({ ...formData, table: e.target.value })}
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {currentStep === 2 && (
                                <motion.div
                                    key="step3"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="space-y-6"
                                >
                                    <h2 className="text-xl font-bold">Payment</h2>
                                    <div className="bg-card border rounded-xl p-6 text-center">
                                        <p className="mb-6 text-muted-foreground">Scan QR to Pay via UPI</p>
                                        <div className="aspect-square w-48 bg-white mx-auto border-4 border-primary rounded-xl flex items-center justify-center mb-6">
                                            {/* QR Placeholder */}
                                            <div className="text-center">
                                                <span className="font-bold text-2xl">QR CODE</span>
                                                <p className="text-xs">upi://pay?pa=letsbrew@bank</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4 justify-center">
                                            <Button variant="outline" className="w-full max-w-xs">Pay with Cash</Button>
                                            <Button variant="outline" className="w-full max-w-xs" disabled>Pay with Card</Button>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Navigation Buttons */}
                        <div className="mt-8 flex justify-between">
                            <Button
                                variant="ghost"
                                onClick={handleBack}
                                disabled={currentStep === 0 || loading}
                                className={currentStep === 0 ? "invisible" : ""}
                            >
                                <ArrowLeft className="h-4 w-4 mr-2" /> Back
                            </Button>
                            <Button onClick={handleNext} disabled={loading} size="lg" className="px-8">
                                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : currentStep === STEPS.length - 1 ? "Place Order" : "Continue"}
                                {!loading && currentStep !== STEPS.length - 1 && <ArrowRight className="h-4 w-4 ml-2" />}
                            </Button>
                        </div>
                    </div>

                    {/* Order Summary Sidebar */}
                    <div className="hidden lg:block">
                        <div className="bg-card border rounded-xl p-6 sticky top-24 shadow-sm">
                            <h3 className="font-bold text-lg mb-4">Order Summary</h3>
                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Subtotal</span>
                                    <span>₹{subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Tax (5%)</span>
                                    <span>₹{tax.toFixed(2)}</span>
                                </div>
                                <div className="border-t pt-3 flex justify-between font-bold text-lg">
                                    <span>Total</span>
                                    <span className="text-primary">₹{total.toFixed(2)}</span>
                                </div>
                            </div>
                            {(currentStep > 0) && (
                                <div className="bg-muted/30 p-4 rounded-lg text-sm space-y-2 mb-6">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Type:</span>
                                        <span className="capitalize font-medium">{orderType}</span>
                                    </div>
                                    {formData.name && (
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">For:</span>
                                            <span className="font-medium">{formData.name}</span>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
