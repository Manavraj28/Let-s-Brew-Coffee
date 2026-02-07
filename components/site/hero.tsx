"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"

export function Hero() {
    const { scrollY } = useScroll()
    const opacity = useTransform(scrollY, [0, 500], [1, 0])
    const scale = useTransform(scrollY, [0, 500], [1, 1.1])
    const y = useTransform(scrollY, [0, 500], [0, 200])

    return (
        <div className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
            {/* Background Video */}
            <motion.div
                style={{ opacity, scale, y }}
                className="absolute inset-0 z-0 h-full w-full"
            >
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                >
                    <source src="/cafe_video.mp4" type="video/mp4" />
                    {/* Fallback Image if video fails */}
                    <img
                        src="/placeholder-hero.jpg"
                        alt="Let's Brew Coffee Cafe Interior"
                        className="h-full w-full object-cover"
                    />
                </video>
                {/* Cinematic Overlay */}
                <div className="absolute inset-0 bg-black/40 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                >
                    <h1 className="text-4xl md:text-7xl font-bold text-white mb-6 drop-shadow-xl tracking-tight leading-tight">
                        Your Go-To Spot for <br />
                        <span className="text-primary italic">Coffee & Chill Vibes</span>
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                    className="text-lg md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto drop-shadow-md font-light"
                >
                    Pocket-friendly. Fast. Delicious. The perfect hangout in Jagatpura.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <Button size="lg" className="text-lg px-8 py-6 rounded-full shadow-xl hover:scale-105 transition-transform bg-primary hover:bg-primary/90 text-white border-none">
                        Order Now
                    </Button>
                    <Button variant="outline" size="lg" className="text-lg px-8 py-6 rounded-full shadow-xl hover:scale-105 transition-transform bg-transparent text-white border-2 border-white/50 hover:bg-white/10 hover:border-white">
                        View Menu
                    </Button>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
                className="absolute bottom-10 z-10 text-white"
            >
                <ArrowDown className="h-8 w-8" />
            </motion.div>
        </div>
    )
}
