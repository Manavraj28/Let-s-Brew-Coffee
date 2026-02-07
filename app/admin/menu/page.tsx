"use client"

import { useState, useEffect } from "react"
import { getProducts, createProduct, updateProduct, deleteProduct, Product } from "@/lib/api/products"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Loader2, Plus, Pencil, Trash2, Search } from "lucide-react"

export default function AdminMenuPage() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState("")

    // Modal State
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [isEditing, setIsEditing] = useState(false)
    const [currentProduct, setCurrentProduct] = useState<Partial<Product>>({})
    const [saving, setSaving] = useState(false)

    useEffect(() => {
        loadProducts()
    }, [])

    async function loadProducts() {
        setLoading(true)
        const data = await getProducts()
        setProducts(data)
        setLoading(false)
    }

    const handleSave = async () => {
        setSaving(true)
        try {
            if (isEditing && currentProduct.id) {
                // Update
                const res = await updateProduct(currentProduct.id, currentProduct)
                if (res.success) {
                    setIsDialogOpen(false)
                    loadProducts()
                }
            } else {
                // Create
                // Ensure required fields
                if (!currentProduct.name || !currentProduct.price) {
                    alert("Name and Price are required")
                    setSaving(false)
                    return
                }
                const newProduct = {
                    ...currentProduct,
                    category: currentProduct.category || 'Coffee',
                    is_available: true,
                    is_veg: currentProduct.is_veg !== undefined ? currentProduct.is_veg : true
                } as any // Simplified for demo

                const res = await createProduct(newProduct)
                if (res.success) {
                    setIsDialogOpen(false)
                    loadProducts()
                }
            }
        } catch (error) {
            console.error("Save failed", error)
        } finally {
            setSaving(false)
        }
    }

    const handleDelete = async (id: string) => {
        if (confirm("Are you sure you want to delete this product?")) {
            await deleteProduct(id)
            loadProducts()
        }
    }

    const openCreateDialog = () => {
        setIsEditing(false)
        setCurrentProduct({})
        setIsDialogOpen(true)
    }

    const openEditDialog = (product: Product) => {
        setIsEditing(true)
        setCurrentProduct(product)
        setIsDialogOpen(true)
    }

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Menu Management</h1>
                <Button onClick={openCreateDialog}>
                    <Plus className="mr-2 h-4 w-4" /> Add Product
                </Button>
            </div>

            <div className="bg-card border rounded-lg p-4 mb-6">
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search products..."
                        className="pl-8 max-w-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : (
                <div className="border rounded-md bg-card">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[80px]">Image</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredProducts.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell>
                                        <div className="h-10 w-10 bg-muted rounded overflow-hidden">
                                            {product.image_url && <img src={product.image_url} alt={product.name} className="h-full w-full object-cover" />}
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-medium">{product.name}</TableCell>
                                    <TableCell>{product.category}</TableCell>
                                    <TableCell>₹{product.price}</TableCell>
                                    <TableCell>
                                        <span className={`px-2 py-1 rounded-full text-xs ${product.is_available ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                                            {product.is_available ? "Active" : "Unavailable"}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" onClick={() => openEditDialog(product)}>
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete(product.id)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}

            {/* Create/Edit Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{isEditing ? "Edit Product" : "Add New Product"}</DialogTitle>
                        <DialogDescription>Fill in the details below.</DialogDescription>
                    </DialogHeader>

                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Name</Label>
                            <Input
                                id="name"
                                value={currentProduct.name || ""}
                                onChange={e => setCurrentProduct({ ...currentProduct, name: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="price">Price (₹)</Label>
                                <Input
                                    id="price"
                                    type="number"
                                    value={currentProduct.price || ""}
                                    onChange={e => setCurrentProduct({ ...currentProduct, price: parseFloat(e.target.value) })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="category">Category</Label>
                                <select
                                    id="category"
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    value={currentProduct.category || "Coffee"}
                                    onChange={e => setCurrentProduct({ ...currentProduct, category: e.target.value as any })}
                                >
                                    <option value="Coffee">Coffee</option>
                                    <option value="Cold Drinks">Cold Drinks</option>
                                    <option value="Fast Food">Fast Food</option>
                                    <option value="Combos">Combos</option>
                                    <option value="Desserts">Desserts</option>
                                </select>
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="desc">Description</Label>
                            <Textarea
                                id="desc"
                                value={currentProduct.description || ""}
                                onChange={e => setCurrentProduct({ ...currentProduct, description: e.target.value })}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="image">Image URL</Label>
                            <Input
                                id="image"
                                placeholder="http://..."
                                value={currentProduct.image_url || ""}
                                onChange={e => setCurrentProduct({ ...currentProduct, image_url: e.target.value })}
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="veg"
                                checked={currentProduct.is_veg !== false}
                                onChange={e => setCurrentProduct({ ...currentProduct, is_veg: e.target.checked })}
                            />
                            <Label htmlFor="veg">Vegetarian</Label>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                        <Button onClick={handleSave} disabled={saving}>
                            {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}
