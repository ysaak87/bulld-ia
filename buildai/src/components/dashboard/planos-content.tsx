"use client"

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Check, Zap, CreditCard, History, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { User, Credits, Transaction, PLANS } from '@/types'
import { toast } from '@/components/ui/toaster'
import { formatCurrency, formatDate } from '@/lib/utils'

interface PlanosContentProps {
  user: User
  credits: Credits | null
  transactions: Transaction[]
}

export function PlanosContent({ user, credits, transactions }: PlanosContentProps) {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null)
  const searchParams = useSearchParams()
  const success = searchParams.get('success')
  const canceled = searchParams.get('canceled')

  const handleSubscribe = async (planId: string) => {
    setLoadingPlan(planId)
    try {
      const res = await fetch('/api/stripe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        throw new Error(data.error || 'Erro ao processar pagamento')
      }
    } catch (err: any) {
      toast({ title: 'Erro', description: err.message, variant: 'destructive' })
      setLoadingPlan(null)
    }
  }

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Success/Cancel banners */}
      {success && (
        <div className="glass-green rounded-xl p-4 mb-6 flex items-center gap-3">
          <div className="text-2xl">🎉</div>
          <div>
            <div className="text-green-400 font-semibold">Pagamento confirmado!</div>
            <div className="text-slate-400 text-sm">Seus créditos foram adicionados à sua conta.</div>
          </div>
        </div>
      )}
      {canceled && (
        <div className="glass rounded-xl border border-yellow-500/20 p-4 mb-6 flex items-center gap-3">
          <div className="text-2xl">ℹ️</div>
          <div>
            <div className="text-yellow-400 font-semibold">Pagamento cancelado</div>
            <div className="text-slate-400 text-sm">Nenhuma cobrança foi realizada.</div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-2">Planos e Créditos</h1>
        <div className="flex items-center gap-3">
          <div className="glass-green rounded-xl px-4 py-2 flex items-center gap-2">
            <Zap className="w-4 h-4 text-green-400" />
            <span className="text-green-400 font-bold text-lg">{credits?.balance ?? 0}</span>
            <span className="text-slate-400 text-sm">créditos disponíveis</span>
          </div>
        </div>
      </div>

      {/* Plans */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`relative rounded-2xl p-6 border transition-all ${
              plan.popular
                ? 'border-green-500/40 bg-green-500/5 glow-green'
                : 'border-white/10 bg-white/3 hover:border-white/20'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="px-3 text-xs">⭐ Popular</Badge>
              </div>
            )}

            <div className="mb-5">
              <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black text-white">{formatCurrency(plan.price)}</span>
                <span className="text-slate-400 text-sm">/mês</span>
              </div>
              <div className="text-sm mt-1">
                {plan.credits === -1 ? (
                  <span className="text-green-400 font-medium">Ilimitado</span>
                ) : (
                  <><span className="text-green-400 font-medium">{plan.credits}</span> <span className="text-slate-400">créditos/mês</span></>
                )}
              </div>
            </div>

            <ul className="space-y-2 mb-6">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-300">{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              className="w-full"
              variant={plan.popular ? 'default' : 'glass'}
              loading={loadingPlan === plan.id}
              onClick={() => handleSubscribe(plan.id)}
            >
              <CreditCard className="w-4 h-4 mr-2" />
              {loadingPlan === plan.id ? 'Redirecionando...' : 'Assinar agora'}
            </Button>
          </div>
        ))}
      </div>

      {/* Transaction history */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <History className="w-5 h-5 text-slate-400" />
          <h2 className="text-lg font-semibold text-white">Histórico de Pagamentos</h2>
        </div>

        {transactions.length === 0 ? (
          <div className="glass rounded-xl p-8 text-center">
            <p className="text-slate-400">Nenhum pagamento realizado ainda.</p>
          </div>
        ) : (
          <div className="glass rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left text-xs text-slate-400 font-medium px-4 py-3">Data</th>
                  <th className="text-left text-xs text-slate-400 font-medium px-4 py-3">Plano</th>
                  <th className="text-left text-xs text-slate-400 font-medium px-4 py-3">Créditos</th>
                  <th className="text-left text-xs text-slate-400 font-medium px-4 py-3">Valor</th>
                  <th className="text-left text-xs text-slate-400 font-medium px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => (
                  <tr key={t.id} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                    <td className="px-4 py-3 text-sm text-slate-300">{formatDate(t.created_at)}</td>
                    <td className="px-4 py-3 text-sm text-white capitalize">{t.plan}</td>
                    <td className="px-4 py-3 text-sm text-green-400">
                      {t.credits >= 999999 ? '∞ Ilimitado' : `+${t.credits}`}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-300">{formatCurrency(t.amount)}</td>
                    <td className="px-4 py-3">
                      <Badge variant={t.status === 'completed' ? 'default' : t.status === 'failed' ? 'destructive' : 'secondary'}>
                        {t.status === 'completed' ? 'Pago' : t.status === 'failed' ? 'Falhou' : 'Pendente'}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
