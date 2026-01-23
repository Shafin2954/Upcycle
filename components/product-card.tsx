"use client"

import Image from "next/image"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useCart, type Product } from "@/lib/cart-context"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, setIsCartOpen } = useCart()

  const handleAddToCart = () => {
    addToCart(product)
    setIsCartOpen(true)
  }

  return (
    <Card className="group flex flex-col gap-0 overflow-hidden p-0 transition-all hover:shadow-lg">
      <div className="relative aspect-[4/3] w-full flex-shrink-0 overflow-hidden">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute right-2 top-2">
          <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
            {product.category}
          </span>
        </div>
      </div>
      <CardContent className="p-4">
        <h3 className="mb-1 text-lg font-semibold text-card-foreground">{product.name}</h3>
        <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-bold text-secondary">৳{product.price}</span>
            <span className="ml-1 text-sm text-muted-foreground">/ {product.unit}</span>
          </div>
          <Button size="sm" onClick={handleAddToCart} className="gap-1">
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
