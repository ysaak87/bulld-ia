"use client"

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X, Zap, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'
import { User } from '@/types'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const supabase = createClient()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        supabase.from('users').select('*').eq('id', data.user.id).single()
          .then(({ data: userData }) => setUser(userData))
      }
    })
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#020817]/95 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center glow-green group-hover:scale-110 transition-transform">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold text-xl tracking-tight">
              Build<span className="text-gradient">AI</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/#como-funciona" className="text-slate-400 hover:text-white text-sm transition-colors">
              Como Funciona
            </Link>
            <Link href="/#precos" className="text-slate-400 hover:text-white text-sm transition-colors">
              Preços
            </Link>
            <Link href="/#faq" className="text-slate-400 hover:text-white text-sm transition-colors">
              FAQ
            </Link>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <Link href="/dashboard">
                <Button size="sm" className="gap-2">
                  Dashboard
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            ) : (
              <>
                <Link href="/auth/login">
                  <Button variant="ghost" size="sm">Entrar</Button>
                </Link>
                <Link href="/auth/cadastro">
                  <Button size="sm" className="gap-2">
                    Começar grátis
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-slate-400 hover:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#020817]/98 backdrop-blur-md border-b border-white/5">
          <div className="px-4 py-4 space-y-3">
            <Link href="/#como-funciona" className="block text-slate-400 hover:text-white py-2 text-sm" onClick={() => setMenuOpen(false)}>
              Como Funciona
            </Link>
            <Link href="/#precos" className="block text-slate-400 hover:text-white py-2 text-sm" onClick={() => setMenuOpen(false)}>
              Preços
            </Link>
            <Link href="/#faq" className="block text-slate-400 hover:text-white py-2 text-sm" onClick={() => setMenuOpen(false)}>
              FAQ
            </Link>
            <div className="pt-3 flex flex-col gap-2">
              {user ? (
                <Link href="/dashboard" onClick={() => setMenuOpen(false)}>
                  <Button className="w-full">Dashboard</Button>
                </Link>
              ) : (
                <>
                  <Link href="/auth/login" onClick={() => setMenuOpen(false)}>
                    <Button variant="outline" className="w-full">Entrar</Button>
                  </Link>
                  <Link href="/auth/cadastro" onClick={() => setMenuOpen(false)}>
                    <Button className="w-full">Começar grátis</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
