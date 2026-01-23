import { Hero } from "@/components/hero"
import { ProductGrid } from "@/components/product-grid"
import { EcoPackaging } from "@/components/eco-packaging"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main>
      <Hero />
      
      <section id="products" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground sm:text-4xl">Our Products</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            From fresh surplus to dehydrated powders and organic compost - 
            every product helps reduce food waste and supports sustainable living.
          </p>
        </div>
        
        <ProductGrid />
      </section>

      <EcoPackaging />

      <Footer />
    </main>
  )
}
