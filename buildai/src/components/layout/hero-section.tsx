"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Sparkles, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'

const codeLines = [
  { text: '// Descrevendo para a IA...', color: 'text-slate-500' },
  { text: 'prompt: "Crie um app de lista de tarefas"', color: 'text-green-400' },
  { text: '', color: '' },
  { text: '// BuildAI gerando...', color: 'text-slate-500' },
  { text: 'const App = () => {', color: 'text-blue-400' },
  { text: '  const [tasks, setTasks] = useState([])', color: 'text-white' },
  { text: '  // ...código completo gerado!', color: 'text-slate-500' },
  { text: '}', color: 'text-blue-400' },
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/5 rounded-full blur-3xl" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-emerald-500/3 rounded-full blur-3xl" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 glass-green rounded-full px-4 py-2 text-sm text-green-400 mb-6">
                <Sparkles className="w-4 h-4" />
                <span>Powered by Claude AI</span>
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse-green" />
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-6"
            >
              Crie apps web
              <br />
              com{' '}
              <span className="text-gradient">IA</span>
              <br />
              em segundos
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-slate-400 mb-8 leading-relaxed max-w-lg"
            >
              Descreva o app que você quer. Nossa IA transforma sua ideia em 
              código HTML, CSS e JavaScript funcional em segundos. Sem precisar saber programar.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-10"
            >
              <Link href="/auth/cadastro">
                <Button size="xl" className="w-full sm:w-auto gap-3 glow-green-strong font-semibold">
                  Começar grátis
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="#demo">
                <Button size="xl" variant="glass" className="w-full sm:w-auto font-semibold">
                  Ver demonstração
                </Button>
              </Link>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center gap-4"
            >
              <div className="flex -space-x-2">
                {['JS', 'MA', 'RF', 'LP', 'CB'].map((initials, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500/30 to-emerald-700/30 border-2 border-[#020817] flex items-center justify-center text-xs font-semibold text-green-400"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="text-xs text-slate-400">+2.400 criadores no Brasil</div>
              </div>
            </motion.div>
          </div>

          {/* Right: Code preview */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            {/* Browser mockup */}
            <div className="glass rounded-2xl overflow-hidden glow-green border-green-500/10">
              {/* Browser bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-white/3 border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <div className="flex-1 mx-4 bg-white/5 rounded-md px-3 py-1 text-xs text-slate-500 text-center">
                  buildai.com.br/projeto/meu-app
                </div>
              </div>
              
              {/* Code editor area */}
              <div className="grid grid-cols-2 min-h-[360px]">
                {/* Chat panel */}
                <div className="border-r border-white/5 p-4 flex flex-col gap-3">
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-medium mb-2">Chat</div>
                  
                  <div className="chat-bubble-user text-xs">
                    Crie um app de lista de tarefas com dark mode
                  </div>
                  
                  <div className="chat-bubble-ai text-xs">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                        <Sparkles className="w-2.5 h-2.5 text-white" />
                      </div>
                      <span className="text-green-400 font-medium">BuildAI</span>
                    </div>
                    Perfeito! Criei seu app de tarefas com tema escuro, animações e tudo funcionando...
                  </div>
                  
                  <div className="mt-auto flex gap-2">
                    <input 
                      className="flex-1 bg-white/5 border border-white/10 rounded-lg px-2 py-1.5 text-xs text-slate-400 placeholder:text-slate-600"
                      placeholder="Descreva o que quer..."
                      readOnly
                    />
                    <div className="w-7 h-7 bg-green-500 rounded-lg flex items-center justify-center">
                      <ArrowRight className="w-3 h-3 text-white" />
                    </div>
                  </div>
                </div>
                
                {/* Preview panel */}
                <div className="p-4 bg-white/[0.02]">
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-medium mb-3">Preview</div>
                  
                  {/* App preview mockup */}
                  <div className="bg-slate-900 rounded-lg p-3 space-y-2 border border-white/5">
                    <div className="text-xs font-semibold text-white">📝 Minhas Tarefas</div>
                    {['Reunião às 14h', 'Revisar proposta', 'Ligar para cliente'].map((task, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full border ${i === 0 ? 'bg-green-500 border-green-500' : 'border-slate-600'}`} />
                        <span className={`text-xs ${i === 0 ? 'line-through text-slate-500' : 'text-slate-300'}`}>{task}</span>
                      </div>
                    ))}
                    <div className="pt-1 border-t border-white/5">
                      <div className="w-full bg-white/5 rounded px-2 py-1 text-xs text-slate-600">+ Nova tarefa...</div>
                    </div>
                  </div>
                  
                  <div className="mt-3 space-y-1">
                    {codeLines.slice(0, 4).map((line, i) => (
                      <div key={i} className={`font-mono text-[10px] ${line.color}`}>
                        {line.text || ' '}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 glass-green rounded-xl px-3 py-2 text-xs text-green-400 font-medium animate-float">
              ✨ App gerado em 4s
            </div>
            <div className="absolute -bottom-4 -left-4 glass rounded-xl px-3 py-2 text-xs text-slate-300 font-medium animate-float" style={{animationDelay: '1.5s'}}>
              📦 Download ZIP grátis
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
