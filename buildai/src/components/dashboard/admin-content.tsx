"use client"

import { useState, useEffect } from 'react'
import {
  Users, FolderOpen, DollarSign, Zap,
  Plus, Minus, RefreshCw, Shield
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { toast } from '@/components/ui/toaster'
import { formatCurrency, formatDate } from '@/lib/utils'

interface StatsData {
  totalUsers: number
  totalProjects: number
  monthRevenue: number
  users: any[]
  chartData: { date: string; geracoes: number }[]
}

export function AdminContent() {
  const [stats, setStats] = useState<StatsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [creditInputs, setCreditInputs] = useState<Record<string, string>>({})
  const [addingCredits, setAddingCredits] = useState<string | null>(null)

  const fetchStats = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/stats')
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setStats(data)
    } catch (err: any) {
      toast({ title: 'Erro ao carregar stats', description: err.message, variant: 'destructive' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchStats() }, [])

  const handleAddCredits = async (userId: string, amount: number) => {
    setAddingCredits(userId)
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, credits: amount }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      toast({ title: `✅ Créditos atualizados! Novo saldo: ${data.newBalance}`, variant: 'success' })
      setCreditInputs(prev => ({ ...prev, [userId]: '' }))
      fetchStats()
    } catch (err: any) {
      toast({ title: 'Erro', description: err.message, variant: 'destructive' })
    } finally {
      setAddingCredits(null)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <RefreshCw className="w-6 h-6 text-green-400 animate-spin" />
      </div>
    )
  }

  if (!stats) return null

  const statCards = [
    { icon: Users, label: 'Usuários', value: stats.totalUsers, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
    { icon: FolderOpen, label: 'Projetos', value: stats.totalProjects, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20' },
    { icon: DollarSign, label: 'Receita do Mês', value: formatCurrency(stats.monthRevenue), color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
    { icon: Zap, label: 'Gerações (7 dias)', value: stats.chartData.reduce((s, d) => s + d.geracoes, 0), color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20' },
  ]

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Shield className="w-5 h-5 text-green-400" />
            <span className="text-xs text-green-400 font-medium uppercase tracking-wider">Admin</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Painel Administrativo</h1>
        </div>
        <Button variant="glass" size="sm" onClick={fetchStats} className="gap-2">
          <RefreshCw className="w-4 h-4" />
          Atualizar
        </Button>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((card) => (
          <div key={card.label} className={`rounded-xl p-5 border ${card.bg}`}>
            <div className={`w-8 h-8 rounded-lg ${card.bg} flex items-center justify-center mb-3`}>
              <card.icon className={`w-4 h-4 ${card.color}`} />
            </div>
            <div className={`text-2xl font-bold ${card.color}`}>{card.value}</div>
            <div className="text-xs text-slate-400 mt-1">{card.label}</div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="glass rounded-2xl p-6 mb-8">
        <h2 className="text-base font-semibold text-white mb-6">Gerações por dia (últimos 7 dias)</h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={stats.chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
              cursor={{ fill: 'rgba(34,197,94,0.05)' }}
            />
            <Bar dataKey="geracoes" fill="#22c55e" radius={[4, 4, 0, 0]} name="Gerações" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Users table */}
      <div className="glass rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/5">
          <h2 className="text-base font-semibold text-white">Usuários ({stats.users.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left text-xs text-slate-400 font-medium px-6 py-3">Usuário</th>
                <th className="text-left text-xs text-slate-400 font-medium px-4 py-3">Créditos</th>
                <th className="text-left text-xs text-slate-400 font-medium px-4 py-3">Role</th>
                <th className="text-left text-xs text-slate-400 font-medium px-4 py-3">Cadastro</th>
                <th className="text-left text-xs text-slate-400 font-medium px-4 py-3">Ajustar créditos</th>
              </tr>
            </thead>
            <tbody>
              {stats.users.map((u: any) => {
                const userCredits = u.credits?.balance ?? 0
                return (
                  <tr key={u.id} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center text-green-400 text-xs font-bold">
                          {(u.name || u.email)[0].toUpperCase()}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-white">{u.name || '—'}</div>
                          <div className="text-xs text-slate-400">{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`text-sm font-semibold ${userCredits > 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {userCredits >= 999999 ? '∞' : userCredits}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant={u.role === 'admin' ? 'default' : 'secondary'}>
                        {u.role}
                      </Badge>
                    </td>
                    <td className="px-4 py-4 text-sm text-slate-400">{formatDate(u.created_at)}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          placeholder="±créditos"
                          value={creditInputs[u.id] || ''}
                          onChange={e => setCreditInputs(prev => ({ ...prev, [u.id]: e.target.value }))}
                          className="w-24 h-7 text-xs"
                        />
                        <Button
                          size="sm"
                          variant="glass"
                          className="h-7 px-2 gap-1 text-xs"
                          loading={addingCredits === u.id}
                          onClick={() => {
                            const val = parseInt(creditInputs[u.id] || '0')
                            if (isNaN(val) || val === 0) return
                            handleAddCredits(u.id, val)
                          }}
                          disabled={!creditInputs[u.id] || addingCredits !== null}
                        >
                          {parseInt(creditInputs[u.id] || '0') < 0
                            ? <><Minus className="w-3 h-3" /> Remover</>
                            : <><Plus className="w-3 h-3" /> Adicionar</>
                          }
                        </Button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
