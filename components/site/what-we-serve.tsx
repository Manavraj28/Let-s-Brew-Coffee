"use client"

import { motion } from "framer-motion"
import { Product } from "@/lib/api/products"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface Props {
    products: Product[]
}

const CATEGORIES_TO_SHOW = ["Coffee", "Cold Drinks", "Fast Food"]

export default function WhatWeServeSection({ products }: Props) {
    // Get one representative product image for each category if possible, else use placeholder
    const getCategoryImage = (cat: string) => {
        const p = products.find(p => p.category === cat && p.image_url)
        return p?.image_url || "/placeholder-coffee.jpg"
    }

    return (
        <section className="py-24 container mx-auto px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
            >
                <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">What We Serve</h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                    Handcrafted beverages and delicious bites made with passion.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {CATEGORIES_TO_SHOW.map((category, index) => (
                    <Link href={`/menu?category=${category}`} key={category}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="group relative aspect-[3/4] rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
                        >
                            {/* Background Image */}
                            <div className="absolute inset-0 bg-muted">
                                <img
                                    src={getCategoryImage(category)}
                                    alt={category}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                <h3 className="text-3xl font-bold text-white mb-2">{category}</h3>
                                <div className="flex items-center text-white/80 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                    View Menu <ArrowRight className="ml-2 h-4 w-4" />
                                </div>
                            </div>
                        </motion.div>
                    </Link>
                ))}
            </div>

            <div className="mt-16 text-center">
                <Link href="/menu">
                    <Button size="lg" className="rounded-full px-8 h-12 text-base">
                        View Full Menu
                    </Button>
                </Link>
            </div>
        </section>
    )
}
