import { Header } from "@/components/site/header"
import { CartDrawer } from "@/components/site/cart-drawer"

export default function SiteLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <CartDrawer />
            <main className="flex-1">{children}</main>
            <footer className="border-t py-12 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                            <h3 className="font-bold text-lg mb-4">Let's Brew Coffee</h3>
                            <p className="text-muted-foreground text-sm">Your neighborhood spot for pocket-friendly coffee and chill vibes.</p>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Quick Links</h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li><a href="/menu" className="hover:text-primary">Menu</a></li>
                                <li><a href="/locations" className="hover:text-primary">Locations</a></li>
                                <li><a href="/about" className="hover:text-primary">About Us</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Support</h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li><a href="/contact" className="hover:text-primary">Contact</a></li>
                                <li><a href="/faqs" className="hover:text-primary">FAQs</a></li>
                                <li><a href="/privacy" className="hover:text-primary">Privacy Policy</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Follow Us</h4>
                            <div className="flex gap-4">
                                {/* Social Icons would go here */}
                                <span className="text-muted-foreground">Instagram</span>
                                <span className="text-muted-foreground">Facebook</span>
                            </div>
                        </div>
                    </div>
                    <div className="mt-8 pt-8 border-t text-center text-xs text-muted-foreground">
                        © 2025 Let's Brew Coffee. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    )
}
