import { createBrowserClient } from '@/lib/supabase/client'
import { cache } from 'react'

export type Product = {
    id: string
    name: string
    description: string | null
    price: number
    category: 'Coffee' | 'Cold Drinks' | 'Fast Food' | 'Combos' | 'Desserts'
    image_url: string | null
    is_veg: boolean
    is_available: boolean
}

// Fallback Mock Data if DB is empty or connection fails
const MOCK_PRODUCTS: Product[] = [
    { id: "1", name: "Cappuccino", price: 120, category: "Coffee", image_url: "/placeholder-coffee.jpg", description: "Rich espresso with steamed milk foam.", is_veg: true, is_available: true },
    { id: "2", name: "Latte", price: 140, category: "Coffee", image_url: "/placeholder-coffee.jpg", description: "Smooth espresso with steamed milk.", is_veg: true, is_available: true },
    { id: "3", name: "Cold Coffee", price: 150, category: "Cold Drinks", image_url: "/placeholder-cold.jpg", description: "Classic cold coffee with ice cream.", is_veg: true, is_available: true },
    { id: "4", name: "Veg Sandwich", price: 90, category: "Fast Food", image_url: "/placeholder-food.jpg", description: "Grilled sandwich with fresh veggies.", is_veg: true, is_available: true },
]

export const getProducts = async (): Promise<Product[]> => {
    const supabase = createBrowserClient()

    if (!supabase) return MOCK_PRODUCTS

    try {
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .order('name') // Default sort

        if (error) {
            console.error("Supabase Error fetching products:", error)
            return MOCK_PRODUCTS
        }

        if (!data || data.length === 0) return MOCK_PRODUCTS

        return data as Product[]
    } catch (err) {
        console.error("Unexpected error fetching products:", err)
        return MOCK_PRODUCTS
    }
}

export const getProductById = async (id: string): Promise<Product | null> => {
    const products = await getProducts()
    return products.find(p => p.id === id) || null
}

export const createProduct = async (product: Omit<Product, 'id'>) => {
    const supabase = createBrowserClient()
    if (!supabase) return { success: false, error: "No DB connection" }

    const { data, error } = await supabase
        .from('products')
        .insert(product)
        .select()
        .single()

    if (error) return { success: false, error: error.message }
    return { success: true, data }
}

export const updateProduct = async (id: string, updates: Partial<Product>) => {
    const supabase = createBrowserClient()
    if (!supabase) return { success: false, error: "No DB connection" }

    const { data, error } = await supabase
        .from('products')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

    if (error) return { success: false, error: error.message }
    return { success: true, data }
}

export const deleteProduct = async (id: string) => {
    const supabase = createBrowserClient()
    if (!supabase) return { success: false, error: "No DB connection" }

    const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id)

    if (error) return { success: false, error: error.message }
    return { success: true }
}
