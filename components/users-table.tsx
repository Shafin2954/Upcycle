'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Trash2 } from 'lucide-react'

interface User {
  id: string
  full_name: string | null
  phone: string | null
  address: string | null
  created_at: string
}

interface UsersTableProps {
  onDataChange: () => void
}

export function UsersTable({ onDataChange }: UsersTableProps) {
  const [users, setUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState<string | null>(null)

  useEffect(() => {
    console.log('[v0] Users table mounted, fetching users...')
    fetchUsers()
  }, [onDataChange])

  const fetchUsers = async () => {
    try {
      setIsLoading(true)
      setError('')
      const supabase = createClient()

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('[v0] Supabase error:', error.message, error.details)
        throw error
      }

      console.log('[v0] Users loaded:', data?.length || 0)
      setUsers(data || [])
    } catch (err) {
      console.error('[v0] Error fetching users:', err)
      setError('Failed to load users')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      return
    }

    try {
      setDeletingId(userId)
      const supabase = createClient()

      const { error } = await supabase
        .from('profiles')
        .delete()
        .eq('id', userId)

      if (error) throw error

      setUsers(users.filter(u => u.id !== userId))
      onDataChange()
    } catch (err) {
      console.error('[v0] Error deleting user:', err)
      alert('Failed to delete user')
    } finally {
      setDeletingId(null)
    }
  }

  if (isLoading) {
    return <div className="text-center text-muted-foreground">Loading users...</div>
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
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Phone</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Address</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Joined</th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
                  No users found
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 text-sm">{user.full_name || '-'}</td>
                  <td className="px-6 py-4 text-sm">{user.phone || '-'}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground line-clamp-2">{user.address || '-'}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {new Date(user.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDeleteUser(user.id)}
                      disabled={deletingId === user.id}
                      className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">Delete user</span>
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="border-t border-border bg-muted/50 px-6 py-3 text-sm text-muted-foreground">
        Total users: {users.length}
      </div>
    </Card>
  )
}
