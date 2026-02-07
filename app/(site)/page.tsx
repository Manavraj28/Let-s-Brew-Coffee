import { Hero } from "@/components/site/hero"
import { getProducts } from "@/lib/api/products"
import WhatWeServeSection from "@/components/site/what-we-serve"
import LocationsSection from "@/components/site/locations-section"

export const dynamic = 'force-dynamic'

export default async function HomePage() {
    const products = await getProducts() || []

    return (
        <div className="bg-background min-h-screen">
            <Hero />

            {/* What We Serve Section (Client with animations) */}
            <WhatWeServeSection products={products} />

            {/* Locations Section (Client with animations) */}
            <LocationsSection />
        </div>
    )
}
