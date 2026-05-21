import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient, createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const supabase = createClient()
    const { data: { user: authUser } } = await supabase.auth.getUser()
    if (!authUser) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })

    // Check admin role
    const { data: currentUser } = await supabase
      .from('users').select('role').eq('id', authUser.id).single()

    if (currentUser?.role !== 'admin') {
      return NextResponse.json({ error: 'Acesso negado' }, { status: 403 })
    }

    const admin = createAdminClient()

    const now = new Date()
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()

    const [
      { count: totalUsers },
      { count: totalProjects },
      { data: monthTransactions },
      { data: users },
      { data: dailyData },
    ] = await Promise.all([
      admin.from('users').select('*', { count: 'exact', head: true }),
      admin.from('projects').select('*', { count: 'exact', head: true }),
      admin.from('transactions').select('amount').eq('status', 'completed').gte('created_at', startOfMonth),
      admin.from('users').select('id, email, name, role, created_at, credits(balance)').order('created_at', { ascending: false }).limit(50),
      admin.from('messages').select('created_at').gte('created_at', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()),
    ])

    const monthRevenue = (monthTransactions || []).reduce((sum, t) => sum + t.amount, 0)

    // Group daily messages for chart
    const dailyMap: Record<string, number> = {}
    const today = new Date()
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today)
      d.setDate(d.getDate() - i)
      const key = d.toISOString().split('T')[0]
      dailyMap[key] = 0
    }
    ;(dailyData || []).forEach(m => {
      const key = m.created_at.split('T')[0]
      if (key in dailyMap) dailyMap[key]++
    })

    const chartData = Object.entries(dailyMap).map(([date, count]) => ({
      date: new Date(date).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit' }),
      geracoes: count,
    }))

    return NextResponse.json({
      totalUsers: totalUsers || 0,
      totalProjects: totalProjects || 0,
      monthRevenue,
      users: users || [],
      chartData,
    })
  } catch (error: any) {
    console.error('Admin stats error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
