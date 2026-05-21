import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient, createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = createClient()
    const { data: { user: authUser } } = await supabase.auth.getUser()
    if (!authUser) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

    const { data: currentUser } = await supabase
      .from('users').select('role').eq('id', authUser.id).single()
    if (currentUser?.role !== 'admin') {
      return NextResponse.json({ error: 'Acesso negado' }, { status: 403 })
    }

    const { userId, credits } = await request.json()
    if (!userId || typeof credits !== 'number') {
      return NextResponse.json({ error: 'Dados inválidos' }, { status: 400 })
    }

    const admin = createAdminClient()

    const { data: current } = await admin
      .from('credits').select('balance').eq('user_id', userId).single()

    if (!current) return NextResponse.json({ error: 'Usuário não encontrado' }, { status: 404 })

    const newBalance = Math.max(0, current.balance + credits)
    await admin.from('credits').update({ balance: newBalance }).eq('user_id', userId)

    return NextResponse.json({ success: true, newBalance })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
