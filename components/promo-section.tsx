"use client"

import { Check } from "lucide-react"

const features = [
  "Premium materials sourced globally",
  "Expert craftsmanship",
  "Timeless design philosophy",
  "Sustainable practices",
]

export function PromoSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative aspect-[4/3] bg-secondary overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop"
              alt="Our workshop and craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-4">
              About Us
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal leading-tight mb-6 tracking-[-0.02em]">
              Crafted with Purpose, Built to Last
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Since 2015, we have been committed to offering exceptional quality pieces that transcend fleeting trends. Our collections are designed for those who value substance over spectacle, craftsmanship over mass production.
            </p>
            
            <ul className="space-y-3 mb-10">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm">
                  <Check className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="flex gap-12 pt-8 border-t border-border">
              <div>
                <p className="text-3xl font-normal mb-1">50+</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Partner Brands</p>
              </div>
              <div>
                <p className="text-3xl font-normal mb-1">25K+</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Happy Customers</p>
              </div>
              <div>
                <p className="text-3xl font-normal mb-1">8</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
