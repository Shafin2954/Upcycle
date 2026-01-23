'use client'

import { useState } from 'react'
import { AdminLogin } from '@/components/admin-login'
import { UsersTable } from '@/components/users-table'
import { OrdersTable } from '@/components/orders-table'

import { useRouter } from 'next/navigation'

export default function DashboardPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleAuthSuccess = () => {
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    router.push('/')
  }

  const handleDataChange = () => {
    setRefreshTrigger(prev => prev + 1)
  }

  if (!isAuthenticated) {
    return <AdminLogin onAuthSuccess={handleAuthSuccess} />
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
            <button
              onClick={handleLogout}
              className="rounded-lg bg-destructive px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-destructive/90"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Users Section */}
          <div>
            <h2 className="mb-4 text-2xl font-bold text-foreground">Users</h2>
            <UsersTable key={`users-${refreshTrigger}`} onDataChange={handleDataChange} />
          </div>

          {/* Orders Section */}
          <div>
            <h2 className="mb-4 text-2xl font-bold text-foreground">Orders</h2>
            <OrdersTable key={`orders-${refreshTrigger}`} onDataChange={handleDataChange} />
          </div>
        </div>
      </main>
    </div>
  )
}
