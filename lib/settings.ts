// File: lib/settings.ts
import { createClient } from '@/lib/supabase/server'

export async function getSiteSettings() {
  const supabase = await createClient()
  // Assuming your table is named 'settings' and has 1 row.
  // If it's called 'site_settings', change it here.
  const { data } = await supabase.from('settings').select('*').single()
  return data
}