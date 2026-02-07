import { Metadata } from 'next'
import MenuClient from './menu-client'
import { getProducts } from '@/lib/api/products'

export const metadata: Metadata = {
    title: "Menu - Let's Brew Coffee",
    description: "Explore our wide range of coffees, cold drinks, fast food, and desserts. Order online for pickup or dine-in.",
}

export const dynamic = 'force-dynamic'

export default async function MenuPage() {
    const products = await getProducts() || []

    return <MenuClient initialProducts={products} />
}
