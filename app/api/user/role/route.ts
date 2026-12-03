// File: app/api/user/role/route.ts
import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createClient as createAdminClient } from '@supabase/supabase-js'

export async function GET() {
  try {
    const supabase = await createClient()
    const { data: { user }, error: userError } = await supabase.auth.getUser()
    
    if (userError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // 👇 Use Admin Client to bypass RLS securely
    const adminSupabase = createAdminClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY! 
    )

    const { data: userRoleData, error: roleError } = await adminSupabase
      .from('user_roles')
      .select(`
        roles (
          name
        )
      `)
      .eq('user_id', user.id)
      .maybeSingle()

    let role = 'user'
    
    if (userRoleData && userRoleData.roles) {
      const rolesData = Array.isArray(userRoleData.roles) 
        ? userRoleData.roles[0] 
        : userRoleData.roles
      
      if (rolesData && rolesData.name) {
        role = rolesData.name
      }
    }

    return NextResponse.json({ role })
  } catch (error) {
    console.error('❌ Role API error:', error)
    return NextResponse.json({ error: 'Failed to fetch role' }, { status: 500 })
  }
}