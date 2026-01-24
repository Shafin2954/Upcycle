"use client"

import React from "react"
import { useState, useEffect } from "react"
import { X, CheckCircle, Loader2, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useCart } from "@/lib/cart-context"
import { createClient } from "@/lib/supabase/client"
import type { User } from "@supabase/supabase-js"

interface OrderFormProps {
  onClose: () => void
}

interface UserProfile {
  full_name: string
  phone: string
  address: string
}

export function OrderForm({ onClose }: OrderFormProps) {
  const { items, totalPrice, clearCart, setIsCartOpen } = useCart()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [useProfileAddress, setUseProfileAddress] = useState(true)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    notes: "",
  })

  useEffect(() => {
    const supabase = createClient()
    
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
      if (user) {
        // Fetch profile
        supabase
          .from("profiles")
          .select("full_name, phone, address")
          .eq("id", user.id)
          .single()
          .then(({ data }) => {
            if (data) {
              setUserProfile(data)
              setFormData({
                name: data.full_name || "",
                email: user.email || "",
                phone: data.phone || "",
                address: data.address || "",
                notes: "",
              })
            } else {
              setFormData((prev) => ({
                ...prev,
                email: user.email || "",
              }))
            }
          })
      }
    })
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const supabase = createClient()
      
      const orderData = {
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.phone,
        customer_address: useProfileAddress && userProfile?.address ? userProfile.address : formData.address,
        notes: formData.notes || null,
        items: items.map((item) => ({
          id: item.id,
          name: item.name,
          image: item.image,
          quantity: item.quantity,
          price: item.price,
          total: item.price * item.quantity,
        })),
        total_amount: totalPrice,
        status: "pending",
      }

      const { error } = await supabase.from("orders").insert([orderData])

      if (error) {
        console.error("[v0] Order submission error:", error)
        alert("Failed to place order. Please try again.")
        setIsSubmitting(false)
        return
      }

      setIsSubmitting(false)
      setIsSuccess(true)
    } catch (err) {
      console.error("[v0] Order submission error:", err)
      alert("Failed to place order. Please try again.")
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    if (isSuccess) {
      clearCart()
      setIsCartOpen(false)
    }
    onClose()
  }

  const handleToggleAddress = () => {
    if (useProfileAddress && userProfile) {
      // Switching to custom address
      setUseProfileAddress(false)
      setFormData((prev) => ({ ...prev, address: "" }))
    } else {
      // Switching back to profile address
      setUseProfileAddress(true)
      setFormData((prev) => ({ ...prev, address: userProfile?.address || "" }))
    }
  }

  if (isSuccess) {
    return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
        <div className="w-full max-w-md rounded-lg bg-card p-6 text-center shadow-xl">
          <CheckCircle className="mx-auto mb-4 h-16 w-16 text-primary" />
          <h2 className="mb-2 text-2xl font-bold text-card-foreground">Order Placed!</h2>
          <p className="mb-6 text-muted-foreground">
            Thank you for your order! We will contact you shortly to confirm your order details.
          </p>
          <Button onClick={handleClose} className="w-full">
            Continue Shopping
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
      <div className="w-full max-w-md rounded-lg bg-card shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-border p-4 sticky top-0 bg-card">
          <h2 className="text-lg font-semibold text-card-foreground">Complete Your Order</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-4">
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Your full name"
              />
            </div>

            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your@email.com"
              />
            </div>

            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+880 1XXX-XXXXXX"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <Label htmlFor="address">Delivery Address *</Label>
                {user && userProfile?.address && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-auto py-1 px-2 text-xs text-secondary hover:bg-secondary hover:text-white"
                    onClick={handleToggleAddress}
                  >
                    <MapPin className="mr-1 h-3 w-3" />
                    {useProfileAddress ? "Use different address" : "Use saved address"}
                  </Button>
                )}
              </div>
              
              {user && userProfile?.address && useProfileAddress ? (
                <div className="rounded-lg border border-primary/30 bg-primary/5 p-3">
                  <p className="text-sm text-foreground">{userProfile.address}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    This is your saved delivery address
                  </p>
                </div>
              ) : (
                <Textarea
                  id="address"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Full delivery address"
                  rows={3}
                />
              )}
            </div>

            <div>
              <Label htmlFor="notes">Order Notes (Optional)</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Any special instructions..."
                rows={2}
              />
            </div>

            <div className="rounded-lg bg-muted p-3">
              <div className="flex justify-between text-sm">
                <span>Items:</span>
                <span>{items.length}</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span>Total:</span>
                <span className="text-secondary">৳{totalPrice}</span>
              </div>
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Placing Order...
                </>
              ) : (
                "Confirm Order"
              )}
            </Button>
            
            {!user && (
              <p className="text-center text-xs text-muted-foreground">
                <a href="/auth/sign-up" className="text-secondary hover:underline">
                  Create an account
                </a>{" "}
                to save your details for faster checkout next time
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
