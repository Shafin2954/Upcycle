"use client"

import { useState } from "react"
import { ProductCard } from "./product-card"
import { products, grades } from "@/lib/products"
import { Button } from "@/components/ui/button"
import { Filter } from "lucide-react"

export function ProductGrid() {
  const [selectedGrade, setSelectedGrade] = useState("All")

  const filteredProducts = products.filter((product) => {
    return selectedGrade === "All" || product.grade === selectedGrade
  })

  return (
    <div>
      {/* Grade Filter */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="h-5 w-5 text-primary" />
          <span className="font-medium text-foreground">Filter by Grade</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {grades.map((grade) => (
            <Button
              key={grade}
              variant={selectedGrade === grade ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedGrade(grade)}
              className={
                selectedGrade === grade
                  ? ""
                  : "hover:bg-primary/10 hover:text-primary"
              }
            >
              {grade === "A" && "Grade A - Fresh Surplus"}
              {grade === "B" && "Grade B - Value Added"}
              {grade === "C" && "Grade C - Compost"}
              {grade === "All" && "All Grades"}
            </Button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-lg text-muted-foreground">No products found matching your filters.</p>
        </div>
      )}
    </div>
  )
}
