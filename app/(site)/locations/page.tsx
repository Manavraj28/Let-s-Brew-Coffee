import Link from "next/link"
import { LOCATIONS } from "@/lib/data/locations"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, Phone } from "lucide-react"

export default function LocationsPage() {
    return (
        <div className="min-h-screen bg-background pt-24 pb-12">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold mb-4 text-center">Visit Us</h1>
                <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
                    Find your nearest Let's Brew Coffee. Each outlet offers the same great pocket-friendly menu and chill vibes.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {LOCATIONS.map((location) => (
                        <div key={location.id} className="bg-card border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
                            <div className="h-48 bg-muted relative">
                                {/* Image Placeholder */}
                                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-gray-100">
                                    {location.name} Photo
                                </div>
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <h2 className="text-xl font-bold mb-3">{location.name}</h2>
                                <div className="space-y-3 text-sm text-muted-foreground mb-6 flex-1">
                                    <div className="flex items-start gap-2">
                                        <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                                        <span>{location.address}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock className="h-4 w-4 shrink-0" />
                                        <span>{location.hours}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Phone className="h-4 w-4 shrink-0" />
                                        <span>{location.phone}</span>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <Button asChild className="w-full">
                                        <Link href={`/locations/${location.slug}`}>View Details & Order</Link>
                                    </Button>
                                    <Button variant="outline" className="w-full" asChild>
                                        <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`} target="_blank" rel="noreferrer">
                                            Get Directions
                                        </a>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
