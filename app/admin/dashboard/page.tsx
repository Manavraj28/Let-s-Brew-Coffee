"use client"

import { useEffect, useState } from "react"
import { getDashboardStats } from "@/lib/api/admin"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

export default function AdminDashboardPage() {
    const [stats, setStats] = useState({ totalOrders: 12, totalCustomers: 45 }) // Initial Mock
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function load() {
            const data = await getDashboardStats()
            if (data) {
                setStats({
                    totalOrders: data.totalOrders,
                    totalCustomers: data.totalCustomers
                })
            }
            setLoading(false)
        }
        load()
    }, [])

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {/* Stats Cards */}
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Orders</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{loading ? "..." : stats.totalOrders}</div>
                        <p className="text-xs text-muted-foreground">+ from yesterday</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">₹24,500</div>
                        <p className="text-xs text-muted-foreground">Mock Data</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Customers</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{loading ? "..." : stats.totalCustomers}</div>
                        <p className="text-xs text-muted-foreground">Registered Users</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">3</div>
                        <p className="text-xs text-muted-foreground">Needs Attention</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Orders Placeholder */}
                <div className="bg-card rounded-xl border p-6 h-96">
                    <h3 className="font-bold mb-4">Recent Orders</h3>
                    <div className="space-y-4">
                        <div className="h-12 bg-muted/50 rounded animate-pulse" />
                        <div className="h-12 bg-muted/50 rounded animate-pulse" />
                        <div className="h-12 bg-muted/50 rounded animate-pulse" />
                    </div>
                </div>

                {/* Sales Chart Placeholder */}
                <div className="bg-card rounded-xl border p-6 h-96">
                    <h3 className="font-bold mb-4">Weekly Sales</h3>
                    <div className="h-full bg-muted/20 rounded flex items-center justify-center text-muted-foreground">
                        Chart Area
                    </div>
                </div>
            </div>
        </div>
    )
}
