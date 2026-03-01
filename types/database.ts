export interface Barbershop {
  id: string
  slug: string
  name: string
  logo_url?: string
  address?: string
  phone?: string
  whatsapp?: string
  owner_id: string
  subscription_status: 'trial' | 'active' | 'canceled' | 'expired'
  opening_time: string
  closing_time: string
  created_at: string
  updated_at: string
}

export interface Barber {
  id: string
  barbershop_id: string
  name: string
  photo_url?: string
  is_active: boolean
  commission_percent: number
  created_at: string
  updated_at: string
}

export interface Service {
  id: string
  barbershop_id: string
  name: string
  description?: string
  duration_minutes: number
  price: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Customer {
  id: string
  barbershop_id: string
  name: string
  phone: string
  email?: string
  created_at: string
  updated_at: string
}

export interface Appointment {
  id: string
  barbershop_id: string
  barber_id?: string
  customer_id?: string
  service_id?: string
  date: string
  start_time: string
  end_time: string
  status: 'pending' | 'confirmed' | 'completed' | 'canceled' | 'no_show'
  payment_status: 'unpaid' | 'paid' | 'refunded'
  notes?: string
  customer_name: string
  customer_phone: string
  service_name: string
  service_price: number
  created_at: string
  updated_at: string
}

export interface Subscription {
  id: string
  barbershop_id: string
  plan: 'basic' | 'pro' | 'premium'
  status: 'pending' | 'authorized' | 'paused' | 'canceled'
  current_period_start?: string
  current_period_end?: string
  mp_subscription_id?: string
  mp_preapproval_id?: string
  created_at: string
  updated_at: string
}

export interface Payment {
  id: string
  appointment_id?: string
  barbershop_id: string
  amount: number
  payment_type: 'pix' | 'credit_card' | 'debit_card' | 'cash'
  mp_payment_id?: string
  mp_preference_id?: string
  status: 'pending' | 'approved' | 'rejected' | 'refunded'
  created_at: string
  updated_at: string
}

export interface TimeSlot {
  time: string
  available: boolean
}
