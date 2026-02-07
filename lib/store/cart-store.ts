import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
    id: string
    name: string
    price: number
    quantity: number
    image?: string
    options?: Record<string, string> // e.g. { size: 'Large', sugar: 'No Sugar' }
}

interface CartState {
    items: CartItem[]
    isOpen: boolean
    addItem: (item: CartItem) => void
    removeItem: (id: string) => void
    updateQuantity: (id: string, quantity: number) => void
    clearCart: () => void
    toggleCart: () => void
    setCartOpen: (open: boolean) => void
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            isOpen: false,
            addItem: (item) => {
                const currentItems = get().items
                const existingItemIndex = currentItems.findIndex(
                    (i) => i.id === item.id && JSON.stringify(i.options) === JSON.stringify(item.options)
                )

                if (existingItemIndex > -1) {
                    const newItems = [...currentItems]
                    newItems[existingItemIndex].quantity += item.quantity
                    set({ items: newItems })
                } else {
                    set({ items: [...currentItems, item] })
                }
                // Auto open cart on add? Maybe optional.
                set({ isOpen: true })
            },
            removeItem: (id) => {
                set({ items: get().items.filter((i) => i.id !== id) })
            },
            updateQuantity: (id, quantity) => {
                if (quantity < 1) {
                    // Remove if quantity is 0
                    get().removeItem(id)
                    return
                }
                set({
                    items: get().items.map((i) =>
                        i.id === id ? { ...i, quantity } : i
                    ),
                })
            },
            clearCart: () => set({ items: [] }),
            toggleCart: () => set({ isOpen: !get().isOpen }),
            setCartOpen: (open) => set({ isOpen: open }),
        }),
        {
            name: 'cart-storage', // unique name
        }
    )
)
