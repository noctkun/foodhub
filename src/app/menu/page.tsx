'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import MenuDisplay from '@/components/customer/MenuDisplay'
import Cart from '@/components/customer/Cart'
import { CartItem, MenuItem } from '@/types'
import { createClient } from '@/lib/supabase-client'
import toast from 'react-hot-toast'

export default function MenuPage() {
  const { user, profile, loading } = useAuth()
  const router = useRouter()
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const supabase = createClient()

  useEffect(() => {
    if (!loading && (!user || !profile || profile.role !== 'customer')) {
      router.push('/')
    }
  }, [user, profile, loading, router])

  const addToCart = (item: MenuItem, quantity: number) => {
    setCartItems(prev => {
      const existingItem = prev.find(cartItem => cartItem.menu_item.id === item.id)
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.menu_item.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + quantity }
            : cartItem
        )
      } else {
        return [...prev, { menu_item: item, quantity }]
      }
    })
    toast.success(`₹{quantity}x ₹{item.name} added to cart!`)
  }

  const updateQuantity = (itemId: string, quantity: number) => {
    setCartItems(prev =>
      prev.map(item =>
        item.menu_item.id === itemId
          ? { ...item, quantity }
          : item
      )
    )
  }

  const removeItem = (itemId: string) => {
    setCartItems(prev => prev.filter(item => item.menu_item.id !== itemId))
  }

  const clearCart = () => {
    setCartItems([])
  }

  const handleCheckout = async (note: string) => {
    if (!user || !profile) return

    try {
      // Get restaurant ID (assuming single restaurant for now)
      const { data: restaurant, error: restaurantError } = await supabase
        .from('restaurants')
        .select('id')
        .single()

      if (restaurantError) throw restaurantError

      // Calculate total
      const total = cartItems.reduce((sum, item) => sum + (item.menu_item.price * item.quantity), 0)

      // Create order
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          customer_id: user.id,
          restaurant_id: restaurant.id,
          total_amount: total,
          note: note || null,
        })
        .select()
        .single()

      if (orderError) throw orderError

      // Create order items
      const orderItems = cartItems.map(item => ({
        order_id: order.id,
        menu_item_id: item.menu_item.id,
        quantity: item.quantity,
        price: item.menu_item.price,
      }))

      const { error: orderItemsError } = await supabase
        .from('order_items')
        .insert(orderItems)

      if (orderItemsError) throw orderItemsError

      toast.success(`Order placed successfully! Token: #₹{order.token_number}`)
      clearCart()
    } catch (error: unknown) {
      console.error('Error placing order:', error)
      const errorMessage = error instanceof Error ? error.message : 'Failed to place order'
      toast.error(errorMessage)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    )
  }

  if (!user || !profile || profile.role !== 'customer') {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <MenuDisplay 
        onAddToCart={addToCart}
      />
      <Cart
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
        onCheckout={handleCheckout}
      />
    </div>
  )
}
