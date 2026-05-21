"use client"

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { 
  LayoutDashboard, 
  FolderOpen, 
  CreditCard, 
  Settings, 
  LogOut,
  Zap,
  Shield,
  Coins
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'
import { User, Credits } from '@/types'

interface SidebarProps {
  user: User
  credits: Credits | null
}

export function Sidebar({ user, credits }: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  const navItems = [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/planos', icon: CreditCard, label: 'Planos' },
    ...(user.role === 'admin' ? [{ href: '/admin', icon: Shield, label: 'Admin' }] : []),
  ]

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <aside className="w-64 min-h-screen bg-[#0a0f1a] border-r border-white/5 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-white/5">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center glow-green">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-bold text-xl">
            Build<span className="text-gradient">AI</span>
          </span>
        </Link>
      </div>

      {/* Credits card */}
      <div className="p-4">
        <div className="glass-green rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Coins className="w-4 h-4 text-green-400" />
            <span className="text-xs text-green-400 font-medium uppercase tracking-wide">Créditos</span>
          </div>
          <div className="text-2xl font-bold text-white">
            {credits?.balance ?? 0}
          </div>
          <div className="text-xs text-slate-400 mt-1">créditos disponíveis</div>
          {(credits?.balance ?? 0) < 5 && (
            <Link href="/planos">
              <div className="mt-3 text-xs text-green-400 hover:text-green-300 transition-colors cursor-pointer">
                + Comprar créditos →
              </div>
            </Link>
          )}
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                isActive 
                  ? "bg-green-500/10 text-green-400 border border-green-500/20"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* User */}
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center text-green-400 text-sm font-semibold">
            {user.name?.[0]?.toUpperCase() || user.email[0].toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-white truncate">
              {user.name || 'Usuário'}
            </div>
            <div className="text-xs text-slate-400 truncate">{user.email}</div>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-red-400 hover:bg-red-500/5 transition-all"
        >
          <LogOut className="w-4 h-4" />
          Sair
        </button>
      </div>
    </aside>
  )
}
