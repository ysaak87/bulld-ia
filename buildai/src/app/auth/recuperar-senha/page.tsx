"use client"

import { useState } from 'react'
import Link from 'next/link'
import { Zap, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { createClient } from '@/lib/supabase/client'
import { toast } from '@/components/ui/toaster'

export default function RecuperarSenhaPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const supabase = createClient()

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/nova-senha`,
    })

    setLoading(false)

    if (error) {
      toast({ title: 'Erro', description: error.message, variant: 'destructive' })
      return
    }

    setSent(true)
  }

  return (
    <main className="min-h-screen bg-[#020817] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-grid opacity-30" />
      
      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center glow-green">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-bold text-2xl">
              Build<span className="text-gradient">AI</span>
            </span>
          </Link>
        </div>

        <div className="glass rounded-2xl p-8">
          {sent ? (
            <div className="text-center">
              <div className="text-5xl mb-4">📧</div>
              <h1 className="text-2xl font-bold text-white mb-2">Email enviado!</h1>
              <p className="text-slate-400 mb-6">
                Enviamos um link de recuperação para <strong className="text-white">{email}</strong>. 
                Verifique sua caixa de entrada.
              </p>
              <Link href="/auth/login">
                <Button variant="glass" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Voltar ao login
                </Button>
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-white mb-2">Recuperar senha</h1>
                <p className="text-slate-400 text-sm">
                  Digite seu email e enviaremos um link para redefinir sua senha.
                </p>
              </div>

              <form onSubmit={handleReset} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <Button type="submit" className="w-full" size="lg" loading={loading}>
                  {loading ? 'Enviando...' : 'Enviar link de recuperação'}
                </Button>

                <Link href="/auth/login" className="flex items-center justify-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                  <ArrowLeft className="w-4 h-4" />
                  Voltar ao login
                </Link>
              </form>
            </>
          )}
        </div>
      </div>
    </main>
  )
}
