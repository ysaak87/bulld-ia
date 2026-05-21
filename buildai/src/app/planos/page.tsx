import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Sidebar } from '@/components/layout/sidebar'
import { PlanosContent } from '@/components/dashboard/planos-content'
import { User, Credits } from '@/types'

export default async function PlanosPage() {
  const supabase = createClient()

  const { data: { user: authUser } } = await supabase.auth.getUser()
  if (!authUser) redirect('/auth/login')

  const [{ data: user }, { data: credits }, { data: transactions }] = await Promise.all([
    supabase.from('users').select('*').eq('id', authUser.id).single(),
    supabase.from('credits').select('*').eq('user_id', authUser.id).single(),
    supabase.from('transactions').select('*').eq('user_id', authUser.id).order('created_at', { ascending: false }).limit(10),
  ])

  if (!user) redirect('/auth/login')

  return (
    <div className="flex min-h-screen bg-[#020817]">
      <Sidebar user={user as User} credits={credits as Credits} />
      <main className="flex-1 overflow-auto">
        <PlanosContent
          user={user as User}
          credits={credits as Credits}
          transactions={transactions || []}
        />
      </main>
    </div>
  )
}
