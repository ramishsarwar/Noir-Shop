"use client"

import { useState } from "react"
import { Heart, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { products } from "@/lib/products"

export function FeaturedProducts() {
  const [wishlist, setWishlist] = useState<number[]>([])

  const toggleWishlist = (id: number) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }
  return (
    <section id="shop" className="py-20 lg:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-2xl font-normal tracking-[-0.02em] mb-2">
              Featured Products
            </h2>
            <p className="text-muted-foreground">
              Handpicked selections from our latest collection
            </p>
          </div>
          <Button variant="outline" className="w-fit">
            View All Products
          </Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {products.map((product) => (
            <div key={product.id} className="group">
              <div className="relative aspect-[3/4] overflow-hidden bg-secondary mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* New badge */}
                {product.isNew && (
                  <span className="absolute top-3 left-3 text-[10px] font-medium uppercase tracking-wider bg-foreground text-background px-2 py-1">
                    New
                  </span>
                )}

                {/* Wishlist button */}
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    "absolute top-3 right-3 h-9 w-9 bg-background/90 hover:bg-background rounded-full opacity-0 group-hover:opacity-100 transition-opacity",
                    wishlist.includes(product.id) && "opacity-100"
                  )}
                  onClick={() => toggleWishlist(product.id)}
                >
                  <Heart
                    className={cn(
                      "h-4 w-4 transition-all",
                      wishlist.includes(product.id) && "fill-current"
                    )}
                  />
                  <span className="sr-only">Add to wishlist</span>
                </Button>

                {/* Quick add button */}
                <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <Button className="w-full h-10 text-sm">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Add to Bag
                  </Button>
                </div>
              </div>

              {/* Product info */}
              <div>
                <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                  {product.category}
                </p>
                <h3 className="text-sm font-medium mb-1.5 group-hover:underline underline-offset-4">
                  {product.name}
                </h3>
                <span className="text-sm">${product.price.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
