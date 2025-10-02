'use client'

import { useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import DeliveryOrders from '@/components/delivery/DeliveryOrders'

export default function DeliveryPage() {
  const { user, profile, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && (!user || !profile || profile.role !== 'delivery')) {
      router.push('/')
    }
  }, [user, profile, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    )
  }

  if (!user || !profile || profile.role !== 'delivery') {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <DeliveryOrders />
    </div>
  )
}
