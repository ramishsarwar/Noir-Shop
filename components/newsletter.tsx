"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubmitted(true)
      setEmail("")
    }
  }

  return (
    <section className="py-20 lg:py-28 bg-foreground text-background">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl font-normal tracking-[-0.02em] mb-3">
          Join the NOIR Community
        </h2>
        <p className="text-background/60 mb-8 text-sm leading-relaxed">
          Subscribe to receive early access to new collections, exclusive offers, and curated style guides.
        </p>

        {isSubmitted ? (
          <div className="py-4">
            <p className="text-background/80 text-sm">
              Thank you for subscribing. We will be in touch soon.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-12 bg-transparent border-background/20 text-background placeholder:text-background/40 flex-1"
            />
            <Button type="submit" variant="secondary" className="h-12 px-6">
              Subscribe
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
        )}
        
        <p className="text-xs text-background/40 mt-6">
          By subscribing, you agree to our Privacy Policy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  )
}
