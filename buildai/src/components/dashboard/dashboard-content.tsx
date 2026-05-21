"use client"

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  Plus, FolderOpen, Trash2, Edit3, ExternalLink, 
  Clock, Loader2, CheckCircle, AlertCircle, Sparkles 
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { User, Credits, Project } from '@/types'
import { createClient } from '@/lib/supabase/client'
import { toast } from '@/components/ui/toaster'
import { formatDatetime, getStatusColor, getStatusLabel } from '@/lib/utils'

interface DashboardContentProps {
  user: User
  credits: Credits | null
  initialProjects: Project[]
}

export function DashboardContent({ user, credits, initialProjects }: DashboardContentProps) {
  const [projects, setProjects] = useState<Project[]>(initialProjects)
  const [creating, setCreating] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingName, setEditingName] = useState('')
  const router = useRouter()
  const supabase = createClient()

  const createProject = async () => {
    setCreating(true)
    const { data, error } = await supabase
      .from('projects')
      .insert({
        user_id: user.id,
        name: 'Novo Projeto',
        status: 'vazio',
      })
      .select()
      .single()

    if (error) {
      toast({ title: 'Erro ao criar projeto', variant: 'destructive' })
      setCreating(false)
      return
    }

    router.push(`/projeto/${data.id}`)
  }

  const deleteProject = async (id: string) => {
    if (!confirm('Tem certeza que quer deletar este projeto?')) return

    const { error } = await supabase.from('projects').delete().eq('id', id)
    if (error) {
      toast({ title: 'Erro ao deletar projeto', variant: 'destructive' })
      return
    }

    setProjects(prev => prev.filter(p => p.id !== id))
    toast({ title: 'Projeto deletado', variant: 'success' })
  }

  const startRename = (project: Project) => {
    setEditingId(project.id)
    setEditingName(project.name)
  }

  const saveRename = async (id: string) => {
    if (!editingName.trim()) return

    const { error } = await supabase
      .from('projects')
      .update({ name: editingName.trim() })
      .eq('id', id)

    if (error) {
      toast({ title: 'Erro ao renomear', variant: 'destructive' })
      return
    }

    setProjects(prev => prev.map(p => p.id === id ? { ...p, name: editingName.trim() } : p))
    setEditingId(null)
  }

  const StatusIcon = ({ status }: { status: string }) => {
    switch (status) {
      case 'gerando': return <Loader2 className="w-3 h-3 animate-spin" />
      case 'pronto': return <CheckCircle className="w-3 h-3" />
      case 'erro': return <AlertCircle className="w-3 h-3" />
      default: return <Clock className="w-3 h-3" />
    }
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Olá, {user.name || 'Criador'}! 👋
          </h1>
          <p className="text-slate-400 mt-1">
            {projects.length === 0 
              ? 'Crie seu primeiro app com IA agora mesmo.'
              : `Você tem ${projects.length} projeto${projects.length !== 1 ? 's' : ''}.`
            }
          </p>
        </div>
        <Button onClick={createProject} loading={creating} size="lg" className="gap-2">
          <Plus className="w-4 h-4" />
          Novo Projeto
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Créditos', value: credits?.balance ?? 0, icon: '⚡', color: 'text-green-400' },
          { label: 'Projetos', value: projects.length, icon: '📁', color: 'text-blue-400' },
          { label: 'Prontos', value: projects.filter(p => p.status === 'pronto').length, icon: '✅', color: 'text-emerald-400' },
          { label: 'Gerações', value: projects.reduce((_, __) => _, 0), icon: '🚀', color: 'text-purple-400' },
        ].map((stat) => (
          <div key={stat.label} className="glass rounded-xl p-4">
            <div className="text-2xl mb-1">{stat.icon}</div>
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-xs text-slate-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Low credits warning */}
      {(credits?.balance ?? 0) < 3 && (
        <div className="glass-green rounded-xl p-4 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-xl">⚠️</div>
            <div>
              <div className="text-green-400 font-medium text-sm">Créditos baixos</div>
              <div className="text-slate-400 text-xs">Você tem apenas {credits?.balance ?? 0} créditos restantes.</div>
            </div>
          </div>
          <Link href="/planos">
            <Button size="sm">Comprar créditos</Button>
          </Link>
        </div>
      )}

      {/* Projects grid */}
      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-24 h-24 bg-green-500/10 border border-green-500/20 rounded-3xl flex items-center justify-center mb-6">
            <Sparkles className="w-12 h-12 text-green-400" />
          </div>
          <h2 className="text-xl font-bold text-white mb-3">Nenhum projeto ainda</h2>
          <p className="text-slate-400 max-w-md mb-6">
            Crie seu primeiro app com IA. Descreva o que você quer e nossa IA vai 
            construir para você em segundos.
          </p>
          <Button onClick={createProject} loading={creating} size="lg" className="gap-2">
            <Plus className="w-4 h-4" />
            Criar primeiro projeto
          </Button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <div key={project.id} className="glass rounded-xl p-5 card-hover group">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0 mr-2">
                  {editingId === project.id ? (
                    <Input
                      value={editingName}
                      onChange={e => setEditingName(e.target.value)}
                      onBlur={() => saveRename(project.id)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') saveRename(project.id)
                        if (e.key === 'Escape') setEditingId(null)
                      }}
                      className="h-7 text-sm"
                      autoFocus
                    />
                  ) : (
                    <div className="flex items-center gap-2">
                      <FolderOpen className="w-4 h-4 text-green-400 flex-shrink-0" />
                      <h3 className="font-medium text-white text-sm truncate">{project.name}</h3>
                    </div>
                  )}
                </div>
                <Badge className={`text-xs flex items-center gap-1 flex-shrink-0 ${getStatusColor(project.status)}`}>
                  <StatusIcon status={project.status} />
                  {getStatusLabel(project.status)}
                </Badge>
              </div>
              
              <div className="text-xs text-slate-500 mb-4">
                Atualizado {formatDatetime(project.updated_at)}
              </div>

              <div className="flex gap-2">
                <Link href={`/projeto/${project.id}`} className="flex-1">
                  <Button variant="glass" size="sm" className="w-full gap-1.5">
                    <ExternalLink className="w-3 h-3" />
                    Abrir
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 hover:text-blue-400"
                  onClick={() => startRename(project)}
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 hover:text-red-400"
                  onClick={() => deleteProject(project.id)}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          ))}

          {/* Create new card */}
          <button
            onClick={createProject}
            disabled={creating}
            className="glass rounded-xl p-5 border-dashed border-white/10 flex flex-col items-center justify-center gap-3 hover:border-green-500/30 hover:bg-green-500/3 transition-all group min-h-[160px]"
          >
            <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
              {creating ? <Loader2 className="w-5 h-5 text-green-400 animate-spin" /> : <Plus className="w-5 h-5 text-green-400" />}
            </div>
            <span className="text-sm text-slate-400 group-hover:text-green-400 transition-colors">
              Novo projeto
            </span>
          </button>
        </div>
      )}
    </div>
  )
}
