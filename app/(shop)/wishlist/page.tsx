// File: app/(shop)/wishlist/page.tsx
import { createClient } from '@/lib/supabase/server'
import WishlistClient from './wishlist-client'
import { VITRINE_WHATSAPP } from '@/lib/site-mode'

export const dynamic = 'force-dynamic'

export default async function WishlistPage() {
  const supabase = await createClient()
  
  // Fetch the dynamic WhatsApp number
  const { data: settings } = await supabase
    .from('settings')
    .select('company_whatsapp')
    .single()
    
  const whatsappNumber = settings?.company_whatsapp || VITRINE_WHATSAPP

  // Pass it to the client component
  return <WishlistClient whatsappNumber={whatsappNumber} />
}