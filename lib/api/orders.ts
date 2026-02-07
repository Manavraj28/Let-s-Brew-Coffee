import { createBrowserClient } from '@/lib/supabase/client'
import { cache } from 'react'

export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled';

export interface Order {
    id: string
    created_at: string
    status: OrderStatus
    total_amount: number
    order_type: 'pickup' | 'dine_in'
    guest_info: { name: string, phone: string, table?: string }
    table_number: number | null
    items?: OrderItem[]
}

export interface OrderItem {
    id: string
    product_id: string
    quantity: number
    products: { name: string, image_url: string }
    customizations: any
}

export const getLiveOrders = async (): Promise<Order[]> => {
    const supabase = createBrowserClient()
    if (!supabase) return []

    const { data, error } = await supabase
        .from('orders')
        .select(`
            *,
            items:order_items (
                id,
                quantity,
                customizations,
                products (
                    name,
                    image_url
                )
            )
        `)
        .in('status', ['pending', 'preparing', 'ready'])
        .order('created_at', { ascending: true })

    if (error) {
        console.error("Error fetching live orders:", error)
        return []
    }

    return data as Order[]
}

export const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    const supabase = createBrowserClient()
    if (!supabase) return { success: false }

    const { error } = await supabase
        .from('orders')
        .update({ status })
        .eq('id', orderId)

    if (error) {
        console.error("Error updating order status:", error)
        return { success: false, error }
    }

    return { success: true }
}

export interface OrderInput {
    items: { id: string, quantity: number, price: number, options?: any }[]
    total_amount: number
    order_type: 'pickup' | 'dine_in'
    guest_info: { name: string, phone: string, table?: string }
    outlet_id?: string
}

export async function createOrder(order: OrderInput) {
    const supabase = createBrowserClient()
    if (!supabase) {
        console.log("Mock Order Created:", order)
        return { success: true, orderId: "MOCK-" + Math.floor(Math.random() * 10000) }
    }

    try {
        const { data: orderData, error: orderError } = await supabase
            .from('orders')
            .insert({
                total_amount: order.total_amount,
                order_type: order.order_type,
                guest_info: order.guest_info,
                table_number: order.guest_info.table ? parseInt(order.guest_info.table) : null,
                status: 'pending'
            })
            .select()
            .single()

        if (orderError) throw orderError

        const orderItems = order.items.map(item => ({
            order_id: orderData.id,
            product_id: item.id,
            quantity: item.quantity,
            price_at_time: item.price,
            customizations: item.options || {}
        }))

        const { error: itemsError } = await supabase
            .from('order_items')
            .insert(orderItems)

        if (itemsError) {
            console.warn("Order Items creation failed:", itemsError)
        }

        return { success: true, orderId: orderData.id }

    } catch (error) {
        console.error("Order submission failed:", error)
        return { success: false, error }
    }
}
