"use client"

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Zap, Eye, EyeOff, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { createClient } from '@/lib/supabase/client'
import { toast } from '@/components/ui/toaster'

export default function CadastroPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const passwordStrength = {
    length: password.length >= 8,
    hasUpper: /[A-Z]/.test(password),
    hasNumber: /[0-9]/.test(password),
  }

  const handleCadastro = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (password.length < 6) {
      toast({ title: 'Senha muito curta', description: 'A senha deve ter pelo menos 6 caracteres.', variant: 'destructive' })
      return
    }

    setLoading(true)

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name },
      },
    })

    if (error) {
      toast({ 
        title: 'Erro ao cadastrar', 
        description: error.message.includes('already registered') 
          ? 'Este email já está cadastrado.' 
          : error.message,
        variant: 'destructive' 
      })
      setLoading(false)
      return
    }

    toast({ 
      title: '🎉 Conta criada com sucesso!', 
      description: 'Você ganhou 10 créditos grátis para começar!',
      variant: 'success' 
    })
    router.push('/dashboard')
    router.refresh()
  }

  return (
    <main className="min-h-screen bg-[#020817] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />
      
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
          {/* Free credits banner */}
          <div className="glass-green rounded-xl p-3 mb-6 flex items-center gap-3">
            <div className="text-2xl">🎁</div>
            <div>
              <div className="text-green-400 font-semibold text-sm">Ganhe 10 créditos grátis</div>
              <div className="text-slate-400 text-xs">Sem cartão de crédito necessário</div>
            </div>
          </div>

          <div className="mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">Criar sua conta</h1>
            <p className="text-slate-400 text-sm">
              Já tem conta? {' '}
              <Link href="/auth/login" className="text-green-400 hover:text-green-300 transition-colors">
                Entrar
              </Link>
            </p>
          </div>

          <form onSubmit={handleCadastro} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">Nome</Label>
              <Input
                id="name"
                type="text"
                placeholder="Seu nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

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

            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Mínimo 6 caracteres"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="pr-10"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              
              {password.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  {[
                    { ok: passwordStrength.length, label: 'Pelo menos 8 caracteres' },
                    { ok: passwordStrength.hasUpper, label: 'Uma letra maiúscula' },
                    { ok: passwordStrength.hasNumber, label: 'Um número' },
                  ].map((req) => (
                    <div key={req.label} className={`flex items-center gap-2 text-xs ${req.ok ? 'text-green-400' : 'text-slate-500'}`}>
                      <Check className={`w-3 h-3 ${req.ok ? 'opacity-100' : 'opacity-30'}`} />
                      {req.label}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Button type="submit" className="w-full" size="lg" loading={loading}>
              {loading ? 'Criando conta...' : '🚀 Criar conta grátis'}
            </Button>

            <p className="text-xs text-slate-500 text-center">
              Ao criar sua conta, você concorda com nossos{' '}
              <Link href="#" className="text-slate-400 hover:text-white">Termos de Uso</Link>
              {' '}e{' '}
              <Link href="#" className="text-slate-400 hover:text-white">Política de Privacidade</Link>.
            </p>
          </form>
        </div>
      </div>
    </main>
  )
}
