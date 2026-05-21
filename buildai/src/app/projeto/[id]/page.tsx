import { redirect, notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { ProjectEditor } from '@/components/editor/project-editor'
import { User, Credits, Project, Message } from '@/types'

interface ProjectPageProps {
  params: { id: string }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const supabase = createClient()

  const { data: { user: authUser } } = await supabase.auth.getUser()
  if (!authUser) redirect('/auth/login')

  const [
    { data: user },
    { data: credits },
    { data: project },
    { data: messages },
  ] = await Promise.all([
    supabase.from('users').select('*').eq('id', authUser.id).single(),
    supabase.from('credits').select('*').eq('user_id', authUser.id).single(),
    supabase.from('projects').select('*').eq('id', params.id).eq('user_id', authUser.id).single(),
    supabase.from('messages').select('*').eq('project_id', params.id).order('created_at'),
  ])

  if (!user) redirect('/auth/login')
  if (!project) notFound()

  return (
    <ProjectEditor
      user={user as User}
      credits={credits as Credits}
      project={project as Project}
      initialMessages={(messages || []) as Message[]}
    />
  )
}
