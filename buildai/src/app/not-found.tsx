import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Zap } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#020817] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="relative text-center">
        <div className="text-8xl font-black text-gradient mb-4">404</div>
        <h1 className="text-2xl font-bold text-white mb-2">Página não encontrada</h1>
        <p className="text-slate-400 mb-8">Esta página não existe ou foi removida.</p>
        <Link href="/">
          <Button size="lg" className="gap-2">
            <Zap className="w-4 h-4" />
            Voltar ao início
          </Button>
        </Link>
      </div>
    </main>
  )
}
