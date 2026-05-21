import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Sidebar } from '@/components/layout/sidebar'
import { DashboardContent } from '@/components/dashboard/dashboard-content'
import { User, Credits, Project } from '@/types'

export default async function DashboardPage() {
  const supabase = createClient()

  const { data: { user: authUser } } = await supabase.auth.getUser()
  if (!authUser) redirect('/auth/login')

  const [{ data: user }, { data: credits }, { data: projects }] = await Promise.all([
    supabase.from('users').select('*').eq('id', authUser.id).single(),
    supabase.from('credits').select('*').eq('user_id', authUser.id).single(),
    supabase.from('projects').select('*').eq('user_id', authUser.id).order('updated_at', { ascending: false }),
  ])

  if (!user) redirect('/auth/login')

  return (
    <div className="flex min-h-screen bg-[#020817]">
      <Sidebar user={user as User} credits={credits as Credits} />
      <main className="flex-1 overflow-auto">
        <DashboardContent 
          user={user as User}
          credits={credits as Credits}
          initialProjects={(projects || []) as Project[]}
        />
      </main>
    </div>
  )
}
