"use client"

import { Leaf, Package, Recycle } from "lucide-react"

const packagingOptions = [
  {
    name: "Molded Fiber Trays",
    bestFor: "Cut vegetables, dried cubes, fruit leather",
    material: "Sugarcane bagasse, recycled paper pulp",
  },
  {
    name: "Paperboard Cartons",
    bestFor: "Dehydrated powders, dried fruits",
    material: "Kraft paperboard",
  },
  {
    name: "Kraft Paper Bags",
    bestFor: "Fresh-cut vegetables, B2B deliveries",
    material: "Virgin or recycled kraft paper",
  },
  {
    name: "Cellulose Films",
    bestFor: "Powders, dried cubes, fruit leathers",
    material: "Wood pulp-based cellulose",
  },
  {
    name: "Woven Jute Bags",
    bestFor: "Compost products, bulk deliveries",
    material: "Natural jute fiber",
  },
  {
    name: "Paper-Based Laminates",
    bestFor: "Retail-ready dried products",
    material: "Multi-layer paper + bio-coatings",
  },
]

export function EcoPackaging() {
  return (
    <section className="bg-primary/5 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Leaf className="h-4 w-4" />
            Sustainability First
          </div>
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
            Eco-Friendly Packaging
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            We use 100% sustainable, biodegradable packaging materials to minimize environmental impact.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {packagingOptions.map((item) => (
            <div
              key={item.name}
              className="flex items-start gap-4 rounded-lg border border-border bg-card p-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Package className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-card-foreground">{item.name}</h3>
                <p className="text-sm text-muted-foreground">{item.bestFor}</p>
                <p className="mt-1 text-xs text-primary">{item.material}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Recycle className="h-4 w-4 text-primary" />
          <span>All packaging is compostable or recyclable</span>
        </div>
      </div>
    </section>
  )
}
