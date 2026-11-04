// File: app/api/settings/route.ts
// Path: /app/api/settings/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  const supabase = await createClient()
  // Assuming table name is 'settings' and there is only 1 row
  const { data, error } = await supabase.from('settings').select('*').limit(1).single()

  if (error && error.code !== 'PGRST116') {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(data || {})
}

export async function PATCH(request: NextRequest) {
  try {
    const supabase = await createClient()
    const body = await request.json()

    // Get the settings row ID (assume 1 row exists)
    const { data: existing } = await supabase.from('settings').select('id').limit(1).single()

    if (!existing) {
      return NextResponse.json({ error: 'Settings row not found' }, { status: 404 })
    }

    // Update the settings
    const { data, error } = await supabase
      .from('settings')
      .update({
        ...body,
        updated_at: new Date().toISOString(),
      })
      .eq('id', existing.id)
      .select()
      .single()

    if (error) throw error
    return NextResponse.json(data)
  } catch (error) {
    console.error('Settings PATCH error:', error)
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 })
  }
}