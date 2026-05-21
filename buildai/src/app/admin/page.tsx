import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Sidebar } from '@/components/layout/sidebar'
import { AdminContent } from '@/components/dashboard/admin-content'
import { User, Credits } from '@/types'

export default async function AdminPage() {
  const supabase = createClient()

  const { data: { user: authUser } } = await supabase.auth.getUser()
  if (!authUser) redirect('/auth/login')

  const [{ data: user }, { data: credits }] = await Promise.all([
    supabase.from('users').select('*').eq('id', authUser.id).single(),
    supabase.from('credits').select('*').eq('user_id', authUser.id).single(),
  ])

  if (!user) redirect('/auth/login')
  if ((user as User).role !== 'admin') redirect('/dashboard')

  return (
    <div className="flex min-h-screen bg-[#020817]">
      <Sidebar user={user as User} credits={credits as Credits} />
      <main className="flex-1 overflow-auto">
        <AdminContent />
      </main>
    </div>
  )
}
