"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useCartStore } from "@/lib/store/cart-store"
import { X, Plus, Minus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CartDrawer() {
    const { items, isOpen, toggleCart, updateQuantity, removeItem } = useCartStore()

    const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: "0%" }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 h-full w-full max-w-md bg-background shadow-2xl z-[70] flex flex-col border-l"
                    >
                        <div className="p-4 border-b flex items-center justify-between">
                            <h2 className="text-xl font-bold">Your Order</h2>
                            <Button variant="ghost" size="icon" onClick={toggleCart}>
                                <X className="h-5 w-5" />
                            </Button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {items.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-muted-foreground gap-4">
                                    <p>Your cart is empty.</p>
                                    <Button variant="outline" onClick={toggleCart}>Start Ordering</Button>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <div key={item.id} className="flex gap-4 border-b pb-4 last:border-0 last:pb-0">
                                        <div className="h-20 w-20 bg-muted rounded-md shrink-0 overflow-hidden relative">
                                            {item.image ? (
                                                <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full bg-gray-200 flex items-center justify-center text-xs">No Img</div>
                                            )}
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div className="flex justify-between items-start">
                                                <h3 className="font-semibold text-sm line-clamp-2">{item.name}</h3>
                                                <button onClick={() => removeItem(item.id)} className="text-destructive hover:text-destructive/80 p-1">
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                            <div className="flex justify-between items-center mt-2">
                                                <p className="font-medium">₹{item.price}</p>
                                                <div className="flex items-center gap-2 bg-muted rounded-md p-1">
                                                    <button className="h-6 w-6 flex items-center justify-center hover:bg-white rounded" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                                                        <Minus className="h-3 w-3" />
                                                    </button>
                                                    <span className="text-sm w-4 text-center font-medium">{item.quantity}</span>
                                                    <button className="h-6 w-6 flex items-center justify-center hover:bg-white rounded" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                                        <Plus className="h-3 w-3" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {items.length > 0 && (
                            <div className="p-4 border-t bg-muted/20 space-y-4">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Subtotal</span>
                                        <span>₹{subtotal}</span>
                                    </div>
                                    <div className="flex justify-between font-bold text-lg">
                                        <span>To Pay</span>
                                        <span>₹{subtotal}</span>
                                    </div>
                                </div>
                                <Button className="w-full h-12 text-lg shadow-lg hover:translate-y-[-2px] transition-transform" onClick={() => {
                                    window.location.href = '/order/checkout' // Simple navigation for now
                                }}>
                                    Checkout
                                </Button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
