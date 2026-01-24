'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft, Package, Calendar, MapPin, DollarSign } from 'lucide-react'
import { products } from '@/lib/products'
import type { User as SupabaseUser } from '@supabase/supabase-js'

interface OrderItem {
  id?: string
  name: string
  image?: string
  quantity: number
  price: number
  total: number
}

interface Order {
  id: string
  customer_name: string
  customer_email: string
  customer_phone: string
  customer_address: string
  items: OrderItem[]
  total_amount: number
  status: string
  created_at: string
}

// Get product image - use stored image first, then fallback to products lookup
const getProductImage = (item: OrderItem): string => {
  // First check if image is stored in the order
  if (item.image) {
    return item.image
  }
  
  // Fallback: try ID match
  if (item.id) {
    const product = products.find(p => p.id === item.id)
    if (product?.image) {
      return product.image
    }
  }
  
  // Fallback: try name match
  const exactMatch = products.find(p => p.name === item.name)
  if (exactMatch?.image) {
    return exactMatch.image
  }
  
  // Default fallback
  return '/products/0.png'
}

export default function MyOrdersPage() {
  const router = useRouter()
  const [user, setUser] = useState<SupabaseUser | null>(null)
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const supabase = createClient()
    
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        router.push('/auth/login')
        return
      }
      
      setUser(user)
      fetchOrders(user.email)
    })
  }, [router])

  const fetchOrders = async (email: string | undefined) => {
    if (!email) return
    
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('customer_email', email)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('[v0] Fetch orders error:', error)
        setError('Failed to load orders')
        return
      }

      setOrders(data || [])
    } catch (err) {
      console.error('[v0] Fetch orders error:', err)
      setError('Failed to load orders')
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-muted-foreground">Loading your orders...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Button variant="outline" size="sm" asChild className="mb-4 gap-2 bg-transparent">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
                Back to Shop
              </Link>
            </Button>
            <h1 className="text-3xl font-bold text-foreground">My Orders</h1>
            <p className="mt-2 text-muted-foreground">Track your orders from Upcycle Khaddo</p>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-destructive/10 p-4 text-destructive">
            {error}
          </div>
        )}

        {orders.length === 0 ? (
          <Card className="text-center p-12">
            <Package className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">No orders yet</h2>
            <p className="text-muted-foreground mb-6">You haven&apos;t placed any orders yet. Let&apos;s change that!</p>
            <Button asChild>
              <Link href="/">Start Shopping</Link>
            </Button>
          </Card>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <Card key={order.id} className="p-6">
                {/* Order Header */}
                <div className="mb-6 grid grid-cols-1 gap-4 border-b border-border pb-6 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Order ID</p>
                    <p className="font-mono text-sm text-foreground">{order.id.slice(0, 8)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Date</p>
                    <p className="flex items-center gap-2 text-foreground">
                      <Calendar className="h-4 w-4" />
                      {new Date(order.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <div className="mt-1 inline-flex rounded-full bg-primary/10 px-3 py-1">
                      <p className="text-sm font-medium text-primary capitalize">{order.status}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total</p>
                    <p className="flex items-center gap-2 text-lg font-bold text-foreground">
                      <DollarSign className="h-4 w-4" />
                      ৳{order.total_amount.toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Items */}
                <div className="mb-6">
                  <h3 className="mb-4 font-semibold text-foreground">Items</h3>
                  <div className="space-y-3">
                    {order.items.map((item: OrderItem, idx: number) => (
                      <div key={idx} className="flex items-center justify-between gap-4 rounded-lg bg-muted/30 p-3">
                        <div className="flex items-center gap-3">
                          <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-md bg-muted">
                            <img
                              src={getProductImage(item) || "/placeholder.svg"}
                              alt={item.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-foreground">{item.name}</p>
                            <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                          </div>
                        </div>
                        <span className="text-sm font-medium text-foreground">৳{item.total.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="rounded-lg bg-muted/50 p-4">
                  <p className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
                    <MapPin className="h-4 w-4" />
                    Delivery Address
                  </p>
                  <p className="text-sm text-muted-foreground">{order.customer_address}</p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
