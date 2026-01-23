import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Leaf, Recycle, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary py-16 sm:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(206,100,58,0.15),transparent_50%)]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 items-center lg:grid-cols-2">
          {/* Left Content */}
          <div className="relative z-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-primary-foreground">
              <Recycle className="h-4 w-4" />
              Bangladesh&apos;s First Circular Food Economy
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl text-balance">
              Turn Food Waste Into Value
            </h1>
            <p className="mb-8 text-lg text-primary-foreground/90 sm:text-xl leading-relaxed">
              We rescue surplus produce from wholesale markets and transform them into premium food products. 
              Join the sustainable food revolution with Upcycle Khaddo.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" variant="secondary" className="gap-2" asChild>
                <a href="#products">
                  Shop Now <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent" asChild>
                <a href="https://v0-upcycle.vercel.app/">Learn More</a>
              </Button>
            </div>
          </div>

          {/* Right - Product Image */}
          <div className="relative z-10 flex justify-center">
            
              <img
                src="/products/0.png"
                alt="Fresh vegetables in sustainable packaging"
                className="h-auto w-full"
              />
            
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:mt-16 sm:grid-cols-4 sm:gap-8">
          {[
            { icon: Leaf, value: "50,000+", label: "Tons Saved Yearly" },
            { icon: Recycle, value: "3-Tier", label: "Grading System" },
            { icon: Heart, value: "SDG", label: "Aligned Mission" },
            { icon: ArrowRight, value: "2026", label: "Pilot Launch" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-lg bg-white/10 p-4 text-center backdrop-blur-sm">
              <stat.icon className="mx-auto mb-2 h-6 w-6 text-secondary" />
              <div className="text-2xl font-bold text-primary-foreground">{stat.value}</div>
              <div className="text-sm text-primary-foreground/80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
