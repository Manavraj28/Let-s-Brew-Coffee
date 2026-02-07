"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { MapPin, Clock } from "lucide-react"
import { LOCATIONS } from "@/lib/data/locations"

export default function LocationsSection() {
    return (
        <section className="py-24 bg-foreground text-background relative overflow-hidden">
            {/* Decorative background elements if needed */}

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Find Us Nearby</h2>
                    <div className="flex justify-center flex-wrap gap-4 text-white/60 text-lg">
                        {LOCATIONS.map((loc, i) => (
                            <span key={loc.id} className="flex items-center">
                                {i > 0 && <span className="mx-4 opacity-50">•</span>}
                                {loc.name.replace("Let's Brew Coffee - ", "")}
                            </span>
                        ))}
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                    {LOCATIONS.map((location, index) => (
                        <motion.div
                            key={location.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-colors group"
                        >
                            {/* Map Iframe */}
                            <div className="h-48 w-full bg-muted/20 relative">
                                <iframe
                                    src={location.mapEmbedUrl}
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen={false}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="opacity-80 grayscale group-hover:grayscale-0 transition-all duration-500"
                                ></iframe>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold text-white mb-2">{location.name.replace("Let's Brew Coffee - ", "")}</h3>
                                <div className="space-y-3 text-white/70 text-sm mb-6">
                                    <div className="flex items-start gap-2">
                                        <MapPin className="h-4 w-4 mt-1 shrink-0" />
                                        <p className="line-clamp-2">{location.address}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock className="h-4 w-4 shrink-0" />
                                        <p>{location.hours}</p>
                                    </div>
                                </div>
                                <Link href={`/locations/${location.slug}`}>
                                    <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white hover:text-black">
                                        View Details
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center">
                    <Link href="/locations">
                        <Button size="lg" variant="default" className="bg-white text-black hover:bg-white/90 rounded-full px-8 text-lg font-medium">
                            View All Locations
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    )
}
