'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Trash2 } from 'lucide-react'

interface Order {
  id: string
  customer_name: string
  customer_email: string
  customer_phone: string
  customer_address: string
  total_amount: number
  status: string
  items: unknown
  created_at: string
}

interface OrdersTableProps {
  onDataChange: () => void
}

export function OrdersTable({ onDataChange }: OrdersTableProps) {
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState<string | null>(null)

  useEffect(() => {
    console.log('[v0] Orders table mounted, fetching orders...')
    fetchOrders()
  }, [onDataChange])

  const fetchOrders = async () => {
    try {
      setIsLoading(true)
      setError('')
      const supabase = createClient()

      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('[v0] Supabase error:', error.message, error.details)
        throw error
      }

      console.log('[v0] Orders loaded:', data?.length || 0)
      setOrders(data || [])
    } catch (err) {
      console.error('[v0] Error fetching orders:', err)
      setError('Failed to load orders')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteOrder = async (orderId: string) => {
    if (!confirm('Are you sure you want to delete this order? This action cannot be undone.')) {
      return
    }

    try {
      setDeletingId(orderId)
      const supabase = createClient()

      const { error } = await supabase
        .from('orders')
        .delete()
        .eq('id', orderId)

      if (error) throw error

      setOrders(orders.filter(o => o.id !== orderId))
      onDataChange()
    } catch (err) {
      console.error('[v0] Error deleting order:', err)
      alert('Failed to delete order')
    } finally {
      setDeletingId(null)
    }
  }

  if (isLoading) {
    return <div className="text-center text-muted-foreground">Loading orders...</div>
  }

  if (error) {
    return <div className="rounded-lg bg-destructive/10 p-4 text-destructive">{error}</div>
  }

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted">
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Customer</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Email</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Phone</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Total</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Date</th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-muted-foreground">
                  No orders found
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">{order.customer_name}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{order.customer_email}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{order.customer_phone}</td>
                  <td className="px-6 py-4 text-sm font-medium">৳{Number(order.total_amount).toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      order.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {new Date(order.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDeleteOrder(order.id)}
                      disabled={deletingId === order.id}
                      className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">Delete order</span>
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="border-t border-border bg-muted/50 px-6 py-3 text-sm text-muted-foreground">
        Total orders: {orders.length}
      </div>
    </Card>
  )
}
