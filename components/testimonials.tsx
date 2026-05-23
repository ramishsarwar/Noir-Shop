"use client"

import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    content: "The quality and attention to detail exceeded my expectations. These are investment pieces that truly last.",
    author: "Sarah Mitchell",
    role: "Creative Director, London",
    rating: 5,
  },
  {
    id: 2,
    content: "Exceptional curation. Every piece I have purchased has become a staple in my wardrobe. Highly recommended.",
    author: "James Chen",
    role: "Architect, New York",
    rating: 5,
  },
  {
    id: 3,
    content: "The Swiss watch I purchased is stunning. Impeccable customer service and beautiful packaging.",
    author: "Emma Thompson",
    role: "Brand Consultant, Paris",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-normal tracking-[-0.02em] mb-2">
            Client Testimonials
          </h2>
          <p className="text-muted-foreground">
            Trusted by discerning customers worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-background p-8 border border-border"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-foreground text-foreground" />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-6 text-muted-foreground">
                {`"${testimonial.content}"`}
              </p>
              <div>
                <p className="font-medium text-sm">{testimonial.author}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
