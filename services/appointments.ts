import { supabase, AppointmentRecord } from '../lib/supabase'

export async function listAppointments(){
  const { data, error } = await supabase.from('appointments').select('*')
  if(error) throw error
  return data as AppointmentRecord[] | null
}

export async function createAppointment(record: AppointmentRecord){
  const { data, error } = await supabase.from('appointments').insert(record)
  if(error) throw error
  return data
}

export async function checkSlotTaken(datetime: string){
  const { data, error } = await supabase.from('appointments').select('id').eq('datetime', datetime)
  if(error) throw error
  return (data && (data as any).length > 0)
}
