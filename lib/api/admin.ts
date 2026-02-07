import { createBrowserClient } from '@/lib/supabase/client'

export const getDashboardStats = async () => {
    const supabase = createBrowserClient()
    if (!supabase) return null

    // Example: Count Today's Orders
    const today = new Date().toISOString().split('T')[0]

    try {
        const { count: ordersCount, error: ordersError } = await supabase
            .from('orders')
            .select('*', { count: 'exact', head: true })
        //.gte('created_at', today) // Filter for today if needed

        const { count: customersCount } = await supabase
            .from('profiles')
            .select('*', { count: 'exact', head: true })

        return {
            totalOrders: ordersCount || 0,
            totalCustomers: customersCount || 0,
        }
    } catch (error) {
        console.error("Stats fetch error:", error)
        return null
    }
}
