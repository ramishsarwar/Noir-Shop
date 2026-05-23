"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const categories = [
  {
    name: "Clothing",
    description: "Tailored pieces for every occasion",
    href: "/clothing",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Watches",
    description: "Precision timepieces",
    href: "/watches",
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Bags",
    description: "Handcrafted leather goods",
    href: "/bags",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop",
  },
]

export function Categories() {
  return (
    <section id="collections" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-2xl font-normal tracking-[-0.02em] mb-2">
            Shop by Category
          </h2>
          <p className="text-muted-foreground">
            Explore our carefully curated collections
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative aspect-[3/4] overflow-hidden bg-secondary"
            >
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="text-lg font-medium text-white mb-1">{category.name}</h3>
                    <p className="text-sm text-white/70">{category.description}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-white opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
