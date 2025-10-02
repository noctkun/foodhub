'use client'

import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase-client'
import { Restaurant } from '@/types'
import { ClockIcon, TruckIcon, CheckCircleIcon } from '@heroicons/react/24/outline'

export default function HomePage() {
  const { user, profile, loading } = useAuth()
  const router = useRouter()
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null)
  const [restaurantLoading, setRestaurantLoading] = useState(true)

  useEffect(() => {
    if (!loading && user && profile) {
      // Redirect based on user role after successful login/registration
      switch (profile.role) {
        case 'customer':
          router.push('/menu')
          break
        case 'admin':
          router.push('/admin')
          break
        case 'delivery':
          router.push('/delivery')
          break
      }
    }
  }, [user, profile, loading, router])

  useEffect(() => {
    fetchRestaurantInfo()
  }, [])

  const fetchRestaurantInfo = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from('restaurants')
        .select('*')
        .single()

      if (error) throw error
      setRestaurant(data)
    } catch (error) {
      console.error('Error fetching restaurant info:', error)
    } finally {
      setRestaurantLoading(false)
    }
  }

  if (loading || restaurantLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    )
  }

  if (user && profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                  <span className="block xl:inline">Delicious food</span>{' '}
                  <span className="block text-orange-600 xl:inline">delivered to your door</span>
                </h1>
                <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Order from your favorite restaurants and get your food delivered fresh and hot. 
                  Fast, reliable, and delicious.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <a
                      href="/register"
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 md:py-4 md:text-lg md:px-10"
                    >
                      Get started
                    </a>
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <a
                      href="/login"
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-orange-700 bg-orange-100 hover:bg-orange-200 md:py-4 md:text-lg md:px-10"
                    >
                      Sign in
                    </a>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-orange-600 font-semibold tracking-wide uppercase">Features</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need for food delivery
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
              Our platform provides comprehensive tools for customers, restaurant admins, and delivery personnel.
            </p>
          </div>

          <div className="mt-10">
            <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
              <div className="relative">
                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-orange-500 text-white">
                  <ClockIcon className="h-6 w-6" />
                </div>
                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">Fast Ordering</p>
                <p className="mt-2 ml-16 text-base text-gray-500">
                  Browse menus, add items to cart, and place orders in seconds with our intuitive interface.
                </p>
              </div>

              <div className="relative">
                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-orange-500 text-white">
                  <TruckIcon className="h-6 w-6" />
                </div>
                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">Real-time Tracking</p>
                <p className="mt-2 ml-16 text-base text-gray-500">
                  Track your order from preparation to delivery with live status updates.
                </p>
              </div>

              <div className="relative">
                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-orange-500 text-white">
                  <CheckCircleIcon className="h-6 w-6" />
                </div>
                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">Quality Assurance</p>
                <p className="mt-2 ml-16 text-base text-gray-500">
                  Fresh ingredients, quality preparation, and timely delivery guaranteed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Restaurant Info */}
      {restaurant && (
        <div className="bg-gray-50">
          <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
              <div>
                <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  {restaurant.name}
                </h2>
                <p className="mt-3 max-w-3xl text-lg text-gray-500">
                  {restaurant.description}
                </p>
                <div className="mt-8 sm:flex">
                  <div className="rounded-md shadow">
                    <a
                      href="/register"
                      className="w-full flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 md:py-4 md:text-lg md:px-10"
                    >
                      Start Ordering
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-8 lg:mt-0">
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Restaurant Information</h3>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm font-medium text-gray-500">Status:</span>
                      <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ₹{
                        restaurant.status === 'open' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {restaurant.status === 'open' ? 'Open' : 'Closed'}
                      </span>
                    </div>
                    {restaurant.phone && (
                      <div>
                        <span className="text-sm font-medium text-gray-500">Phone:</span>
                        <span className="ml-2 text-sm text-gray-900">{restaurant.phone}</span>
                      </div>
                    )}
                    {restaurant.address && (
                      <div>
                        <span className="text-sm font-medium text-gray-500">Address:</span>
                        <span className="ml-2 text-sm text-gray-900">{restaurant.address}</span>
                      </div>
                    )}
                    <div>
                      <span className="text-sm font-medium text-gray-500">Delivery Time:</span>
                      <span className="ml-2 text-sm text-gray-900">{restaurant.delivery_time_minutes} minutes</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-800">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white">FoodHub</h3>
            <p className="mt-2 text-gray-400">
              Delivering happiness, one meal at a time.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}