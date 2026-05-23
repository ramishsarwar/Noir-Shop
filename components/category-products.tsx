"use client"

import { useState } from "react"
import { Heart, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { products } from "@/lib/products"

export function CategoryProducts({ category }: { category: string }) {
  const [wishlist, setWishlist] = useState<number[]>([])

  const toggleWishlist = (id: number) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const list = products.filter((p) => p.category === category)

  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {list.map((product) => (
            <div key={product.id} className="group">
              <div className="relative aspect-[3/4] overflow-hidden bg-secondary mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {product.isNew && (
                  <span className="absolute top-3 left-3 text-[10px] font-medium uppercase tracking-wider bg-foreground text-background px-2 py-1">
                    New
                  </span>
                )}

                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    "absolute top-3 right-3 h-9 w-9 bg-background/90 hover:bg-background rounded-full opacity-0 group-hover:opacity-100 transition-opacity",
                    wishlist.includes(product.id) && "opacity-100"
                  )}
                  onClick={() => toggleWishlist(product.id)}
                >
                  <Heart className={cn("h-4 w-4 transition-all", wishlist.includes(product.id) && "fill-current")} />
                  <span className="sr-only">Add to wishlist</span>
                </Button>

                <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <Button className="w-full h-10 text-sm">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Add to Bag
                  </Button>
                </div>
              </div>

              <div>
                <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">{product.category}</p>
                <h3 className="text-sm font-medium mb-1.5 group-hover:underline underline-offset-4">{product.name}</h3>
                <span className="text-sm">${product.price.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
