import Link from "next/link"
import { LayoutDashboard, ShoppingBag, Box, Users, CreditCard, Settings, Coffee, UtensilsCrossed } from "lucide-react"

const ADMIN_NAV = [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Live Orders", href: "/admin/orders", icon: ShoppingBag },
    { name: "Menu Management", href: "/admin/menu", icon: UtensilsCrossed },
    { name: "Inventory", href: "/admin/inventory", icon: Box },
    { name: "Customers", href: "/admin/customers", icon: Users },
    { name: "Loyalty", href: "/admin/loyalty", icon: CreditCard },
    { name: "Settings", href: "/admin/settings", icon: Settings },
]

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen bg-muted/20">
            {/* Sidebar */}
            <aside className="w-64 bg-card border-r hidden md:flex flex-col fixed inset-y-0 z-50">
                <div className="p-6 border-b flex items-center gap-2">
                    <div className="bg-primary p-1.5 rounded-lg">
                        <Coffee className="h-5 w-5 text-white" />
                    </div>
                    <span className="font-bold text-lg">Let's Brew Admin</span>
                </div>
                <nav className="flex-1 p-4 space-y-1">
                    {ADMIN_NAV.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                        >
                            <item.icon className="h-5 w-5" />
                            {item.name}
                        </Link>
                    ))}
                </nav>
                <div className="p-4 border-t">
                    <div className="flex items-center gap-3 px-4 py-2">
                        <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center font-bold text-xs">AD</div>
                        <div className="text-sm">
                            <p className="font-medium">Admin User</p>
                            <p className="text-xs text-muted-foreground">admin@letsbrew.coffee</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 md:ml-64 p-8">
                {children}
            </main>
        </div>
    )
}
