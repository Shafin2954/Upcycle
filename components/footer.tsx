import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-primary bg-primary">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white">
                <Image
                  src="/logo.png"
                  alt="Upcycle Khaddo Logo"
                  width={40}
                  height={40}
                  className="h-8 w-auto"
                />
              </div>
              <span className="text-xl font-bold text-white">Upcycle Khaddo</span>
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              Bangladesh&apos;s first B2B agri-food circular economy startup. 
              Turning wholesale market surplus into value-added products.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-white/80 hover:text-secondary transition-colors">
                  Shop Products
                </Link>
              </li>
              <li>
                <a href="https://v0-upcycle.vercel.app/" className="text-sm text-white/80 hover:text-secondary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="https://v0-upcycle.vercel.app/#sdg" className="text-sm text-white/80 hover:text-secondary transition-colors">
                  Our SDG Impact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-semibold text-white">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-white/80">
                <Mail className="h-4 w-4 text-secondary" />
                hello@upcyclekhaddo.com
              </li>
              <li className="flex items-center gap-2 text-sm text-white/80">
                <Phone className="h-4 w-4 text-secondary" />
                +880 1XXX-XXXXXX
              </li>
              <li className="flex items-start gap-2 text-sm text-white/80">
                <MapPin className="h-4 w-4 shrink-0 text-secondary mt-0.5" />
                Near Karwan Bazar, Dhaka, Bangladesh
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/20 pt-8 text-center">
          <p className="text-sm text-white/70">
            &copy; {new Date().getFullYear()} Upcycle Khaddo. All rights reserved. | Hult Prize 2026 - University of Dhaka
          </p>
        </div>
      </div>
    </footer>
  )
}
