"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useCartStore } from "@/lib/store/cart-store"
import { Button } from "@/components/ui/button"
import { Plus, Loader2 } from "lucide-react"
import { getProducts, Product } from "@/lib/api/products"

const CATEGORIES = ["All", "Coffee", "Cold Drinks", "Fast Food", "Combos", "Desserts"]

interface MenuClientProps {
    initialProducts: Product[]
}

export default function MenuClient({ initialProducts }: MenuClientProps) {
    const [activeCategory, setActiveCategory] = useState("All")
    const { addItem } = useCartStore()
    const [products, setProducts] = useState<Product[]>(initialProducts)

    // Optional: Realtime subscription could go here if needed, but static for now is fine

    const filteredProducts = activeCategory === "All"
        ? products
        : products.filter(p => p.category === activeCategory)

    return (
        <div className="min-h-screen bg-background pt-24 pb-12">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold mb-8 text-center drop-shadow-sm">Our Menu</h1>

                {/* Category Tabs */}
                <div className="flex overflow-x-auto gap-4 mb-12 pb-4 justify-start md:justify-center no-scrollbar">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-2 rounded-full whitespace-nowrap transition-all duration-300 font-medium ${activeCategory === cat
                                    ? "bg-primary text-primary-foreground shadow-lg scale-105"
                                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredProducts.length === 0 ? (
                        <div className="col-span-full text-center py-12 text-muted-foreground">
                            No items found in this category.
                        </div>
                    ) : (
                        filteredProducts.map((product) => (
                            <motion.div
                                key={product.id}
                                layoutId={product.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border flex flex-col h-full"
                            >
                                {/* Image Area */}
                                <div className="aspect-square bg-muted relative overflow-hidden">
                                    {product.image_url ? (
                                        <img
                                            src={product.image_url}
                                            alt={product.name}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-muted-foreground">
                                            No Image
                                        </div>
                                    )}
                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                                        <p className="text-white text-center text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                            {product.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="p-4 flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="font-bold text-lg leading-tight">{product.name}</h3>
                                            <span className="font-semibold text-primary">₹{product.price}</span>
                                        </div>
                                    </div>
                                    <Button
                                        className="w-full mt-4 bg-secondary text-secondary-foreground hover:bg-secondary/90 transform active:scale-95 transition-all"
                                        onClick={() => addItem({ ...product, quantity: 1, image: product.image_url || undefined })}
                                    >
                                        <Plus className="h-4 w-4 mr-2" /> Add to Order
                                    </Button>
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}
