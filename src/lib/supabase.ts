import { createClient } from '@supabase/supabase-js'

// Função helper para verificar se Supabase está configurado
export const isSupabaseConfigured = () => {
  return process.env.NEXT_PUBLIC_SUPABASE_URL && 
         process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
         !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder')
}

// Valores padrão para desenvolvimento (evita erro de inicialização)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBsYWNlaG9sZGVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE2NDUxOTI4MDAsImV4cCI6MTk2MDc2ODgwMH0.placeholder'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: isSupabaseConfigured(),
    autoRefreshToken: isSupabaseConfigured(),
    detectSessionInUrl: isSupabaseConfigured(),
  },
  global: {
    fetch: (url, options = {}) => {
      // Bloqueia requisições se Supabase não está configurado
      if (!isSupabaseConfigured()) {
        return Promise.reject(new Error('Supabase not configured'))
      }
      return fetch(url, options)
    }
  }
})

// Database Types
export type UserType = 'client' | 'professional'

export interface Profile {
  id: string
  user_id: string
  name: string
  email: string
  user_type: UserType
  phone?: string
  location?: string
  bio?: string
  services?: string[]
  hourly_rate?: number
  avatar_url?: string
  created_at: string
  updated_at: string
}

export interface Review {
  id: string
  professional_id: string
  client_id: string
  rating: number
  comment: string
  created_at: string
}

export interface Favorite {
  id: string
  client_id: string
  professional_id: string
  created_at: string
}

export interface Subscription {
  id: string
  user_id: string
  stripe_customer_id: string
  stripe_subscription_id: string
  plan_type: UserType
  status: 'active' | 'canceled' | 'past_due'
  current_period_end: string
  created_at: string
  updated_at: string
}
