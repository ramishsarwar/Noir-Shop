"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1 max-w-lg">
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-6">
              SS/25 Collection
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.1] tracking-[-0.02em] mb-6 text-balance">
              Refined Essentials for Modern Living
            </h1>
            <p className="text-muted-foreground text-base leading-relaxed mb-10">
              Discover our curated selection of premium clothing, timepieces, and leather goods. Each piece crafted with precision and designed to last.
            </p>
            <div className="flex items-center gap-4">
              <Button size="lg" className="h-12 px-8">
                Explore Collection
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" className="h-12 px-8">
                Our Story
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <div className="relative aspect-[4/5] bg-secondary overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1507680434567-5739c80be1ac?q=80&w=1200&auto=format&fit=crop"
                alt="Model wearing tailored coat with leather accessories"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
