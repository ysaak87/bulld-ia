"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Check, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PLANS } from '@/types'
import { formatCurrency } from '@/lib/utils'

export function PricingSection() {
  return (
    <section id="precos" className="py-24 relative">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass-green rounded-full px-4 py-2 text-sm text-green-400 mb-6">
            <Zap className="w-4 h-4" />
            Planos e Preços
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Preços simples,
            <br />
            <span className="text-gradient">sem surpresas</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Comece grátis com 10 créditos e escale conforme sua necessidade. 
            Cancele quando quiser, sem fidelidade.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl p-8 border transition-all ${
                plan.popular
                  ? 'border-green-500/50 bg-green-500/5 glow-green'
                  : 'border-white/10 bg-white/3 hover:border-white/20'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="px-4 py-1 text-sm">⭐ Mais popular</Badge>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-4xl font-black text-white">
                    {formatCurrency(plan.price)}
                  </span>
                  <span className="text-slate-400">/mês</span>
                </div>
                <div className="text-sm text-slate-400">
                  {plan.credits === -1 ? (
                    <span className="text-green-400 font-medium">Créditos ilimitados</span>
                  ) : (
                    <><span className="text-green-400 font-medium">{plan.credits} créditos</span> por mês</>
                  )}
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-green-400" />
                    </div>
                    <span className="text-sm text-slate-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link href="/auth/cadastro">
                <Button
                  className="w-full"
                  variant={plan.popular ? 'default' : 'glass'}
                  size="lg"
                >
                  {plan.popular ? '🚀 Começar agora' : 'Escolher plano'}
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Free tier note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <p className="text-slate-500 text-sm">
            🎁 Ao criar sua conta, você ganha <span className="text-green-400 font-medium">10 créditos gratuitos</span> para testar sem cartão de crédito.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
