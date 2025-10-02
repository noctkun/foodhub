'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase-client'
import { MenuItem, Category } from '@/types'
import { PlusIcon, MinusIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'

interface MenuDisplayProps {
  onAddToCart: (item: MenuItem, quantity: number) => void
}

export default function MenuDisplay({ onAddToCart }: MenuDisplayProps) {
  const [categories, setCategories] = useState<Category[]>([])
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({})
  const supabase = createClient()

  useEffect(() => {
    fetchCategories()
    fetchMenuItems()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name')

      if (error) throw error
      setCategories(data || [])
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const fetchMenuItems = async () => {
    try {
      const { data, error } = await supabase
        .from('menu_items')
        .select(`
          *,
          category:categories(*)
        `)
        .eq('is_available', true)
        .order('name')

      if (error) throw error
      setMenuItems(data || [])
    } catch (error) {
      console.error('Error fetching menu items:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredItems = selectedCategory
    ? menuItems.filter(item => item.category_id === selectedCategory)
    : menuItems

  const getQuantity = (itemId: string) => {
    return quantities[itemId] || 0
  }

  const updateQuantity = (itemId: string, quantity: number) => {
    setQuantities(prev => ({
      ...prev,
      [itemId]: Math.max(0, quantity)
    }))
  }

  const handleAddToCart = (item: MenuItem) => {
    const quantity = getQuantity(item.id)
    if (quantity > 0) {
      onAddToCart(item, quantity)
      setQuantities(prev => ({
        ...prev,
        [item.id]: 0
      }))
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Category Filter */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === null
                ? 'bg-orange-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Items
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category.id
                  ? 'bg-orange-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            {item.image_url && (
              <div className="aspect-w-16 aspect-h-9">
                <Image
                  src={item.image_url}
                  alt={item.name}
                  width={400}
                  height={225}
                  className="w-full h-48 object-cover"
                />
              </div>
            )}
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {item.name}
              </h3>
              {item.description && (
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {item.description}
                </p>
              )}
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-orange-600">
                  ₹{item.price.toFixed(2)}
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => updateQuantity(item.id, getQuantity(item.id) - 1)}
                    className="p-1 rounded-full bg-gray-100 hover:bg-gray-200"
                    disabled={getQuantity(item.id) === 0}
                  >
                    <MinusIcon className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-medium">
                    {getQuantity(item.id)}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, getQuantity(item.id) + 1)}
                    className="p-1 rounded-full bg-gray-100 hover:bg-gray-200"
                  >
                    <PlusIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <button
                onClick={() => handleAddToCart(item)}
                disabled={getQuantity(item.id) === 0}
                className="w-full mt-4 bg-orange-600 text-white py-2 px-4 rounded-md hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No items available in this category.</p>
        </div>
      )}
    </div>
  )
}
