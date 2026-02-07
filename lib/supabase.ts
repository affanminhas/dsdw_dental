import { createClient } from '@supabase/supabase-js'

// NOTE: replace with your SUPABASE_URL and SUPABASE_ANON_KEY in environment before integrating
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseKey)

export type AppointmentRecord = {
  id?: string
  name: string
  contact?: string
  datetime: string
  created_at?: string
}
