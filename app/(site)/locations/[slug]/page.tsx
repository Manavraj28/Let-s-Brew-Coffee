import { LOCATIONS } from "@/lib/data/locations"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Metadata } from 'next'

// SEO Metadata Generation
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const location = LOCATIONS.find((l) => l.slug === params.slug)
    if (!location) return {
        title: 'Location Not Found - Let\'s Brew Coffee',
    }
    return {
        title: `${location.name} - Best Cafe in ${location.address.split(',')[1]}`,
        description: `Visit ${location.name} at ${location.address}. Pocket-friendly coffee, student hangout, and free WiFi. Open ${location.hours}.`,
    }
}

// Static Params for predefined routes
export async function generateStaticParams() {
    return LOCATIONS.map((location) => ({
        slug: location.slug,
    }))
}

export default function LocationDetailPage({ params }: { params: { slug: string } }) {
    const location = LOCATIONS.find((l) => l.slug === params.slug)

    if (!location) {
        notFound()
    }

    return (
        <div className="min-h-screen bg-background pt-24 pb-12">
            <div className="container mx-auto px-4">
                {/* Breadcrumb */}
                <div className="flex items-center text-sm text-muted-foreground mb-8">
                    <Link href="/locations" className="hover:text-primary">Locations</Link>
                    <span className="mx-2">/</span>
                    <span className="text-foreground">{location.name}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Left Column: Info */}
                    <div>
                        <h1 className="text-4xl font-bold mb-4">{location.name}</h1>
                        <p className="text-lg text-muted-foreground mb-6">
                            Your favorite neighborhood spot for great coffee and conversations.
                            Perfect for students, freelancers, and friends.
                        </p>

                        <div className="space-y-6 mb-8">
                            <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-full text-primary">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Address</h3>
                                    <p className="text-muted-foreground">{location.address}</p>
                                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`} className="text-primary hover:underline text-sm mt-1 inline-block">
                                        Get Directions →
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-full text-primary">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Hours</h3>
                                    <p className="text-muted-foreground">{location.hours}</p>
                                    <span className="text-green-600 font-medium text-sm">Open Now</span>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-full text-primary">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">Contact</h3>
                                    <p className="text-muted-foreground">{location.phone}</p>
                                    <a href={`tel:${location.phone}`} className="text-primary hover:underline text-sm mt-1 inline-block">
                                        Call Now
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="mb-8">
                            <h3 className="font-bold text-lg mb-4">Amenities</h3>
                            <div className="flex flex-wrap gap-3">
                                {location.features.map(feature => (
                                    <span key={feature} className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-medium">
                                        {feature}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <Button size="lg" className="w-full sm:w-auto text-lg px-8">Order from here</Button>
                        </div>
                    </div>

                    {/* Right Column: Map & Gallery */}
                    <div className="space-y-6">
                        {/* Map Embed */}
                        <div className="aspect-video bg-muted rounded-xl overflow-hidden shadow-inner border border-border relative">
                            <iframe
                                src={location.mapEmbedUrl}
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title={`Map of ${location.name}`}
                                className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-500"
                            />
                        </div>

                        {/* Photo Grid Placeholder */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="aspect-square bg-muted rounded-lg flex items-center justify-center text-muted-foreground">Interior Shot 1</div>
                            <div className="aspect-square bg-muted rounded-lg flex items-center justify-center text-muted-foreground">Food Shot</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
