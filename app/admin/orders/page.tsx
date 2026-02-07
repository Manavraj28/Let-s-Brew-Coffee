"use client"

import { useState, useEffect } from "react"
import { getLiveOrders, updateOrderStatus, Order, OrderStatus } from "@/lib/api/orders"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Loader2, Utensils, Check, ChefHat, Trash2 } from "lucide-react"
import { createBrowserClient } from "@/lib/supabase/client"

export default function OrderManagementPage() {
    const [orders, setOrders] = useState<Order[]>([])
    const [loading, setLoading] = useState(true)

    // Load Initial Data
    useEffect(() => {
        async function fetchOrders() {
            setLoading(true)
            const data = await getLiveOrders()
            // Transform data structure to match expected format if needed
            // Since select('*', items:order_items(...inner_join...)) returns slightly complex object
            setOrders(data || [])
            setLoading(false)
        }
        fetchOrders()

        // Realtime Subscription
        const supabase = createBrowserClient()
        if (supabase) {
            const channel = supabase
                .channel('orders-db-changes')
                .on(
                    'postgres_changes',
                    {
                        event: '*',
                        schema: 'public',
                        table: 'orders',
                    },
                    (payload) => {
                        console.log('Real-time order update:', payload)
                        // Simple re-fetch for now to ensure consistency
                        fetchOrders()
                    }
                )
                .subscribe()

            return () => {
                supabase.removeChannel(channel)
            }
        }
    }, [])

    const handleStatusUpdate = async (orderId: string, newStatus: OrderStatus) => {
        // Optimistic UI Update
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o))

        const res = await updateOrderStatus(orderId, newStatus)
        if (!res.success) {
            // Revert on failure
            console.error("Failed to update status")
            // Ideally re-fetch or revert state here
        }
    }

    if (loading) {
        return (
            <div className="flex h-96 items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    // Group by status
    const pendingOrders = orders.filter(o => o.status === 'pending')
    const preparingOrders = orders.filter(o => o.status === 'preparing')
    const readyOrders = orders.filter(o => o.status === 'ready')

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold mb-8">Live Orders (KDS)</h1>

            {/* KDS Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Pending Column */}
                <div className="space-y-4">
                    <h2 className="font-bold text-lg flex items-center gap-2 bg-yellow-100 p-2 rounded text-yellow-800">
                        <Utensils className="h-4 w-4" /> Pending ({pendingOrders.length})
                    </h2>
                    {pendingOrders.length === 0 && <p className="text-muted-foreground text-sm italic">No new orders.</p>}
                    {pendingOrders.map(order => (
                        <OrderCard key={order.id} order={order} onUpdate={handleStatusUpdate} nextStatus="preparing" />
                    ))}
                </div>

                {/* Preparing Column */}
                <div className="space-y-4">
                    <h2 className="font-bold text-lg flex items-center gap-2 bg-blue-100 p-2 rounded text-blue-800">
                        <ChefHat className="h-4 w-4" /> Preparing ({preparingOrders.length})
                    </h2>
                    {preparingOrders.map(order => (
                        <OrderCard key={order.id} order={order} onUpdate={handleStatusUpdate} nextStatus="ready" />
                    ))}
                </div>

                {/* Ready Column */}
                <div className="space-y-4">
                    <h2 className="font-bold text-lg flex items-center gap-2 bg-green-100 p-2 rounded text-green-800">
                        <Check className="h-4 w-4" /> Ready for Pickup ({readyOrders.length})
                    </h2>
                    {readyOrders.map(order => (
                        <OrderCard key={order.id} order={order} onUpdate={handleStatusUpdate} nextStatus="completed" />
                    ))}
                </div>
            </div>
        </div>
    )
}

function OrderCard({ order, onUpdate, nextStatus }: { order: Order, onUpdate: (id: string, status: OrderStatus) => void, nextStatus: OrderStatus }) {
    const timeAgo = new Date(order.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

    const totalItems = order.items?.reduce((acc: any, item: any) => acc + item.quantity, 0) || 0;

    return (
        <Card className="border-l-4 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="p-4 pb-2 flex flex-row justify-between items-start space-y-0">
                <div>
                    <CardTitle className="text-base font-bold">#{order.id.slice(0, 4)}</CardTitle>
                    <p className="text-xs text-muted-foreground">{order.order_type.toUpperCase()} • {timeAgo}</p>
                </div>
                <div className="text-right">
                    <span className="font-mono font-bold text-lg">₹{order.total_amount}</span>
                </div>
            </CardHeader>
            <CardContent className="p-4 pt-2">
                <div className="mb-4">
                    <p className="font-medium text-sm">{order.guest_info?.name || "Guest"}</p>
                    {order.table_number && <p className="text-xs text-muted-foreground">Table: {order.table_number}</p>}
                </div>

                <div className="space-y-1 mb-4 border-t border-b py-2 text-sm">
                    {order.items?.map((item: any, idx: number) => (
                        <div key={idx} className="flex justify-between">
                            <span>{item.quantity}x {item.products?.name || "Item"}</span>
                        </div>
                    ))}
                    {(!order.items || order.items.length === 0) && (
                        <p className="text-xs text-red-500">Items loading or missing...</p>
                    )}
                </div>

                <div className="flex gap-2">
                    <Button
                        size="sm"
                        className="w-full"
                        variant={nextStatus === 'completed' ? 'default' : 'secondary'}
                        onClick={() => onUpdate(order.id, nextStatus)}
                    >
                        {nextStatus === 'preparing' && 'Start Cooking'}
                        {nextStatus === 'ready' && 'Mark Ready'}
                        {nextStatus === 'completed' && 'Complete Order'}
                    </Button>
                    {order.status !== 'completed' && (
                        <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => onUpdate(order.id, 'cancelled')}>
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
