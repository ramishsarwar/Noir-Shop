import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CategoryProducts } from "@/components/category-products"

export default function ClothingPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="pt-28 pb-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-semibold mb-3">Clothing</h1>
          <p className="text-muted-foreground">Timeless tailoring and seasonal essentials.</p>
        </div>
      </section>

      <CategoryProducts category="Clothing" />

      <Footer />
    </main>
  )
}
