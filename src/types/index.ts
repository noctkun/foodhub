export type UserRole = 'customer' | 'admin' | 'delivery'
export type OrderStatus = 'preparing' | 'out_for_delivery' | 'delivered'
export type RestaurantStatus = 'open' | 'closed'

export interface Profile {
  id: string
  email: string
  full_name?: string
  role: UserRole
  phone?: string
  address?: string
  created_at: string
  updated_at: string
}

export interface Restaurant {
  id: string
  name: string
  logo_url?: string
  description?: string
  phone?: string
  address?: string
  delivery_time_minutes: number
  status: RestaurantStatus
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name: string
  description?: string
  restaurant_id: string
  created_at: string
}

export interface MenuItem {
  id: string
  name: string
  description?: string
  price: number
  image_url?: string
  category_id: string
  restaurant_id: string
  is_available: boolean
  created_at: string
  updated_at: string
  category?: Category
}

export interface Order {
  id: string
  token_number: number
  customer_id: string
  restaurant_id: string
  total_amount: number
  status: OrderStatus
  note?: string
  created_at: string
  updated_at: string
  order_date: string
  customer?: Profile
  restaurant?: Restaurant
  order_items?: OrderItem[]
}

export interface OrderItem {
  id: string
  order_id: string
  menu_item_id: string
  quantity: number
  price: number
  created_at: string
  menu_item?: MenuItem
}

export interface DeliveryTime {
  id: string
  restaurant_id: string
  start_time: string
  end_time: string
  delivery_time_minutes: number
  created_at: string
}

export interface CartItem {
  menu_item: MenuItem
  quantity: number
}

export interface OrderFormData {
  note?: string
  items: CartItem[]
}
