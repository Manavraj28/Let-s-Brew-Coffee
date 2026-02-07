"use client"

import * as React from "react"
import Link from "next/link"
import { motion, useScroll, useMotionValueEvent } from "framer-motion"
import { Coffee, ShoppingBag, Menu as MenuIcon, X, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useCartStore } from "@/lib/store/cart-store"

export function Header() {
    const { scrollY } = useScroll()
    const [isScrolled, setIsScrolled] = React.useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
    const { toggleCart, items } = useCartStore()
    const [mounted, setMounted] = React.useState(false)

    React.useEffect(() => setMounted(true), [])

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50)
    })

    React.useEffect(() => {
        setIsScrolled(window.scrollY > 50)
    }, [])

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Menu", href: "/menu" },
        { name: "Order Online", href: "/order" },
        { name: "Locations", href: "/locations" },
        { name: "Loyalty", href: "/loyalty" },
    ]

    const itemCount = items.reduce((acc, item) => acc + item.quantity, 0)

    return (
        <header
            className={cn(
                "fixed top-0 z-50 w-full transition-all duration-300",
                isScrolled
                    ? "bg-background/80 backdrop-blur-md shadow-sm py-2"
                    : "bg-transparent py-4"
            )}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="bg-primary p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
                        <Coffee className="h-6 w-6 text-white" />
                    </div>
                    <span className={cn("font-bold text-xl tracking-tight transition-colors", isScrolled ? "text-foreground" : "text-white")}>
                        Let's Brew Coffee
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-primary relative group",
                                isScrolled ? "text-muted-foreground" : "text-white/90"
                            )}
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="hidden md:flex items-center gap-4">
                    <Button variant="ghost" size="icon" className={isScrolled ? "text-foreground" : "text-white"}>
                        <User className="h-5 w-5" />
                    </Button>
                    <Button
                        className="rounded-full font-semibold relative overflow-hidden group"
                        onClick={toggleCart}
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            Ordering
                            <div className="relative">
                                <ShoppingBag className="h-4 w-4" />
                                {mounted && itemCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-destructive text-white text-[10px] h-4 w-4 flex items-center justify-center rounded-full">
                                        {itemCount}
                                    </span>
                                )}
                            </div>
                        </span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </Button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden p-2 text-foreground"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X className={isScrolled ? "text-foreground" : "text-white"} /> : <MenuIcon className={isScrolled ? "text-foreground" : "text-white"} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="absolute top-full left-0 w-full bg-background border-b shadow-lg md:hidden p-4 flex flex-col gap-4"
                >
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-lg font-medium p-2 hover:bg-muted rounded-md"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <div className="flex gap-4 pt-4 border-t">
                        <Button className="w-full">Order Now</Button>
                        <Button variant="outline" className="w-full">Login</Button>
                    </div>
                </motion.div>
            )}
        </header>
    )
}
